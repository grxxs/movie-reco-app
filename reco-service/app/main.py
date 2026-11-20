from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.db import pool
from app.routers import health, recommendations


@asynccontextmanager
async def lifespan(app: FastAPI):
    pool.open(wait=True, timeout=10)
    yield
    pool.close()


app = FastAPI(lifespan=lifespan)
app.include_router(health.router)
app.include_router(recommendations.router)
