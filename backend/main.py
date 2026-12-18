
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from risk_engine import calculate_connection_risk

app = FastAPI(
    title="Fog Mode API",
    description="Train connection risk assessment API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class RiskRequest(BaseModel):
    available_minutes: int
    transfer_buffer: int = Field(default=20, gt=0)
    data_available: bool = True
    data_stale: bool = False
    cancelled: bool = False
    diverted: bool = False


@app.get("/")
def home():
    return {
        "message": "Fog Mode API is running",
        "status": "healthy"
    }


@app.post("/calculate-risk")
def calculate_risk(request: RiskRequest):
    result = calculate_connection_risk(
        available_minutes=request.available_minutes,
        transfer_buffer=request.transfer_buffer,
        data_available=request.data_available,
        data_stale=request.data_stale,
        cancelled=request.cancelled,
        diverted=request.diverted
    )

    return result
