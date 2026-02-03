# AI GENERATED INSTRUCTIONS

## Quick Context

- This repo wires three WebSocket services that communicate via a small in-process event bus:
  - Discord WebSocket server: port 8080 — started in [API/api.ts](API/api.ts#L1-L15) and implemented in [API/Servers/discord_server.ts](API/Servers/discord_server.ts#L1-L40).
  - T2T WebSocket server: port 8081 — implemented in [API/Servers/t2t_server.ts](API/Servers/t2t_server.ts#L1-L40).
  - Control Panel WebSocket server: port 8082 — implemented in [API/Servers/control_panel_server.ts](API/Servers/control_panel_server.ts#L1-L40).

- The lightweight event bus lives in [API/event.ts](API/event.ts#L1-L40). Components subscribe using string event names and receive whatever payload the poster provides.

## Key flows to know

- Discord Bot -> API: the Python bot connects to `ws://api:8080/` and sends a JSON object containing at least `author` and `message` (see [Discord_Bot/discord_bot.py](Discord_Bot/discord_bot.py#L1-L80)). The server parses that socket message and calls `postEvent("Discord Message Recieved", ...)` in [API/Servers/discord_server.ts](API/Servers/discord_server.ts#L1-L24).
- API listeners react to events (see `subscribe(...)` in [API/event.ts](API/event.ts#L1-L40)). Example listeners are in [API/Listeners](API/Listeners/t2t_listener.ts#L1-L40), which forwards messages to the T2T server via `t2tServer.emit(...)`, and [API/Listeners/discord_listener.ts](API/Listeners/discord_listener.ts#L1-L40), which sends responses back to Discord via `discordServer.emit(...)`.
- T2T process (Python) connects to `ws://api:8081/` (see [T2T/t2t.py](T2T/t2t.py#L1-L40)), expects a JSON message with `author` and `message`, then returns the LLM result back over that socket.

## Important conventions and gotchas

- Event names are literal strings. The codebase currently uses the misspelled event name `"Discord Message Recieved"` (note the "ie" order). Search and reuse the exact string in `subscribe()`/`postEvent()` calls to ensure listeners fire: [API/event.ts](API/event.ts#L1-L40).
- Data shape is inconsistent across listeners: some handlers access properties by index (e.g., `data[1]["message"]` in [API/Listeners/log_listener.ts](API/Listeners/log_listener.ts#L1-L40)). Always inspect the consumer when changing payload shape.
- The codebase often calls `.emit(JSON.stringify(...))` on the WebSocket servers from listeners (for example [API/Listeners/t2t_listener.ts](API/Listeners/t2t_listener.ts#L1-L40)). That mirrors current code behavior — verify whether you intend to broadcast, target a single socket, or use `socket.send(...)` on a connection.
- TypeScript files import `.js` modules (e.g., `import { startT2TServer } from "./Servers/t2t_server.js"`) — this is intentional for a Node ESM runtime after build/transpile. When running locally without a build step, ensure your runtime supports ES modules or run the repo inside the provided Docker setup.

## How to run / developer workflows

- Docker (recommended for reproducing the original environment): run from repo root:

  ```bash
  docker-compose up --build
  ```

- Control Panel (frontend): the Vite app lives under `Control_Panel`. Run locally for fast iteration:

  ```bash
  cd Control_Panel
  npm install
  npm run dev
  ```

- Discord bot: it expects `discord_secret.json` with `bot_ref` (see [Discord_Bot/discord_bot.py](Discord_Bot/discord_bot.py#L1-L120)). The bot connects to `ws://api:8080/`.

- T2T process: the Python script connects to the API T2T socket at `ws://api:8081/` — run with:

  ```bash
  python T2T/t2t.py
  ```

## Where to make changes for common tasks

- Add a new event or listener: follow the pattern in [API/event.ts](API/event.ts#L1-L40) + add a file under [API/Listeners](API/Listeners) and register it in [API/api.ts](API/api.ts#L1-L20).
- Modify WebSocket behavior: edit the matching server implementation in [API/Servers/*.ts](API/Servers) and review how listeners call `.emit(...)` vs using the socket instance.
- Change LLM prompt/logic: edit [T2T/t2t.py](T2T/t2t.py#L1-L40) and [T2T/open_ai_model.py](T2T/open_ai_model.py) (the repo's `open_ai_model` wrapper is where the OpenAI call is made).

## Quick checklist for contributors

- Verify event name strings match exactly when subscribing/posting.
- Inspect listener code to confirm expected payload shape before changing senders.
- Prefer editing inside the `API/` folder when changing server-side behavior; the Docker compose mounts `./API` into the container for quicker dev loops.

If anything here is unclear or you'd like these instructions expanded (for example: exact build/TS->JS steps used in CI or Dockerfile details), tell me what you'd like added and I will iterate. 
