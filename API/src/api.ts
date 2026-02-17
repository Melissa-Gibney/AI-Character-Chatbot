//import { startControlPanelServer } from "./Servers/control_panel_server";
import { startDiscordServer } from "./servers/discord_server.js";
import { startT2TServer } from "./servers/t2t_server.js";
import { startControlPanelServer } from "./servers/control_panel_server.js";

import setupDiscordListener from "./listeners/discord_listener.js";
import setupLogListener from "./listeners/log_listener.js";
import setupT2TListener from "./listeners/t2t_listener.js";
import { printSubscribers } from "./event.js";

// Start Websocket Servers
startControlPanelServer();
startDiscordServer();
startT2TServer();

// Listener Setup
setupDiscordListener();
setupLogListener();
setupT2TListener();

console.log("---SUBSCRIBERS---")
printSubscribers();