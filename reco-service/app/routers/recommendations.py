from uuid import UUID
from fastapi import APIRouter, Depends
from app.auth import is_key_valid
from app.repositories.library import get_rated_titles, get_candidates, get_features
from app.services.recommender import recommend
from app.schemas import RecommendationsResponse


router = APIRouter(dependencies=[Depends(is_key_valid)])


@router.get("/recommendations/{user_id}", response_model=RecommendationsResponse)
def get_recommendations(user_id: UUID):
    rated = get_rated_titles(user_id)
    if not rated:
        return {"status": "no_ratings", "recommendations": []}

    candidates = get_candidates(user_id)
    production_ids = [r["production_id"] for r in rated] + [
        c["production_id"] for c in candidates
    ]
    features = get_features(production_ids)

    return {
        "status": "ok",
        "recommendations": recommend(rated, candidates, features),
    }
