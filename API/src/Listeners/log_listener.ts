import { subscribe } from "../event.js"
import type { DiscordMessage } from "../interfaces/DiscordMessage.js";

function handleDiscordMessageRecieved(data: DiscordMessage) {
    console.log("Discord Message Received - " + data["author"] + ": " + data["message"]);
    // if(data[1] && "message" in data[1] && "author" in data[1]) {
    //     console.log("Discord Message Received - " + data[1]["author"] + ": " + data[1]["message"]);
    // }
    // else {
    //     console.log("Discord Message Received - INVALID MESSAGE FORMAT");
    // }
}

function handleT2TResponseGenerated(data: string[]) {
    if ("response" in data) {
        console.log("T2T Response Received - Vervada: " + data["response"]);
    }
    else {
        console.log("T2T Response Received - INVALID RESPONSE FORMAT");
    }
}

export default function setupLogListener(){
    subscribe("Log Listener", "Discord Message Received", handleDiscordMessageRecieved);
    subscribe("Log Listener", "T2T Response Generated", handleT2TResponseGenerated);
}