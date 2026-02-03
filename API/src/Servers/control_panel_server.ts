import { WebSocketServer } from "../../node_modules/@types/ws/index.js";
//import { postEvent } from "../event.js";

export const controlPanelServer = new WebSocketServer({ 
  port: 8082 
});

export function startControlPanelServer() {
    controlPanelServer.on('connection', (socket) => {
        console.log('Control Panel connected');

        socket.on('message', (message) => {
            console.log(`Received: ${message.toString()}`);
            socket.send(`Server: ${message.toString()}`);
        });

        socket.on('close', () => {
            console.log('Control Panel disconnected');
        });
    });
}

//Set up control panel server
