import { subscribe } from "../event.js"
import type { Message } from "../interfaces/Message.js";

function handleDiscordMessageRecieved(data: Message) {
    console.log("Discord Message Received - " + data.author + ": " + data.message);
}

function handleT2TResponseGenerated(data: Message) {
    console.log("T2T Response Received - " + data.message);
}

export default function setupLogListener(){
    subscribe("Log Listener", "Discord Message Received", handleDiscordMessageRecieved);
    subscribe("Log Listener", "T2T Response Generated", handleT2TResponseGenerated);
}