from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI()
@app.get("/")
def root():
    return {"message": "Hospital backend running"}
# Allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/doctors")
def get_doctors():
    return [
        {
            "id": 1,
            "name": "Dr. Ananya Sharma",
            "specialty": "Cardiologist",
            "available": True
        },
        {
            "id": 2,
            "name": "Dr. Ravi Mehta",
            "specialty": "Neurologist",
            "available": False
        },
        {
            "id": 3,
            "name": "Dr. Priya Singh",
            "specialty": "Dermatologist",
            "available": True
        }
    ]

class Appointment(BaseModel):
    patient_name: str
    doctor_name: str
    date: str
    time: str

appointments: List[Appointment] = []

@app.post("/appointments")
def book_appointment(appointment: Appointment):
    appointments.append(appointment)
    return {
        "message": "Appointment booked successfully",
        "appointment": appointment
    }

@app.get("/appointments")
def get_appointments():
    return appointments
