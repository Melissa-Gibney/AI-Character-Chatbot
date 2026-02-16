import { subscribe } from "../event.js";
import { broadcastDiscordMessageToT2T, t2tServer } from "../servers/t2t_server.js";
import { discordServer } from "../servers/discord_server.js";
import type { DiscordMessage } from "../interfaces/DiscordMessage.js";

function handleDiscordMessageRecieved(data: DiscordMessage) {
    console.log("Sending Discord Message to T2T");
    broadcastDiscordMessageToT2T(data);
}
    
export default function setupT2TListener() {
    subscribe("T2T Listener", "Discord Message Received", handleDiscordMessageRecieved);
}