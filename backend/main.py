from fastapi import FastAPI, Depends, HTTPException, Response
from sqlalchemy.orm import Session
from db import Base, engine, get_db
from models import User
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173."],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RegisterRequest(BaseModel):
    fullName: str
    email: str
    password: str

class LoginRequest(BaseModel):
    email: str
    password: str


@app.post("/register")
def register_user(req: RegisterRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == req.email).first()
    if user:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = User(fullName=req.fullName, email=req.email, password=req.password)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"msg": "User registered successfully", "email": new_user.email}


@app.post("/login")
def login_user(req: LoginRequest, response: Response, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == req.email).first()
    if not user or user.password != req.password:
        raise HTTPException(status_code=400, detail="Invalid credentials")

    # Cookie set
    response.set_cookie(
        key="user_email",
        value=user.email,
        httponly=True,
        max_age=3600,   # 1 ghanta valid
        samesite="Lax"
    )

    return {"msg": "Login successful", "email": user.email}



@app.post("/logout")
def logout_user(response: Response):
    response.delete_cookie("user_email")
    return {"msg": "Logged out successfully"}
