import { Kafka, Producer } from 'kafkajs';

const kafka = new Kafka({
  clientId: 'api-gateway',
  brokers: ['localhost:9092'], // In production, this comes from ENV
});

const producer: Producer = kafka.producer();

export const connectKafkaProducer = async () => {
  try {
    await producer.connect();
    console.log('[Kafka] Producer connected successfully');
  } catch (error) {
    console.error('[Kafka Error] Failed to connect producer', error);
  }
};

export const publishEvent = async (topic: string, message: any) => {
  try {
    await producer.send({
      topic,
      messages: [{ value: JSON.stringify(message) }],
    });
    console.log(`[Kafka] Published event to topic: ${topic}`);
  } catch (error) {
    console.error(`[Kafka Error] Failed to publish event to topic: ${topic}`, error);
  }
};
