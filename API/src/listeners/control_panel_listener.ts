import { subscribe } from "../event.js";
import type { Message } from "../interfaces/Message.js";
import { broadcastMessageToDiscord } from "../servers/discord_server.js";

function handleT2TResponseGenerated(data: Message) {
    console.log("Sending T2T Response to Discord");
    broadcastMessageToDiscord(data);
}

export default function setupControlPanelListener() {
    subscribe("Control Panel Listener", "T2T Response Generated", handleT2TResponseGenerated);
}