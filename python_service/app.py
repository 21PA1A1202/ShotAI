from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Message(BaseModel):
    message: str

@app.post("/api/py")
async def handle_request(data: Message):
    reply = f"Python received: {data.message}"
    return {"reply": reply}
