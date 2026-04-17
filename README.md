# Women Safety SOS Alert & Location Sharing App

A robust full-stack solution built with a FastAPI (Python) backend and React frontend. It allows users to register, manage emergency contacts, and trigger an SOS alert that captures their geolocation and alerts their contacts.

## Tech Stack
- **Frontend**: React (Vite), React Router, Axios, Custom Premium CSS
- **Backend**: FastAPI, SQLAlchemy, Pydantic, Passlib, PyJWT
- **Database**: MySQL Connect
- **Services**: Twilio API (SMS Alerts), Google Maps (Location Links)

## Prerequisites
- Node.js 18+
- Python 3.10+
- MySQL Server 8.0+
- Twilio Account (for SMS alerts)

## Setup Instructions

### 1. Database Setup
1. Open your MySQL client and run the setup script located in `database/schema.sql`.
   ```sql
   source database/schema.sql;
   ```
2. Verify that the `womensafety` database is created.

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a Virtual Environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Setup Environment Variables:
   - Edit `app/core/config.py` OR create a `.env` file in the `backend/` directory based on the variables in `config.py`.
   - Provide your `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and `TWILIO_PHONE_NUMBER`.
   - Update `DATABASE_URL` if your MySQL credentials differ from `root:password@localhost:3306`.
5. Start the FastAPI server:
   ```bash
   uvicorn app.main:app --reload
   ```
   Backend will be running at `http://localhost:8000`. API docs available at `http://localhost:8000/docs`.

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install Node dependencies (if not already done):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Frontend will be running at `http://localhost:5173`.

### 4. Docker Setup (Optional)
If you prefer running the app via Docker, you can stand up the entire stack using `docker-compose.yml`:
```bash
docker-compose up --build
```
This will launch MySQL on port `3306`, FastAPI on port `8000`, and Vite React on port `5173`.

## Architecture Note
- Modular components separated into `frontend` and `backend`.
- Database initialized automatically using `engine.bind` in FastAPI and Docker volumes.
- Passwords are encrypted securely using Bcrypt hashing.
- API is protected via OAuth2 with Bearer token matching.
