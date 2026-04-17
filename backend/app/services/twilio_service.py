import os
from twilio.rest import Client
from app.core.config import get_settings

settings = get_settings()

def send_sos_message(to_number: str, google_maps_link: str, user_name: str):
    if not settings.TWILIO_ACCOUNT_SID or not settings.TWILIO_AUTH_TOKEN:
        print(f"Mock SOS SMS to {to_number}: {user_name} needs help! Location: {google_maps_link}")
        return True

    try:
        client = Client(settings.TWILIO_ACCOUNT_SID, settings.TWILIO_AUTH_TOKEN)
        message = client.messages.create(
            body=f"SOS Alert! {user_name} needs immediate help. Their current location is: {google_maps_link}",
            from_=settings.TWILIO_PHONE_NUMBER,
            to=to_number
        )
        return True
    except Exception as e:
        print(f"Failed to send SMS: {e}")
        return False
