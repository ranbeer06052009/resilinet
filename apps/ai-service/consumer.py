import asyncio
import json
from aiokafka import AIOKafkaConsumer

async def consume_events():
    consumer = AIOKafkaConsumer(
        'incident_created',
        bootstrap_servers='localhost:9092',
        group_id="ai-inference-group",
        auto_offset_reset="earliest"
    )
    
    # Wait for Kafka to be available
    for _ in range(5):
        try:
            await consumer.start()
            print("[AI Service] Connected to Kafka Event Bus")
            break
        except Exception as e:
            print("[AI Service] Kafka not ready, retrying...")
            await asyncio.sleep(5)
    else:
        print("[AI Service] Failed to connect to Kafka.")
        return

    try:
        async for msg in consumer:
            event = json.loads(msg.value.decode('utf-8'))
            print(f"[AI Service] Ingested event for incident {event.get('incidentId')}")
            
            # Simulated AI Inference
            # 1. NLP processing
            description = event.get('description', '')
            print(f"[AI Service] Running NLP sentiment analysis on: '{description}'")
            # TODO: Add real DistilBERT inference here
            
            # 2. Publish back or update DB (Simulated)
            print("[AI Service] Inference complete. Updating priority scores.")
            
    finally:
        await consumer.stop()
