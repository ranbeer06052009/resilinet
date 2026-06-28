# ResiliNet

*A Decentralized, AI-Powered Disaster Relief & Autonomous Resource Allocation Platform*

When natural disasters strike, communication infrastructure fails, data sources become chaotic, and resource distribution bottlenecks cost lives. **ResiliNet** is an enterprise-grade emergency response platform designed to manage real-time incident reporting, optimize resource allocation, and enable ad-hoc communication during infrastructure collapse.

## 🏗 System Architecture
This project utilizes a **Modular Microservices Approach** built around the MERN stack, decoupled via an asynchronous event bus, managed inside a **Turborepo** monorepo.

### 1. API Gateway (Node.js & Express)
- **Incident Factory Pattern**: Dynamically routes incident requests to Mongoose Discriminators (Fire, Medical, StructuralCollapse) for polymorphic storage.
- **Priority Scheduler**: A multi-threaded Max-Heap implementation utilizing `worker_threads` to process critical incidents in an isolated thread pool to avoid blocking the main event loop.
- **Redlock Concurrency Control**: Uses `ioredis` and Redlock algorithm to ensure race-condition-free dispatching of critical field units.
- **WebSockets (Socket.io)**: Pushes real-time GIS telemetry updates to regional commanders.
- **WebRTC Signaling**: Facilitates P2P mesh network handshakes so field agents can communicate offline.

### 2. Event Broker (Apache Kafka)
- Decouples the primary MongoDB transaction from downstream analytics. Node.js publishes an `incident_created` payload immediately after saving.

### 3. AI Inference Microservice (Python FastAPI)
- Contains an asynchronous `aiokafka` consumer that ingests events in real-time.
- Designed to run NLP sentiment analysis (DistilBERT) and Computer Vision pipelines on incoming distress data for severity scoring.

### 4. Command Center & Field Agent PWA (React & Vite)
- **Glassmorphic UI**: Premium dark mode aesthetics built with modern TailwindCSS v4 and Framer Motion micro-animations.
- **Real-Time GIS Mapping**: Built with React-Leaflet to track live unit deployments.
- **Progressive Web App (PWA)**: Uses `vite-plugin-pwa` to cache assets via service workers, allowing offline use of the Distress Form.

## 🚀 Quick Start (Docker Orchestration)

The entire distributed platform has been containerized. To spin up all microservices, databases, and the event broker:

```bash
docker-compose up --build
```

**Services Deployed:**
- **Web UI:** `http://localhost:80`
- **API Gateway:** `http://localhost:5000`
- **AI Service:** `http://localhost:8000`
- **MongoDB:** `localhost:27017`
- **Redis:** `localhost:6379`
- **Kafka & Zookeeper:** `localhost:9092` / `2181`
