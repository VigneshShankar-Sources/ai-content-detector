from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TextRequest(BaseModel):
    text: str

class DetectResponse(BaseModel):
    ai_probability: int

@app.post("/detect", response_model=DetectResponse)
async def detect(request: TextRequest):
    text = request.text

    ai_probability = random.randint(20, 90)

    return {"ai_probability": ai_probability}