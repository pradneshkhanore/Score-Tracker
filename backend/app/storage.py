from datetime import datetime, timezone

from .schemas import MatchCreate

# A dictionary: id -> match data. It lives in memory and is lost on restart.
_matches: dict[int, dict] = {}
_next_id = 1


def save_match(data: MatchCreate) -> dict:
    global _next_id
    record = {
        "id": _next_id,
        "createdAt": datetime.now(timezone.utc).isoformat(),
        **data.model_dump(),  # turn the validated data into a plain dictionary
    }
    _matches[_next_id] = record
    _next_id += 1
    return record


def get_all_matches() -> list[dict]:
    # newest first
    return sorted(_matches.values(), key=lambda m: m["id"], reverse=True)


def get_match(match_id: int) -> dict | None:
    return _matches.get(match_id)