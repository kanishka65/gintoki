import { io } from 'socket.io-client';
const SOCKET_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';
export const socket = io(SOCKET_URL, { autoConnect: false });

export function connectSocket(userId) {
  socket.connect();
  socket.emit('join:user', userId);
}
