/**
 * Parse CORS_ORIGIN environment variable for Express and Socket.IO.
 * Supports '*' or comma-separated origin URLs, stripping trailing slashes.
 */
export function getCorsOrigin() {
  const raw = process.env.CORS_ORIGIN;
  if (!raw || raw.trim() === '*') {
    return '*';
  }

  const origins = raw
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  if (origins.length === 0) {
    return '*';
  }
  return origins.length === 1 ? origins[0] : origins;
}
