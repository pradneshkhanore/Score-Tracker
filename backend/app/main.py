import os
import secrets

from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware

# This import must stay first: it loads backend/.env before we read settings below.
from . import storage
from .schemas import MatchCreate, MatchOut

app = FastAPI(title="Score Tracker API")

# Which websites may call this API. Comma-separated list from an environment variable.
origins_text = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")
allowed_origins = [o.strip() for o in origins_text.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)


def require_admin(x_admin_key: str | None = Header(default=None)):
    """Blocks the request unless it carries the correct X-Admin-Key header."""
    expected = os.getenv("ADMIN_KEY")
    # If ADMIN_KEY is not configured, nobody can delete (safe default).
    if not expected or not x_admin_key:
        raise HTTPException(status_code=401, detail="Wrong or missing admin key")
    # compare_digest compares in constant time, which resists timing attacks
    if not secrets.compare_digest(x_admin_key.encode(), expected.encode()):
        raise HTTPException(status_code=401, detail="Wrong or missing admin key")


@app.get("/health")
def health_check():
    """A simple way to check the server is alive."""
    return {"status": "ok"}


@app.post("/matches", response_model=MatchOut, status_code=201)
def create_match(match: MatchCreate):
    """Save a match. 201 means 'created'."""
    return storage.save_match(match)


@app.get("/matches", response_model=list[MatchOut])
def list_matches():
    """Return all saved matches, newest first."""
    return storage.get_all_matches()


@app.get("/matches/{match_id}", response_model=MatchOut)
def get_match(match_id: int):
    """Return one match by its id."""
    match = storage.get_match(match_id)
    if match is None:
        raise HTTPException(status_code=404, detail="Match not found")
    return match


@app.delete("/matches/{match_id}", dependencies=[Depends(require_admin)])
def delete_match(match_id: int):
    """Delete one match. Needs the admin key."""
    if not storage.delete_match(match_id):
        raise HTTPException(status_code=404, detail="Match not found")
    return {"deleted": 1}


@app.delete("/matches", dependencies=[Depends(require_admin)])
def delete_all_matches():
    """Delete ALL matches. Needs the admin key."""
    count = storage.delete_all_matches()
    return {"deleted": count}