import { subscribe } from "../event.js"
import type { DiscordMessage } from "../interfaces/DiscordMessage.js";

function handleDiscordMessageRecieved(data: DiscordMessage) {
    console.log("Discord Message Received - " + data["author"] + ": " + data["message"]);
}

function handleT2TResponseGenerated(data: string[]) {
    if ("response" in data) {
        console.log("T2T Response Received - " + data["response"]);
    }
    else {
        console.log("T2T Response Received - INVALID RESPONSE FORMAT");
    }
}

export default function setupLogListener(){
    subscribe("Log Listener", "Discord Message Received", handleDiscordMessageRecieved);
    subscribe("Log Listener", "T2T Response Generated", handleT2TResponseGenerated);
}