import os

os.environ["API_KEY"] = "test-api-key"
os.environ["DIRECT_URL"] = "postgresql://test:test@localhost:5432/test"

import pytest
from fastapi.testclient import TestClient
from app.main import app


@pytest.fixture
def client():
    return TestClient(app)


@pytest.fixture
def auth_headers():
    return {"X-API-Key": os.environ["API_KEY"]}
