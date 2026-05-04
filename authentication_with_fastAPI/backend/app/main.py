
from fastapi import FastAPI
from app.database import Base, engine
from app.routers import auth, tasks, admin
import app.models  # ensures models are registered
from fastapi.middleware.cors import CORSMiddleware


Base.metadata.create_all(bind=engine)

app = FastAPI(title="Task API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],        # or ["http://localhost:5173"]
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)
app.include_router(auth.router)
app.include_router(tasks.router)
app.include_router(admin.router)