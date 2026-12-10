from typing import Literal, Optional

from pydantic import BaseModel, Field


class Ball(BaseModel):
    # Only these exact values are accepted for the ball type
    type: Literal["RUN", "WIDE", "NO_BALL", "BYE", "LEG_BYE", "WICKET"]
    runs: Optional[int] = Field(default=None, ge=0, le=7)
    striker: str
    nonStriker: str
    bowler: str
    dismissal: Optional[str] = None
    outBatter: Optional[str] = None


class Team(BaseModel):
    name: str = Field(min_length=1, max_length=50)
    players: list[str] = Field(min_length=2, max_length=15)


class MatchCreate(BaseModel):
    """What the frontend sends when saving a match."""
    format: str
    overs: int = Field(ge=1, le=50)
    teamA: Team
    teamB: Team
    firstInningsBalls: list[Ball] = []
    secondInningsBalls: list[Ball] = []
    result: Optional[str] = None
    toss: Optional[str] = Field(default=None, max_length=200)


class MatchOut(MatchCreate):
    """What the backend sends back: the same data plus an id and a time."""
    id: int
    createdAt: str