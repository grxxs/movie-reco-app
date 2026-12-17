import uuid
import psycopg
import pytest
from app.routers import health, recommendations

USER_ID = uuid.UUID("3f2b8c1e-5d4a-4b6f-9e21-7a0c9d8e1f23")
URL = f"/recommendations/{USER_ID}"
DRAMA = 18
CANDIDATE_ID = 100


@pytest.fixture
def library(monkeypatch):
    data = {"rated": [], "candidates": [], "features": [], "calls": []}

    def fake_get_rated_titles(user_id):
        data["calls"].append(("rated", user_id))
        return data["rated"]

    def fake_get_candidates(user_id):
        data["calls"].append(("candidates", user_id))
        return data["candidates"]

    def fake_get_features():
        data["calls"].append(("features", None))
        return data["features"]

    monkeypatch.setattr(recommendations, "get_rated_titles", fake_get_rated_titles)
    monkeypatch.setattr(recommendations, "get_candidates", fake_get_candidates)
    monkeypatch.setattr(recommendations, "get_features", fake_get_features)
    return data


def fill_library(data, positive=0, neutral=0, negative=0):
    rated_values = [4] * positive + [2] * neutral + [1] * negative
    data["rated"] = [
        {"production_id": production_id, "rating": rating}
        for production_id, rating in enumerate(rated_values, start=1)
    ]
    data["candidates"] = [
        {
            "production_id": CANDIDATE_ID,
            "tmdb_id": 550,
            "media_type": "MOVIE",
            "title": "Podziemny krąg",
            "poster_path": "/poster.jpg",
            "release_date": None,
        }
    ]
    data["features"] = [
        {"production_id": production_id, "kind": "genre", "feature_id": DRAMA}
        for production_id in [*range(1, len(rated_values) + 1), CANDIDATE_ID]
    ]


def test_health_is_open_without_key(client):
    response = client.get("/health")

    assert response.status_code == 200


def test_health_db_hides_error_details(client, monkeypatch):
    def broken_connection():
        raise psycopg.OperationalError("password authentication failed for user secret_user")

    monkeypatch.setattr(health.pool, "connection", broken_connection)

    response = client.get("/health/db")

    assert response.status_code == 503
    assert response.json() == {"detail": "Błąd połączenia z bazą"}
    assert "secret_user" not in response.text


@pytest.mark.parametrize(
    "headers",
    [{}, {"X-API-Key": "zly-klucz"}, {"X-API-Key": "zły-klucz".encode("utf-8")}],
    ids=["brak klucza", "zły klucz", "polskie znaki"],
)
def test_wrong_or_missing_key_is_rejected_before_database(client, library, headers):
    fill_library(library, positive=5)

    response = client.get(URL, headers=headers)

    assert response.status_code == 401
    assert library["calls"] == []


def test_invalid_user_id_is_rejected(client, auth_headers, library):
    response = client.get("/recommendations/nie-uuid", headers=auth_headers)

    assert response.status_code == 422
    assert library["calls"] == []


@pytest.mark.parametrize(
    "neutral, negative",
    [(0, 0), (0, 3), (2, 3)],
    ids=["brak ocen", "tylko 1", "tylko 1 i 2"],
)
def test_no_ratings_3_to_5_gives_no_ratings(client, auth_headers, library, neutral, negative):
    fill_library(library, neutral=neutral, negative=negative)

    response = client.get(URL, headers=auth_headers)

    assert response.status_code == 200
    assert response.json() == {"status": "no_ratings", "low_data": False, "recommendations": []}


@pytest.mark.parametrize(
    "positive, expected_low_data",
    [(1, True), (4, True), (5, False), (12, False)],
)
def test_low_data_below_five_ratings_3_to_5(client, auth_headers, library, positive, expected_low_data):
    fill_library(library, positive=positive)

    response = client.get(URL, headers=auth_headers)

    assert response.status_code == 200
    assert response.json()["status"] == "ok"
    assert response.json()["low_data"] is expected_low_data


def test_ratings_1_and_2_do_not_count_towards_threshold(client, auth_headers, library):
    fill_library(library, positive=4, neutral=3, negative=3)

    response = client.get(URL, headers=auth_headers)

    assert response.json()["low_data"] is True


def test_uses_user_id_from_url(client, auth_headers, library):
    fill_library(library, positive=1)

    client.get(URL, headers=auth_headers)

    assert ("rated", USER_ID) in library["calls"]
    assert ("candidates", USER_ID) in library["calls"]


def test_response_matches_next_js_contract(client, auth_headers, library):
    fill_library(library, positive=5)

    response = client.get(URL, headers=auth_headers)
    recommendation = response.json()["recommendations"][0]

    assert set(recommendation) == {
        "tmdb_id",
        "media_type",
        "title",
        "poster_path",
        "release_date",
        "score",
    }
    assert recommendation["tmdb_id"] == 550
    assert recommendation["title"] == "Podziemny krąg"
    assert 0 < recommendation["score"] <= 1
