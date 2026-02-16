import { WebSocketServer } from "ws";
import type { DiscordMessage } from "../interfaces/DiscordMessage.js";
//import { postEvent } from "../event.js";

export const t2tServer = new WebSocketServer({ 
  port: 8081 
});

export function startT2TServer() {
    t2tServer.on('connection', (socket) => {
        console.log('T2T connected');

        socket.on('message', (message) => {
            console.log(`Received: ${message.toString()}`);
            socket.send(`Server: ${message.toString()}`);
        });

        socket.on('close', () => {
            console.log('T2T disconnected');
        });
    });
}

export function broadcastDiscordMessageToT2T(data: DiscordMessage) {
    if (!t2tServer) {
        console.log("T2T server is null, so the data will not be broadcast")
        return;
    }

    const payload = typeof data === "string" ? data : JSON.stringify(data);
    t2tServer.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(payload);
        }
    });
}