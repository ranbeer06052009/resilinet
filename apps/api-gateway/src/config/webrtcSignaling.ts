import { Server, Socket } from 'socket.io';

export const handleWebRTCSignaling = (socket: Socket, io: Server) => {
  // Field agents join a specific "mesh" room based on their general location or squad ID
  socket.on('join_mesh', (meshId: string) => {
    socket.join(`mesh_${meshId}`);
    // Notify others in the mesh that a new peer joined
    socket.to(`mesh_${meshId}`).emit('peer_joined', { peerId: socket.id });
    console.log(`[WebRTC] Socket ${socket.id} joined mesh_${meshId}`);
  });

  // Relay WebRTC Offer
  socket.on('webrtc_offer', (data: { targetPeerId: string, offer: any }) => {
    io.to(data.targetPeerId).emit('webrtc_offer', {
      senderPeerId: socket.id,
      offer: data.offer
    });
  });

  // Relay WebRTC Answer
  socket.on('webrtc_answer', (data: { targetPeerId: string, answer: any }) => {
    io.to(data.targetPeerId).emit('webrtc_answer', {
      senderPeerId: socket.id,
      answer: data.answer
    });
  });

  // Relay ICE Candidates
  socket.on('webrtc_ice_candidate', (data: { targetPeerId: string, candidate: any }) => {
    io.to(data.targetPeerId).emit('webrtc_ice_candidate', {
      senderPeerId: socket.id,
      candidate: data.candidate
    });
  });
};
