import asyncio
import json
import traceback
import open_ai_model
import websockets # type: ignore

apiURL = "ws://api:8081/"


def createPrompt(message, author):
    return f"{author} says: {message} Vervada says: "


def getOpenAIOutput(message, author, context):
    open_ai_model.userRequest = createPrompt(message, author)
    print("Here is a prompt: " + createPrompt(message, author))
    return open_ai_model.getCompletion()


async def getT2TResponse(retries: int = 0):
    # Try to reconnect if the API disconnects
    while True:
        backoff = min(5, retries)
        try:
            async with websockets.connect(apiURL) as ws:
                print("Connected to T2T server, awaiting messages...")

                # Keep the same connection open and handle multiple incoming messages
                while True:
                    try:
                        data = await ws.recv()
                    except websockets.ConnectionClosed as e:
                        print(f"WebSocket closed: {e}")
                        break
                    except Exception as e:
                        print(f"Error receiving message: {e}")
                        traceback.print_exc()
                        break

                    if not data:
                        print("Received empty message, continuing")
                        continue

                    try:
                        parsedData = json.loads(data)
                    except Exception:
                        print(f"Received non-JSON message: {data}")
                        continue

                    print(f"Received data: {json.dumps(parsedData)}")

                    try:
                        author = parsedData.get("author") if isinstance(parsedData, dict) else None
                        message = parsedData.get("message") if isinstance(parsedData, dict) else None
                        context = parsedData.get("context") if isinstance(parsedData, dict) else None
                        aiOutput = getOpenAIOutput(message, author, context)
                        print(aiOutput)

                        response = {"author": "T2T", "message": aiOutput}
                        await ws.send(json.dumps(response))
                        print("Sent response to API")
                    except Exception as e:
                        print(f"Error processing message: {e}")
                        traceback.print_exc()

                # connection closed — increment retry counter and reconnect
                retries += 1

        except (ConnectionRefusedError, OSError) as e:
            wait = 1 + backoff
            print(f"Connection failed (attempt {retries+1}). Retrying in {wait}s...: {e}")
            await asyncio.sleep(wait)
            retries += 1
            continue
        except Exception as e:
            print(f"Unexpected error connecting to {apiURL}: {e}")
            traceback.print_exc()
            await asyncio.sleep(2)
            retries += 1


if __name__ == "__main__":
    asyncio.run(getT2TResponse())