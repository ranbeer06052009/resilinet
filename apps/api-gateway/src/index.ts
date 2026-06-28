import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { connectDB } from './config/db';
import incidentRoutes from './routes/incidentRoutes';
import { PriorityScheduler } from './scheduler/PriorityScheduler';
import './config/redis'; // Initialize Redis client
import { initializeSocket } from './config/socket';
import { connectKafkaProducer } from './config/kafka';

const app = express();
const httpServer = createServer(app);
const PORT = process.env.PORT || 5000;

// Connect to database
connectDB();

// Connect to Kafka Message Broker
connectKafkaProducer();

// Initialize the isolated worker thread pool
PriorityScheduler.initialize();

// Initialize Socket.io WebSockets
initializeSocket(httpServer);

app.use(cors());
app.use(express.json());

app.use('/api/incidents', incidentRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'api-gateway' });
});

httpServer.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});
