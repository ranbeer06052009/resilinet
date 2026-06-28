import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import { handleWebRTCSignaling } from './webrtcSignaling';

let io: Server;

export const initializeSocket = (server: HttpServer) => {
  io = new Server(server, {
    cors: {
      origin: '*', // For development. In production, restrict to frontend domain.
      methods: ['GET', 'POST']
    }
  });

  io.on('connection', (socket: Socket) => {
    console.log(`[Socket.io] Client connected: ${socket.id}`);

    // Room logic for regional commanders (Live GIS Telemetry)
    socket.on('join_region', (regionId: string) => {
      socket.join(`region_${regionId}`);
      console.log(`[Socket.io] Socket ${socket.id} joined region_${regionId}`);
    });

    // Attach WebRTC Signaling handlers for this socket (P2P Mesh)
    handleWebRTCSignaling(socket, io);

    socket.on('disconnect', () => {
      console.log(`[Socket.io] Client disconnected: ${socket.id}`);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
};
