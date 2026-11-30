from datetime import datetime
from typing import Literal
from pydantic import BaseModel


class Recommendation(BaseModel):
    tmdb_id: int
    media_type: Literal["MOVIE", "TV"]
    title: str
    poster_path: str | None
    release_date: datetime | None
    score: float


class RecommendationsResponse(BaseModel):
    status: Literal["ok", "no_ratings"]
    low_data: bool
    recommendations: list[Recommendation]
