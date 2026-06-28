import Redis from 'ioredis';

// Create a single standard Redis connection for the application
export const redisClient = new Redis(process.env.REDIS_URI || 'redis://localhost:6379');

redisClient.on('error', (err) => {
  console.error('[Redis Error]', err);
});

redisClient.on('connect', () => {
  console.log('Redis connected successfully');
});
