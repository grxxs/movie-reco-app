from fastapi import APIRouter, HTTPException
from app.db import pool
import psycopg


router = APIRouter()


@router.get("/health")
async def health():
    return {"status": "healthy"}


@router.get("/health/db")
def health_db():
    try:
        with pool.connection() as conn:
            conn.execute("SELECT 1")
            return {"db": "ok"}
    except psycopg.Error as error:
        print(f"Błąd połączenia z bazą: {error}", flush=True)
        raise HTTPException(status_code=503, detail="Błąd połączenia z bazą")
