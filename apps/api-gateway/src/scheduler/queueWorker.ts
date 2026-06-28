import { parentPort } from 'worker_threads';

interface QueueItem {
  incidentId: string;
  urgencyLevel: number;
  timestamp: number;
}

// Max-Heap implementation based on urgencyLevel
class PriorityQueue {
  private heap: QueueItem[] = [];

  enqueue(item: QueueItem) {
    this.heap.push(item);
    this.bubbleUp(this.heap.length - 1);
  }

  dequeue(): QueueItem | undefined {
    if (this.heap.length === 0) return undefined;
    if (this.heap.length === 1) return this.heap.pop();
    
    const max = this.heap[0];
    this.heap[0] = this.heap.pop()!;
    this.sinkDown(0);
    return max;
  }

  // Applies "aging" to prevent starvation of low-priority incidents
  applyAging() {
    const now = Date.now();
    let aged = false;
    for (let i = 0; i < this.heap.length; i++) {
      // 1 minute in production, but we can set lower for testing
      const ageInMinutes = (now - this.heap[i].timestamp) / 60000;
      
      // Boost urgency by 1 for every 5 minutes waiting, max 10
      if (ageInMinutes >= 5 && this.heap[i].urgencyLevel < 10) {
        this.heap[i].urgencyLevel += 1;
        this.heap[i].timestamp = now; // reset timestamp after boost
        aged = true;
      }
    }
    // Re-heapify after aging modifies internal priorities
    if (aged) {
      this.buildHeap();
    }
  }

  private bubbleUp(index: number) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.heap[parentIndex].urgencyLevel >= this.heap[index].urgencyLevel) break;
      [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
      index = parentIndex;
    }
  }

  private sinkDown(index: number) {
    const length = this.heap.length;
    while (true) {
      let maxIndex = index;
      const leftChildIndex = 2 * index + 1;
      const rightChildIndex = 2 * index + 2;

      if (leftChildIndex < length && this.heap[leftChildIndex].urgencyLevel > this.heap[maxIndex].urgencyLevel) {
        maxIndex = leftChildIndex;
      }
      if (rightChildIndex < length && this.heap[rightChildIndex].urgencyLevel > this.heap[maxIndex].urgencyLevel) {
        maxIndex = rightChildIndex;
      }

      if (maxIndex === index) break;

      [this.heap[index], this.heap[maxIndex]] = [this.heap[maxIndex], this.heap[index]];
      index = maxIndex;
    }
  }

  private buildHeap() {
    for (let i = Math.floor(this.heap.length / 2); i >= 0; i--) {
      this.sinkDown(i);
    }
  }
}

const pq = new PriorityQueue();

// Periodic aging every 1 minute
setInterval(() => {
  pq.applyAging();
}, 60000);

if (parentPort) {
  parentPort.on('message', (message) => {
    if (message.type === 'ENQUEUE') {
      pq.enqueue(message.payload);
      parentPort?.postMessage({ type: 'ENQUEUED', incidentId: message.payload.incidentId });
    } else if (message.type === 'DEQUEUE') {
      const item = pq.dequeue();
      parentPort?.postMessage({ type: 'DEQUEUED', payload: item });
    }
  });
}
