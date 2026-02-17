import { WebSocketServer } from "ws";
import type { Message } from "../interfaces/Message.js";
import { postEvent } from "../event.js";
//import { postEvent } from "../event.js";

export const controlPanelServer = new WebSocketServer({ 
  port: 8082 
});

export function startControlPanelServer() {
    controlPanelServer.on('connection', (socket) => {
        console.log('Control Panel connected');

        socket.on('message', (message) => {
            const parsedMessage: Message = JSON.parse(message.toString());
            postEvent("Discord Message Received", parsedMessage);
        });

        socket.on('close', () => {
            console.log('Control Panel disconnected');
        });
    });
}

//Set up control panel server
