import { WebSocketServer } from "ws";
import { postEvent } from "../event.js";
import type { DiscordMessage } from "../interfaces/DiscordMessage.js";

//Create Websocket Servers
export const discordServer = new WebSocketServer({
    port: 8080
});

export function startDiscordServer() {
    discordServer.on('connection', (socket) => {
        console.log('Discord connected');
    
        socket.on('message', (message) => {
            const discordMessage: DiscordMessage = JSON.parse(message.toString());
            // console.log("The discord message is " + discordMessage["message"]);
            postEvent("Discord Message Received", discordMessage);
        });
    
        socket.on('close', () => {
            console.log('Discord disconnected');
        });
    })
}

export function broadcastMessageToDiscord(data: DiscordMessage) {
    if (!discordServer) {
        console.log("T2T server is null, so the data will not be broadcast")
        return;
    }

    const payload = JSON.stringify(data);
    discordServer.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(payload);
        }
    });
}