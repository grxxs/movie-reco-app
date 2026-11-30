from uuid import UUID
from fastapi import APIRouter, Depends
from app.auth import is_key_valid
from app.repositories.library import get_rated_titles, get_candidates, get_features
from app.services.recommender import recommend, count_positive, LOW_DATA_THRESHOLD
from app.schemas import RecommendationsResponse


router = APIRouter(dependencies=[Depends(is_key_valid)])


@router.get("/recommendations/{user_id}", response_model=RecommendationsResponse)
def get_recommendations(user_id: UUID):
    rated = get_rated_titles(user_id)
    positive = count_positive(rated)
    if positive == 0:
        return {"status": "no_ratings", "low_data": False, "recommendations": []}

    candidates = get_candidates(user_id)
    features = get_features()

    return {
        "status": "ok",
        "low_data": positive < LOW_DATA_THRESHOLD,
        "recommendations": recommend(rated, candidates, features),
    }
