import asyncio
from fastapi import FastAPI
from consumer import consume_events

app = FastAPI(title="ResiliNet AI Service")

@app.on_event("startup")
async def startup_event():
    # Start the Kafka consumer in the background
    asyncio.create_task(consume_events())

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "ai-service"}
