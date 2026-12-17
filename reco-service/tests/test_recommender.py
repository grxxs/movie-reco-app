import pytest
from app.services.recommender import recommend, count_positive

DRAMA = 18
CRIME = 80
COMEDY = 35
RARE_KEYWORD = 1000


def genres(production_id, *genre_ids):
    return [
        {"production_id": production_id, "kind": "genre", "feature_id": genre_id}
        for genre_id in genre_ids
    ]


def keywords(production_id, *keyword_ids):
    return [
        {"production_id": production_id, "kind": "keyword", "feature_id": keyword_id}
        for keyword_id in keyword_ids
    ]


def ratings(*pairs):
    return [{"production_id": production_id, "rating": rating} for production_id, rating in pairs]


def candidate(production_id, title):
    return {"production_id": production_id, "title": title}


def scores_by_title(result):
    return {title["title"]: title["score"] for title in result}


PAPER_FEATURES = (
    genres(1, DRAMA, CRIME)
    + genres(2, CRIME)
    + genres(3, DRAMA, COMEDY)
    + genres(4, CRIME)
    + genres(5, COMEDY)
)
PAPER_CANDIDATES = [candidate(4, "X"), candidate(5, "Y")]


@pytest.mark.parametrize(
    "rated, expected_x",
    [
        (ratings((1, 5), (2, 4), (3, 1)), 0.898),
        (ratings((1, 3), (2, 4), (3, 1)), 0.977),
        (ratings((1, 5), (2, 4)), 0.861),
    ],
    ids=["A=5 B=4 C=1", "A=3 B=4 C=1", "A=5 B=4 C bez oceny"],
)
def test_paper_example(rated, expected_x):
    result = recommend(rated, PAPER_CANDIDATES, PAPER_FEATURES)

    assert [title["title"] for title in result] == ["X"]
    assert result[0]["score"] == pytest.approx(expected_x, abs=0.001)


def test_rating_2_is_ignored():
    without_c = recommend(ratings((1, 5), (2, 4)), PAPER_CANDIDATES, PAPER_FEATURES)
    with_c_rated_2 = recommend(
        ratings((1, 5), (2, 4), (3, 2)), PAPER_CANDIDATES, PAPER_FEATURES
    )

    assert with_c_rated_2 == without_c


@pytest.mark.parametrize(
    "rated",
    [ratings(), ratings((3, 1)), ratings((1, 2), (3, 1))],
    ids=["brak ocen", "tylko 1", "tylko 1 i 2"],
)
def test_no_recommendations_without_ratings_3_to_5(rated):
    assert recommend(rated, PAPER_CANDIDATES, PAPER_FEATURES) == []


def test_count_positive_counts_only_ratings_3_to_5():
    rated = ratings((1, 1), (2, 2), (3, 3), (4, 4), (5, 5))

    assert count_positive(rated) == 3


def test_higher_rating_weighs_more():
    features = genres(1, DRAMA) + genres(2, COMEDY) + genres(3, DRAMA) + genres(4, COMEDY)
    candidates = [candidate(3, "Dramat"), candidate(4, "Komedia")]

    scores = scores_by_title(recommend(ratings((1, 5), (2, 3)), candidates, features))

    assert scores["Dramat"] > scores["Komedia"]


def test_disliked_title_lowers_similar_candidates():
    features = PAPER_FEATURES + genres(6, DRAMA)
    candidates = [candidate(6, "Dramat")]

    without_dislike = scores_by_title(recommend(ratings((1, 5)), candidates, features))
    with_dislike = scores_by_title(recommend(ratings((1, 5), (3, 1)), candidates, features))

    assert with_dislike.get("Dramat", 0) < without_dislike["Dramat"]


def test_rare_feature_weighs_more_than_common_one():
    features = (
        genres(1, DRAMA)
        + keywords(1, RARE_KEYWORD)
        + genres(2, DRAMA)
        + genres(3, DRAMA)
        + genres(4, DRAMA)
        + genres(5, DRAMA)
        + keywords(6, RARE_KEYWORD)
    )
    candidates = [candidate(5, "Częsty gatunek"), candidate(6, "Rzadkie słowo")]

    scores = scores_by_title(recommend(ratings((1, 5)), candidates, features))

    assert scores["Rzadkie słowo"] > scores["Częsty gatunek"]


def test_unrelated_candidate_is_not_recommended():
    features = genres(1, DRAMA) + genres(2, COMEDY)

    assert recommend(ratings((1, 5)), [candidate(2, "Komedia")], features) == []


def test_candidate_without_features_is_not_recommended():
    features = genres(1, DRAMA) + genres(2, DRAMA)
    candidates = [candidate(2, "Dramat"), candidate(3, "Bez cech")]

    result = recommend(ratings((1, 5)), candidates, features)

    assert [title["title"] for title in result] == ["Dramat"]


def test_returns_at_most_five_best_first():
    features = (
        genres(1, DRAMA, CRIME)
        + genres(2, DRAMA, CRIME)
        + genres(3, DRAMA, CRIME, COMEDY)
        + genres(4, DRAMA)
        + genres(5, CRIME)
        + genres(6, DRAMA, COMEDY)
        + genres(7, CRIME, COMEDY)
        + genres(8, DRAMA)
    )
    candidates = [candidate(production_id, f"T{production_id}") for production_id in range(2, 9)]

    result = recommend(ratings((1, 5)), candidates, features)
    scores = [title["score"] for title in result]

    assert len(result) == 5
    assert scores == sorted(scores, reverse=True)
    assert result[0]["title"] == "T2"
