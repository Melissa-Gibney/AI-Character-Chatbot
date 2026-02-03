import { subscribe } from "../event.js";
import { t2tServer } from "../Servers/t2t_server.js";
import { discordServer } from "../Servers/discord_server.js";

function handleDiscordMessageRecieved(data: Object) {
    // asyncio.create_task(sendRequest(data[0], data[1])) // TODO hookup T2T
    console.log("Trying to send data to t2t");
    t2tServer.emit(JSON.stringify(data));
    console.log("Data should have been sent to t2t");
    // discordServer.socket.send(JSON.stringify({"response": "This is from the t2t listener!!!! Yay!!!!"}))
}
    
export default function setupT2TListener() {
    subscribe("T2T Listener", "Discord Message Received", handleDiscordMessageRecieved);
}