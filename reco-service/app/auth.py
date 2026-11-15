from fastapi.security import APIKeyHeader
from app.config import settings
import secrets
from fastapi import HTTPException, Depends


api_key_reader = APIKeyHeader(name="X-API-Key", auto_error=False)


def is_key_valid(api_key: str | None = Depends(api_key_reader)):
    if api_key is None:
        raise HTTPException(status_code=401, detail="Błąd autoryzacji")
    is_valid = secrets.compare_digest(
        api_key.encode(), settings.api_key.encode())
    if not is_valid:
        raise HTTPException(status_code=401, detail="Błąd autoryzacji")
