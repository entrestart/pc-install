from fastapi import FastAPI, APIRouter, HTTPException, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# SMTP Configuration
SMTP_HOST = os.environ.get('SMTP_HOST', '')
SMTP_PORT = int(os.environ.get('SMTP_PORT', 587))
SMTP_USERNAME = os.environ.get('SMTP_USERNAME', '')
SMTP_PASSWORD = os.environ.get('SMTP_PASSWORD', '')
SMTP_FROM_EMAIL = os.environ.get('SMTP_FROM_EMAIL', '')
CONTACT_EMAIL = os.environ.get('CONTACT_EMAIL', '')

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# Service labels mapping
SERVICE_LABELS = {
    "installation-pc": "Installation PC",
    "installation-imprimantes": "Installation Imprimantes",
    "telephonie-ip": "Téléphonie IP",
    "mise-en-reseau": "Mise en Réseau",
    "depannage": "Dépannage & Support",
    "maintenance": "Maintenance Préventive"
}


def send_contact_email(contact: dict):
    """Send email notification for new contact request"""
    if not all([SMTP_HOST, SMTP_USERNAME, SMTP_PASSWORD, CONTACT_EMAIL]):
        logger.warning("SMTP not configured, skipping email notification")
        return False
    
    try:
        # Format services list
        services_list = [SERVICE_LABELS.get(s, s) for s in contact['services']]
        services_formatted = ", ".join(services_list)
        
        # Create email content
        subject = f"🔔 Nouvelle demande de contact - {contact['name']}"
        
        html_content = f"""
        <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                <div style="background: linear-gradient(135deg, #3b82f6, #2563eb); padding: 20px; border-radius: 10px 10px 0 0;">
                    <h1 style="color: white; margin: 0; font-size: 24px;">📧 Nouvelle demande de contact</h1>
                </div>
                
                <div style="background: #f8fafc; padding: 20px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 10px 10px;">
                    <h2 style="color: #1e40af; margin-top: 0;">Informations du contact</h2>
                    
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold; width: 140px;">👤 Nom</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">{contact['name']}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold;">📧 Email</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">
                                <a href="mailto:{contact['email']}" style="color: #3b82f6;">{contact['email']}</a>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold;">📞 Téléphone</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">
                                <a href="tel:{contact['phone']}" style="color: #3b82f6;">{contact['phone']}</a>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: bold;">🛠️ Services</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">{services_formatted}</td>
                        </tr>
                    </table>
                    
                    <h3 style="color: #1e40af; margin-top: 20px;">💬 Message</h3>
                    <div style="background: white; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0;">
                        {contact['message'].replace(chr(10), '<br>')}
                    </div>
                    
                    <p style="color: #64748b; font-size: 12px; margin-top: 20px; text-align: center;">
                        Demande reçue le {datetime.now().strftime('%d/%m/%Y à %H:%M')}
                    </p>
                </div>
            </div>
        </body>
        </html>
        """
        
        text_content = f"""
        Nouvelle demande de contact - PC Install
        
        Nom: {contact['name']}
        Email: {contact['email']}
        Téléphone: {contact['phone']}
        Services souhaités: {services_formatted}
        
        Message:
        {contact['message']}
        
        ---
        Demande reçue le {datetime.now().strftime('%d/%m/%Y à %H:%M')}
        """
        
        # Create message
        msg = MIMEMultipart('alternative')
        msg['Subject'] = subject
        msg['From'] = f"PC Install <{SMTP_FROM_EMAIL}>"
        msg['To'] = CONTACT_EMAIL
        msg['Reply-To'] = contact['email']
        
        # Attach both plain text and HTML versions
        msg.attach(MIMEText(text_content, 'plain', 'utf-8'))
        msg.attach(MIMEText(html_content, 'html', 'utf-8'))
        
        # Send email
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
            server.starttls()
            server.login(SMTP_USERNAME, SMTP_PASSWORD)
            server.send_message(msg)
        
        logger.info(f"Email notification sent for contact request from {contact['email']}")
        return True
        
    except Exception as e:
        logger.error(f"Failed to send email notification: {e}")
        return False


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# Contact Request Models
class ContactRequestCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    services: List[str]
    message: str

class ContactRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    services: List[str]
    message: str
    status: str = "pending"  # pending, contacted, completed
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# Contact Request Routes
@api_router.post("/contact", response_model=ContactRequest)
async def create_contact_request(input: ContactRequestCreate, background_tasks: BackgroundTasks):
    """Create a new contact request / quote request"""
    try:
        contact_dict = input.model_dump()
        contact_obj = ContactRequest(**contact_dict)
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = contact_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        await db.contact_requests.insert_one(doc)
        logger.info(f"New contact request created: {contact_obj.id} from {contact_obj.email}")
        
        # Send email notification in background
        background_tasks.add_task(send_contact_email, contact_dict)
        
        return contact_obj
    except Exception as e:
        logger.error(f"Error creating contact request: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de l'envoi de la demande")

@api_router.get("/contact", response_model=List[ContactRequest])
async def get_contact_requests():
    """Get all contact requests (for admin purposes)"""
    contact_requests = await db.contact_requests.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for request in contact_requests:
        if isinstance(request.get('created_at'), str):
            request['created_at'] = datetime.fromisoformat(request['created_at'])
    
    return contact_requests

@api_router.get("/contact/{request_id}", response_model=ContactRequest)
async def get_contact_request(request_id: str):
    """Get a specific contact request by ID"""
    contact_request = await db.contact_requests.find_one({"id": request_id}, {"_id": 0})
    
    if not contact_request:
        raise HTTPException(status_code=404, detail="Demande non trouvée")
    
    if isinstance(contact_request.get('created_at'), str):
        contact_request['created_at'] = datetime.fromisoformat(contact_request['created_at'])
    
    return contact_request


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()