from psycopg_pool import ConnectionPool
from app.config import settings

pool = ConnectionPool(settings.direct_url, min_size=1, max_size=3, open=False)
