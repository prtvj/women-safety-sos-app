from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.db.database import get_db
from app.models.alert import Alert
from app.models.contact import Contact
from app.schemas.alert_schema import AlertCreate, AlertResponse
from app.routes.auth import get_current_user
from app.models.user import User
from app.services.location_service import generate_google_maps_link
from app.services.twilio_service import send_sos_message

router = APIRouter()

@router.post("/", response_model=AlertResponse)
def trigger_sos(alert: AlertCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    # Create Alert
    db_alert = Alert(
        user_id=current_user.id,
        latitude=alert.latitude,
        longitude=alert.longitude,
        status="Triggered"
    )
    db.add(db_alert)
    db.commit()
    db.refresh(db_alert)

    # Get user contacts
    contacts = db.query(Contact).filter(Contact.user_id == current_user.id).all()
    
    # Generate link and notify
    maps_link = generate_google_maps_link(alert.latitude, alert.longitude)
    for contact in contacts:
        send_sos_message(contact.phone_number, maps_link, current_user.full_name)

    return db_alert

@router.get("/history", response_model=List[AlertResponse])
def get_alert_history(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return db.query(Alert).filter(Alert.user_id == current_user.id).order_by(Alert.created_at.desc()).all()
