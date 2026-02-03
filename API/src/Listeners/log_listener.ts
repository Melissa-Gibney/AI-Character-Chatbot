import { subscribe } from "../event.js"

function handleDiscordMessageRecieved(data: string[][]) {
    if(data[1] && "message" in data[1] && "author" in data[1]) {
        console.log("Discord Message Recieved - " + data[1]["author"] + ": " + data[1]["message"]);
    }
    else {
        console.log("Discord Message Recieved - INVALID MESSAGE FORMAT");
    }
}

function handleT2TResponseGenerated(data: string[]) {
    if ("response" in data) {
        console.log("T2T Response Recieved - Vervada: " + data["response"]);
    }
    else {
        console.log("T2T Response Recieved - INVALID RESPONSE FORMAT");
    }
}

export default function setupLogListener(){
    subscribe("Log Listener", "Discord Message Recieved", handleDiscordMessageRecieved);
    subscribe("Log Listener", "T2T Response Generated", handleT2TResponseGenerated);
}