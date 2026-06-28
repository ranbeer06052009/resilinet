import { Worker } from 'worker_threads';
import path from 'path';

export class PriorityScheduler {
  private static worker: Worker;

  static initialize() {
    const workerPath = path.resolve(__dirname, 'queueWorker.ts');
    
    // We pass a JS string to the worker to register ts-node on the fly
    // This allows the worker_threads module to natively compile and execute the TS file
    this.worker = new Worker(`
      const path = require('path');
      require('ts-node').register();
      require(path.resolve(__dirname, 'queueWorker.ts'));
    `, { eval: true, __dirname });

    this.worker.on('message', (msg) => {
      // Internal logging for worker status updates
      if (msg.type !== 'DEQUEUED') {
         console.log('[Scheduler Worker]', msg);
      }
    });

    this.worker.on('error', (err) => {
      console.error('[Scheduler Worker Error]', err);
    });

    this.worker.on('exit', (code) => {
      if (code !== 0) {
        console.error(`[Scheduler Worker] stopped with exit code ${code}`);
      }
    });
    
    console.log('Priority Scheduler Worker Initialized');
  }

  static enqueueIncident(incidentId: string, urgencyLevel: number) {
    if (!this.worker) this.initialize();
    this.worker.postMessage({
      type: 'ENQUEUE',
      payload: {
        incidentId,
        urgencyLevel,
        timestamp: Date.now()
      }
    });
  }

  static getNextIncident(): Promise<any> {
    return new Promise((resolve) => {
      if (!this.worker) this.initialize();

      const onMessage = (msg: any) => {
        if (msg.type === 'DEQUEUED') {
          this.worker.off('message', onMessage); // Cleanup listener
          resolve(msg.payload);
        }
      };

      this.worker.on('message', onMessage);
      this.worker.postMessage({ type: 'DEQUEUE' });
    });
  }
}
