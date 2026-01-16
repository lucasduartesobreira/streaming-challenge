from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings

app = FastAPI(
    title=settings.app_name,
    debug=settings.debug
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Register routers
from app.api import events, flags
app.include_router(events.router)
app.include_router(flags.router)


@app.get("/")
async def root():
    return {"message": "Event Replay System API"}


@app.get("/health")
async def health():
    return {"status": "healthy"}
