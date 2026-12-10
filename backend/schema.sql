-- Score Tracker database schema

CREATE TABLE matches (
    id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    format      TEXT        NOT NULL,
    overs       INTEGER     NOT NULL CHECK (overs BETWEEN 1 AND 50),
    result      TEXT,
    toss        TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE teams (
    id        INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    match_id  INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    side      CHAR(1) NOT NULL CHECK (side IN ('A', 'B')),
    name      TEXT    NOT NULL,
    UNIQUE (match_id, side)
);

CREATE TABLE players (
    id        INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    team_id   INTEGER NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
    name      TEXT    NOT NULL,
    position  INTEGER NOT NULL  -- batting order: 1, 2, 3...
);

CREATE TABLE balls (
    id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    match_id     INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    innings      INTEGER NOT NULL CHECK (innings IN (1, 2)),
    ball_number  INTEGER NOT NULL,  -- order within the innings
    type         TEXT    NOT NULL
                 CHECK (type IN ('RUN', 'WIDE', 'NO_BALL', 'BYE', 'LEG_BYE', 'WICKET')),
    runs         INTEGER,
    striker      TEXT    NOT NULL,
    non_striker  TEXT    NOT NULL,
    bowler       TEXT    NOT NULL,
    dismissal    TEXT,
    out_batter   TEXT,
    UNIQUE (match_id, innings, ball_number)
);