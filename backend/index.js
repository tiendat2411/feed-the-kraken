import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { setupSocket } from './src/socket/index.js';
import redisClient, { connectRedis } from './src/config/redis.js';
import { getCorsOrigin } from './src/config/cors.js';
import { RoomManager } from './src/services/RoomManager.js';

const app = express();
const server = createServer(app);

app.use(cors({ origin: getCorsOrigin(), methods: ['GET', 'POST'] }));
app.use(express.json());

// Setup Socket.IO
setupSocket(server);

// Root status endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    service: 'feed-the-kurumeo-backend',
    status: 'running',
    health: '/health',
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'feed-the-kurumeo-backend',
    redis: redisClient.isOpen ? 'connected' : 'in-memory',
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

const PORT = process.env.PORT || 3001;

async function bootstrap() {
  try {
    await connectRedis();
    if (redisClient.isOpen) {
      console.log('[Bootstrap] Redis connected.');
    } else {
      console.log('[Bootstrap] Running in In-Memory mode (no Redis).');
    }

    // Restore rooms from Redis if available (Fault-tolerance / T036)
    await RoomManager.restoreAllRooms();

    server.listen(PORT, '0.0.0.0', () => {
      console.log(`[Bootstrap] Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('[Bootstrap] Failed to start server:', err);
    process.exit(1);
  }
}

bootstrap();
