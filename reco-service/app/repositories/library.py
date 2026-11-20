from uuid import UUID
from psycopg.rows import dict_row
from app.db import pool


def get_rated_titles(user_id: UUID) -> list[dict]:
    with pool.connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            cur.execute(
                """
                SELECT production_id, rating
                FROM list_items
                WHERE user_id = %s AND rating IS NOT NULL
                """,
                (user_id,),
            )
            return cur.fetchall()


def get_candidates(user_id: UUID) -> list[dict]:
    with pool.connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            cur.execute(
                """
                SELECT p.id AS production_id, p.tmdb_id, p.media_type,
                       p.title, p.poster_path, p.release_date
                FROM productions p
                WHERE NOT EXISTS (
                    SELECT 1
                    FROM list_items li
                    WHERE li.production_id = p.id AND li.user_id = %s
                )
                """,
                (user_id,),
            )
            return cur.fetchall()


def get_features(production_ids: list[UUID]) -> list[dict]:
    with pool.connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            cur.execute(
                """
                SELECT production_id, 'genre' AS kind, genre_id AS feature_id
                FROM production_genres
                WHERE production_id = ANY(%s)
                UNION ALL
                SELECT production_id, 'keyword' AS kind, keyword_id AS feature_id
                FROM production_keywords
                WHERE production_id = ANY(%s)
                """,
                (production_ids, production_ids),
            )
            return cur.fetchall()
