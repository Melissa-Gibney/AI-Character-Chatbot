import { subscribe } from "../event.js";
import type { DiscordMessage } from "../interfaces/DiscordMessage.js";
import { broadcastMessageToDiscord, discordServer } from "../servers/discord_server.js";

function handleT2TResponseGenerated(data: DiscordMessage) {
    console.log("Sending T2T Response to Discord");
    broadcastMessageToDiscord(data);
}

export default function setupDiscordListener() {
    subscribe("Discord Listener", "T2T Response Generated", handleT2TResponseGenerated);
}