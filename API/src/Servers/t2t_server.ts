import { WebSocketServer } from "../../node_modules/@types/ws/index.js";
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