from collections import defaultdict
import numpy as np
from sklearn.preprocessing import MultiLabelBinarizer
from sklearn.feature_extraction.text import TfidfTransformer
from sklearn.metrics.pairwise import cosine_similarity


LIKE_WEIGHTS = {3: 1, 4: 2, 5: 3}
DISLIKE_WEIGHTS = {1: 1}
LIKE_FACTOR = 0.8
DISLIKE_FACTOR = 0.1
LOW_DATA_THRESHOLD = 5


def build_features_map(features: list[dict]) -> dict:
    features_map = defaultdict(set)
    for row in features:
        features_map[row["production_id"]].add((row["kind"], row["feature_id"]))
    return features_map


def build_vectors(features_map: dict) -> tuple[dict, np.ndarray]:
    production_ids = list(features_map.keys())
    multi_hot = MultiLabelBinarizer().fit_transform(
        [features_map[production_id] for production_id in production_ids]
    )
    vectors = TfidfTransformer(norm="l2", smooth_idf=True).fit_transform(multi_hot)
    rows = {production_id: index for index, production_id in enumerate(production_ids)}
    return rows, vectors.toarray()


def weighted_average(
    rated: list[dict], weights: dict, rows: dict, vectors: np.ndarray
) -> np.ndarray:
    selected = [
        title
        for title in rated
        if title["rating"] in weights and title["production_id"] in rows
    ]
    if not selected:
        return np.zeros(vectors.shape[1])

    return np.average(
        vectors[[rows[title["production_id"]] for title in selected]],
        axis=0,
        weights=[weights[title["rating"]] for title in selected],
    )


def build_profile(rated: list[dict], rows: dict, vectors: np.ndarray) -> np.ndarray:
    like = weighted_average(rated, LIKE_WEIGHTS, rows, vectors)
    dislike = weighted_average(rated, DISLIKE_WEIGHTS, rows, vectors)
    return LIKE_FACTOR * like - DISLIKE_FACTOR * dislike


def count_positive(rated: list[dict]) -> int:
    return sum(1 for title in rated if title["rating"] in LIKE_WEIGHTS)


def recommend(
    rated: list[dict], candidates: list[dict], features: list[dict], limit: int = 5
) -> list[dict]:
    if count_positive(rated) == 0:
        return []

    features_map = build_features_map(features)
    rows, vectors = build_vectors(features_map)
    profile = build_profile(rated, rows, vectors)
    if not profile.any():
        return []

    candidates = [c for c in candidates if c["production_id"] in rows]
    if not candidates:
        return []

    candidate_vectors = vectors[[rows[c["production_id"]] for c in candidates]]
    scores = cosine_similarity([profile], candidate_vectors)[0]

    scored = []
    for candidate, score in zip(candidates, scores):
        if score > 0:
            scored.append({**candidate, "score": float(score)})

    scored.sort(key=lambda c: (-c["score"], c["title"]))
    return scored[:limit]
