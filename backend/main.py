from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session

import models
import schema
from auth import hash_password
from database import engine, Base, get_db


Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Imbewu API",
    version="1.0"
)


@app.get("/")
def home():
    return {"message": "Welcome to Imbewu API"}


@app.post("/register", response_model=schema.UserResponse)
def register(user: schema.UserCreate,db: Session = Depends(get_db)):

    existing_user = (
        db.query(models.User)
        .filter(models.User.email == user.email)
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered."
        )

    new_user = models.User(
        full_name=user.full_name,
        email=user.email,
        phone=user.phone,
        role=user.role,
        password_hash=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user
