import { WebSocketServer } from "../../node_modules/@types/ws/index.js";
import { postEvent } from "../event.js";

//Create Websocket Servers
export const discordServer = new WebSocketServer({
    port: 8080
});

export function startDiscordServer() {
    discordServer.on('connection', (socket) => {
        console.log('Discord connected');
    
        socket.on('message', (message) => {
            const discordMessage = JSON.parse(message.toString());
            // console.log("The discord message is " + discordMessage["message"]);
            postEvent("Discord Message Received", discordMessage["message"]);
        });
    
        socket.on('close', () => {
            console.log('Discord disconnected');
        });
    })
}