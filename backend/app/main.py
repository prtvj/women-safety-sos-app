from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import auth, contacts, sos
from app.db.database import engine, Base
from app.core.config import get_settings

# Create DB tables
Base.metadata.create_all(bind=engine)

settings = get_settings()

app = FastAPI(title=settings.PROJECT_NAME)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(contacts.router, prefix="/api/contacts", tags=["Contacts"])
app.include_router(sos.router, prefix="/api/sos", tags=["SOS"])

@app.get("/")
def health_check():
    return {"status": "ok", "message": "Women Safety API is running"}
