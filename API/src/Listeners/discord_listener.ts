import { subscribe } from "../event.js";
import { discordServer } from "../servers/discord_server.js";

function handleT2TResponseGenerated(data: string[][]) {
    if (data[1] && "response" in data[1]) {
        discordServer.emit(JSON.stringify(data[1]["response"]));
    }
}

export default function setupDiscordListener() {
    subscribe("Discord Listener", "T2T Response Generated", handleT2TResponseGenerated);
}