import Redlock, { LockError } from 'redlock';
import { redisClient } from '../config/redis';

// Initialize Redlock with a single Redis client
// In a distributed production environment, pass multiple independent Redis nodes here.
export const redlock = new Redlock(
  [redisClient],
  {
    driftFactor: 0.01,
    retryCount: 10,
    retryDelay: 200, // time in ms
    retryJitter: 200, // time in ms
    automaticExtensionThreshold: 500, // time in ms
  }
);

redlock.on('error', (error) => {
  // Ignore cases where a lock is already held
  if (error instanceof LockError) {
    return;
  }
  console.error('[Redlock Error]', error);
});

export class ResourceAllocator {
  /**
   * Safely attempts to allocate a rescue unit to an incident using distributed locks.
   * Prevents race conditions where two concurrent dispatch commands try to assign the same unit.
   */
  static async allocateUnit(unitId: string, incidentId: string): Promise<boolean> {
    const resourceKey = `locks:unit:${unitId}`;
    const ttl = 5000; // Lock the unit for 5 seconds during the transaction

    try {
      // 1. Acquire Lock
      const lock = await redlock.acquire([resourceKey], ttl);
      console.log(`[Redlock] Lock acquired for unit ${unitId}`);

      try {
        // 2. Perform Critical Section Logic
        // Simulate DB transaction to verify unit is still 'AVAILABLE' and update it to 'DISPATCHED'
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        console.log(`[ResourceAllocator] Successfully allocated unit ${unitId} to incident ${incidentId}`);
        return true;
      } finally {
        // 3. Release Lock explicitly
        await lock.release();
        console.log(`[Redlock] Lock released for unit ${unitId}`);
      }
    } catch (error: any) {
      console.log(`[Redlock] Could not acquire lock for unit ${unitId}. Unit is busy.`);
      return false; // Lock acquisition failed
    }
  }
}
