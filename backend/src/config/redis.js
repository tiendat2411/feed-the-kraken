import { createClient } from 'redis';

const redisUrl = process.env.REDIS_URL?.trim();
const isProduction = process.env.NODE_ENV === 'production';

const redisClient = createClient({
  url: redisUrl || 'redis://localhost:6379',
  socket: redisUrl
    ? {
        connectTimeout: 5000,
        reconnectStrategy: (retries) => Math.min(retries * 200, 3000),
      }
    : {
        connectTimeout: 1000,
        reconnectStrategy: false,
      },
});

redisClient.on('error', (err) => {
  if (redisUrl) {
    console.warn('[Redis] Connection warning:', err.message);
  }
});

export const connectRedis = async () => {
  if (!redisUrl && isProduction) {
    console.log('[Redis] REDIS_URL not configured — running in In-Memory mode.');
    return false;
  }

  try {
    if (!redisClient.isOpen) {
      await redisClient.connect();
      console.log('[Redis] Connected to Redis server.');
    }
    return true;
  } catch (err) {
    console.warn('[Redis] Unable to connect to Redis. Falling back to In-Memory mode:', err.message);
    return false;
  }
};

export default redisClient;
