from .db import get_connection
from .schemas import MatchCreate


def save_match(data: MatchCreate) -> dict:
    # "with" saves (commits) everything if no error happens.
    # If an error happens midway, it undoes everything (rollback),
    # so we never save half a match.
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO matches (format, overs, result, toss) VALUES (%s, %s, %s, %s) RETURNING id",
                (data.format, data.overs, data.result, data.toss),
            )
            match_id = cur.fetchone()["id"]

            # Teams and their players
            for side, team in (("A", data.teamA), ("B", data.teamB)):
                cur.execute(
                    "INSERT INTO teams (match_id, side, name) VALUES (%s, %s, %s) RETURNING id",
                    (match_id, side, team.name),
                )
                team_id = cur.fetchone()["id"]

                for position, player_name in enumerate(team.players, start=1):
                    cur.execute(
                        "INSERT INTO players (team_id, name, position) VALUES (%s, %s, %s)",
                        (team_id, player_name, position),
                    )

            # Balls of both innings
            for innings_no, balls in ((1, data.firstInningsBalls), (2, data.secondInningsBalls)):
                for number, ball in enumerate(balls, start=1):
                    cur.execute(
                        """
                        INSERT INTO balls
                            (match_id, innings, ball_number, type, runs,
                             striker, non_striker, bowler, dismissal, out_batter)
                        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                        """,
                        (
                            match_id, innings_no, number, ball.type, ball.runs,
                            ball.striker, ball.nonStriker, ball.bowler,
                            ball.dismissal, ball.outBatter,
                        ),
                    )

    return get_match(match_id)


def get_all_matches() -> list[dict]:
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT id, format, overs, result, toss, created_at FROM matches ORDER BY id DESC"
            )
            rows = cur.fetchall()
            return [_build_match(cur, row) for row in rows]


def get_match(match_id: int) -> dict | None:
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT id, format, overs, result, toss, created_at FROM matches WHERE id = %s",
                (match_id,),
            )
            row = cur.fetchone()
            if row is None:
                return None
            return _build_match(cur, row)


def _build_match(cur, m: dict) -> dict:
    """Collect teams, players and balls for one match, in the shape our API returns."""
    cur.execute("SELECT id, side, name FROM teams WHERE match_id = %s", (m["id"],))
    teams = {}
    for team in cur.fetchall():
        cur.execute(
            "SELECT name FROM players WHERE team_id = %s ORDER BY position",
            (team["id"],),
        )
        players = [p["name"] for p in cur.fetchall()]
        teams[team["side"]] = {"name": team["name"], "players": players}

    cur.execute(
        """
        SELECT innings, type, runs, striker, non_striker, bowler, dismissal, out_batter
        FROM balls
        WHERE match_id = %s
        ORDER BY innings, ball_number
        """,
        (m["id"],),
    )
    first, second = [], []
    for b in cur.fetchall():
        ball = {
            "type": b["type"],
            "runs": b["runs"],
            "striker": b["striker"],
            "nonStriker": b["non_striker"],
            "bowler": b["bowler"],
            "dismissal": b["dismissal"],
            "outBatter": b["out_batter"],
        }
        (first if b["innings"] == 1 else second).append(ball)

    return {
        "id": m["id"],
        "createdAt": m["created_at"].isoformat(),
        "format": m["format"],
        "overs": m["overs"],
        "result": m["result"],
        "toss": m["toss"],
        "teamA": teams["A"],
        "teamB": teams["B"],
        "firstInningsBalls": first,
        "secondInningsBalls": second,
    }

def delete_match(match_id: int) -> bool:
    """Delete one match. Returns True if a match was deleted."""
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("DELETE FROM matches WHERE id = %s", (match_id,))
            return cur.rowcount > 0  # rowcount = how many rows were deleted


def delete_all_matches() -> int:
    """Delete every match. Returns how many were deleted."""
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("DELETE FROM matches")
            return cur.rowcount