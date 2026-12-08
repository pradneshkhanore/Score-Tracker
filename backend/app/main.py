from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from . import storage
from .schemas import MatchCreate, MatchOut

app = FastAPI(title="GullyScore API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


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