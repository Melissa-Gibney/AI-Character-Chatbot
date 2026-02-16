import asyncio
import json
import open_ai_model
import websockets

apiURL = "ws://api:8081/"

def createPrompt(message, author):# context):
        return f"{author} says: {message}\nVervada says: "

def getOpenAIOutput(message, author, context):
    open_ai_model.userRequest = createPrompt(message, author)
    return open_ai_model.getCompletion()

async def getT2TResponse(retries: int = 0):
    backoff = min(5, retries)
    try:
        async with websockets.connect(apiURL) as ws:
            # await ws.send("Test T2T Client Connection")
            print("Waiting for input...")

            data = await ws.recv()
            try:
                data = json.loads(data)
            except Exception:
                print(f"Received non-JSON message: {data}")
                return

            print(f"Recieved data: {json.dumps(data)}")
            print(getOpenAIOutput(data.message, data.author, data.context))

    except (ConnectionRefusedError, OSError) as e:
        wait = 1 + backoff
        print(f"Connection failed (attempt {retries+1}). Retrying in {wait}s...")
        await asyncio.sleep(wait)
        await getT2TResponse(retries + 1)
    except Exception as e:
        print(f"Unexpected error connecting to {apiURL}: {e}")

if __name__ == "__main__":
    asyncio.run(getT2TResponse())