from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from passlib.context import CryptContext
from datetime import datetime, timedelta
from typing import Annotated
from pydantic import BaseModel
import os
import secrets
import jwt
import json

# Database Configuration
DATABASE_URL = os.environ.get("DATABASE_URL", "sqlite:///./portfolio.db")  # Default to SQLite for simplicity
engine = create_engine(DATABASE_URL)
Base = declarative_base()
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# JWT Configuration
SECRET_KEY = os.environ.get("SECRET_KEY", secrets.token_hex(32)) # Use a strong, randomly generated secret in production
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# Password Hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# OAuth2 Configuration
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")


# Database Models
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    email = Column(String, unique=True, index=True)
    is_active = Column(Boolean, default=True)


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    mission = Column(String)
    persona = Column(String)
    usp = Column(String)
    monetization = Column(String)
    growth = Column(String)
    brand_tone = Column(String)
    colors = Column(String)  # JSON-serialized dictionary of HSL colors
    sitemap = Column(String)  # JSON-serialized list of sitemap pages
    owner_username = Column(String)


# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Password Hashing Functions
def get_password_hash(password):
    return pwd_context.hash(password)


def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)


# JWT Token Functions
def create_access_token(data: dict, expires_delta: timedelta | None = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


# FastAPI App
app = FastAPI(title="FlowForge AI API Engine")

# CORS Setup
origins = [
    "http://localhost",
    "http://localhost:8000",
    "http://localhost:8080",
    "http://localhost:3000", # Add your frontend URL here,
    "*", # WARNING:  Only for development.  Remove for production.
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables on startup
@app.on_event("startup")
async def startup_event():
    Base.metadata.create_all(bind=engine)


# Pydantic Schemas
class UserCreate(BaseModel):
    username: str
    password: str
    email: str


class ProjectCreate(BaseModel):
    name: str
    mission: str
    persona: str
    usp: str
    monetization: str
    growth: str
    brand_tone: str
    colors: str  # JSON representation
    sitemap: str  # JSON representation


# Endpoints

# User Registration
@app.post("/register", status_code=status.HTTP_201_CREATED)
async def register_user(user: UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")

    db_user = db.query(User).filter(User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_password = get_password_hash(user.password)
    db_user = User(username=user.username, hashed_password=hashed_password, email=user.email)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return {"message": "User created successfully"}


# Login and Token Generation
@app.post("/token")
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == form_data.username).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    if not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(data={"sub": user.username}, expires_delta=access_token_expires)
    return {"access_token": access_token, "token_type": "bearer"}


# Get Current User (Protected Endpoint)
async def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
    except jwt.PyJWTError:
        raise credentials_exception
    user = db.query(User).filter(User.username == username).first()
    if user is None:
        raise credentials_exception
    return user


@app.get("/users/me", response_model=None)
async def read_users_me(current_user: User = Depends(get_current_user)):
    return current_user


# FlowForge Projects Storage
@app.post("/projects", status_code=status.HTTP_201_CREATED)
async def create_project(project: ProjectCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    db_project = Project(
        name=project.name,
        mission=project.mission,
        persona=project.persona,
        usp=project.usp,
        monetization=project.monetization,
        growth=project.growth,
        brand_tone=project.brand_tone,
        colors=project.colors,
        sitemap=project.sitemap,
        owner_username=current_user.username
    )
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return {"message": "Project created successfully", "project_id": db_project.id}


@app.get("/projects")
async def list_projects(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    projects = db.query(Project).filter(Project.owner_username == current_user.username).all()
    return projects


@app.get("/projects/{project_id}/export")
async def export_project_files(project_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id, Project.owner_username == current_user.username).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    try:
        colors_dict = json.loads(project.colors)
    except Exception:
        colors_dict = {"dark": "222 30% 8%", "light": "30 20% 98%", "primary": "250 84% 64%"}

    react_code = f"""// Generated React Landing Page for {project.name}
import React from 'react';
import { '{ motion }' } from 'framer-motion';

export default function App() {{
  return (
    <div className="min-h-screen bg-[#07070a] text-slate-100 font-sans antialiased">
      <nav className="flex justify-between items-center p-6 border-b border-white/5">
        <div className="flex items-center gap-2 font-bold text-lg text-[#9061f9]">
          <span>⚡ {project.name}</span>
        </div>
      </nav>
      <section className="px-6 py-20 text-center max-w-4xl mx-auto flex flex-col items-center gap-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          {project.name}
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-xl">
          {project.mission}
        </p>
      </section>
    </div>
  );
}}
"""
    return {
        "project_name": project.name,
        "files": {
            "page.tsx": react_code,
            "tailwind.config.js": f"module.exports = {{ theme: {{ extend: {{ colors: {project.colors} }} }} }}",
            "global.css": "body { margin: 0; }"
        }
    }