//import { startControlPanelServer } from "./Servers/control_panel_server";
import { startDiscordServer } from "./Servers/discord_server.js";
import { startT2TServer } from "./Servers/t2t_server.js";

import setupDiscordListener from "./Listeners/discord_listener.js";
import setupLogListener from "./Listeners/log_listener.js";
import setupT2TListener from "./Listeners/t2t_listener.js";
import { printSubscribers } from "./event.js";

// Start Websocket Servers
// startControlPanelServer();
startDiscordServer();
startT2TServer();

// Listener Setup
setupDiscordListener();
setupLogListener();
setupT2TListener();

printSubscribers();