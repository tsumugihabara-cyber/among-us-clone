import { io } from "socket.io-client";
import { getSocketUrl } from '../utils/urls.js';

const SOCKET_URL = getSocketUrl();

const socket = io(SOCKET_URL, {
  autoConnect: false,
  withCredentials: true,
  transports: ['websocket', 'polling'],
});

socket.on("connect", () => {
  console.log("Connected to server with id:", socket.id, "url:", SOCKET_URL ?? window.location.origin);
});

socket.on("disconnect", (reason) => {
  console.log("Disconnected from server. Reason:", reason);
});

socket.on("connect_error", (error) => {
  console.error("Connection error:", error.message || error);
});

export const socketService = {
  connect: () => {
    if (!socket.connected) {
      socket.connect();
    }
  },
  disconnect: () => {
    if (socket.connected) {
      socket.disconnect();
    }
  },
  emit: (event, data) => {
    socket.emit(event, data);
  },
  on: (event, callback) => {
    socket.on(event, callback);
  },
  off: (event, callback) => {
    socket.off(event, callback);
  },
  getSocket: () => socket,
  getId: () => socket.id,
  isConnected: () => socket.connected,
};
socket.getSocket = () => socket;
export default socket;

export default socket;
