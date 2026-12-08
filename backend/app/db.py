import os

import psycopg
from dotenv import load_dotenv
from psycopg.rows import dict_row

load_dotenv()  # reads backend/.env

DATABASE_URL = os.getenv("DATABASE_URL")


def get_connection():
    """Open a new connection. Rows come back as dictionaries, e.g. {"id": 1}."""
    if not DATABASE_URL:
        raise RuntimeError("DATABASE_URL is missing. Check backend/.env")
    return psycopg.connect(DATABASE_URL, row_factory=dict_row)