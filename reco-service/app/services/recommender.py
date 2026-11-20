from collections import defaultdict


def build_features_map(features: list[dict]) -> dict:
    features_map = defaultdict(set)
    for row in features:
        features_map[row["production_id"]].add((row["kind"], row["feature_id"]))
    return features_map


def build_profile(rated: list[dict], features_map: dict) -> dict:
    profile = defaultdict(int)
    for title in rated:
        for feature in features_map.get(title["production_id"], set()):
            profile[feature] += title["rating"]
    return profile


def recommend(
    rated: list[dict], candidates: list[dict], features: list[dict], limit: int = 5
) -> list[dict]:
    if not rated:
        return []

    features_map = build_features_map(features)
    profile = build_profile(rated, features_map)

    scored = []
    for candidate in candidates:
        candidate_features = features_map.get(candidate["production_id"], set())
        score = sum(profile.get(feature, 0) for feature in candidate_features)
        if score > 0:
            scored.append({**candidate, "score": score})

    scored.sort(key=lambda c: (-c["score"], c["title"]))
    return scored[:limit]
