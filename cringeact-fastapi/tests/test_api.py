"""
Tests for Cringeact-FastAPI API endpoints
"""
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from main import app, Base, get_db
import tempfile
import os


# Create test database
@pytest.fixture(scope="function")
def test_db():
    """Create a fresh test database for each test"""
    db_file = tempfile.NamedTemporaryFile(delete=False, suffix=".db")
    db_path = db_file.name
    db_file.close()

    SQLALCHEMY_DATABASE_URL = f"sqlite:///{db_path}"
    engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

    Base.metadata.create_all(bind=engine)

    def override_get_db():
        try:
            db = TestingSessionLocal()
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db

    yield TestingSessionLocal

    # Cleanup
    app.dependency_overrides.clear()
    os.unlink(db_path)


@pytest.fixture
def client(test_db):
    """Test client with fresh database"""
    return TestClient(app)


# =============================================================================
# Health Check Tests
# =============================================================================

def test_health_check(client):
    """Test health check endpoint"""
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "timestamp" in data


# =============================================================================
# Authentication Tests
# =============================================================================

def test_register_user(client):
    """Test user registration"""
    response = client.post(
        "/api/register",
        json={
            "username": "testuser",
            "email": "test@example.com",
            "password": "testpass123"
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert data["username"] == "testuser"
    assert data["email"] == "test@example.com"
    assert "id" in data


def test_register_duplicate_username(client):
    """Test registering duplicate username fails"""
    user_data = {
        "username": "testuser",
        "email": "test@example.com",
        "password": "testpass123"
    }
    client.post("/api/register", json=user_data)

    # Try to register again with same username
    response = client.post(
        "/api/register",
        json={
            "username": "testuser",
            "email": "different@example.com",
            "password": "testpass123"
        }
    )
    assert response.status_code == 400
    assert "already registered" in response.json()["detail"].lower()


def test_register_duplicate_email(client):
    """Test registering duplicate email fails"""
    user_data = {
        "username": "testuser",
        "email": "test@example.com",
        "password": "testpass123"
    }
    client.post("/api/register", json=user_data)

    # Try to register again with same email
    response = client.post(
        "/api/register",
        json={
            "username": "different",
            "email": "test@example.com",
            "password": "testpass123"
        }
    )
    assert response.status_code == 400
    assert "already registered" in response.json()["detail"].lower()


def test_login_success(client):
    """Test successful login"""
    # Register user
    client.post(
        "/api/register",
        json={
            "username": "testuser",
            "email": "test@example.com",
            "password": "testpass123"
        }
    )

    # Login
    response = client.post(
        "/api/login",
        params={"username": "testuser", "password": "testpass123"}
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_login_wrong_password(client):
    """Test login with wrong password fails"""
    # Register user
    client.post(
        "/api/register",
        json={
            "username": "testuser",
            "email": "test@example.com",
            "password": "testpass123"
        }
    )

    # Try to login with wrong password
    response = client.post(
        "/api/login",
        params={"username": "testuser", "password": "wrongpassword"}
    )
    assert response.status_code == 401


def test_get_current_user(client):
    """Test getting current user info"""
    # Register and login
    client.post(
        "/api/register",
        json={
            "username": "testuser",
            "email": "test@example.com",
            "password": "testpass123"
        }
    )

    login_response = client.post(
        "/api/login",
        params={"username": "testuser", "password": "testpass123"}
    )
    token = login_response.json()["access_token"]

    # Get current user
    response = client.get(
        "/api/me",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["username"] == "testuser"
    assert data["email"] == "test@example.com"


# =============================================================================
# Task CRUD Tests
# =============================================================================

@pytest.fixture
def authenticated_client(client):
    """Client with authenticated user"""
    # Register and login
    client.post(
        "/api/register",
        json={
            "username": "testuser",
            "email": "test@example.com",
            "password": "testpass123"
        }
    )

    login_response = client.post(
        "/api/login",
        params={"username": "testuser", "password": "testpass123"}
    )
    token = login_response.json()["access_token"]
    client.headers = {"Authorization": f"Bearer {token}"}
    return client


def test_create_task(authenticated_client):
    """Test creating a task"""
    response = authenticated_client.post(
        "/api/tasks",
        json={
            "title": "Test task",
            "description": "Test description"
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Test task"
    assert data["description"] == "Test description"
    assert data["completed"] is False
    assert "id" in data


def test_get_tasks(authenticated_client):
    """Test getting all tasks"""
    # Create some tasks
    authenticated_client.post(
        "/api/tasks",
        json={"title": "Task 1", "description": "Description 1"}
    )
    authenticated_client.post(
        "/api/tasks",
        json={"title": "Task 2", "description": "Description 2"}
    )

    # Get tasks
    response = authenticated_client.get("/api/tasks")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 2
    assert data[0]["title"] == "Task 1"
    assert data[1]["title"] == "Task 2"


def test_get_single_task(authenticated_client):
    """Test getting a single task"""
    # Create task
    create_response = authenticated_client.post(
        "/api/tasks",
        json={"title": "Test task", "description": "Test description"}
    )
    task_id = create_response.json()["id"]

    # Get task
    response = authenticated_client.get(f"/api/tasks/{task_id}")
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == task_id
    assert data["title"] == "Test task"


def test_get_nonexistent_task(authenticated_client):
    """Test getting a task that doesn't exist"""
    response = authenticated_client.get("/api/tasks/999999")
    assert response.status_code == 404


def test_update_task(authenticated_client):
    """Test updating a task"""
    # Create task
    create_response = authenticated_client.post(
        "/api/tasks",
        json={"title": "Original title", "description": "Original description"}
    )
    task_id = create_response.json()["id"]

    # Update task
    response = authenticated_client.put(
        f"/api/tasks/{task_id}",
        json={
            "title": "Updated title",
            "completed": True
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Updated title"
    assert data["completed"] is True
    assert data["description"] == "Original description"  # Unchanged


def test_delete_task(authenticated_client):
    """Test deleting a task"""
    # Create task
    create_response = authenticated_client.post(
        "/api/tasks",
        json={"title": "Task to delete"}
    )
    task_id = create_response.json()["id"]

    # Delete task
    response = authenticated_client.delete(f"/api/tasks/{task_id}")
    assert response.status_code == 200

    # Verify task is deleted
    get_response = authenticated_client.get(f"/api/tasks/{task_id}")
    assert get_response.status_code == 404


def test_tasks_require_authentication(client):
    """Test that task endpoints require authentication"""
    # Try to get tasks without auth
    response = client.get("/api/tasks")
    assert response.status_code == 403

    # Try to create task without auth
    response = client.post(
        "/api/tasks",
        json={"title": "Test task"}
    )
    assert response.status_code == 403


# =============================================================================
# Dashboard Data Tests
# =============================================================================

def test_get_dashboard_stats(client):
    """Test getting dashboard statistics"""
    response = client.get("/api/dashboard/stats")
    assert response.status_code == 200
    data = response.json()
    assert "total_users" in data
    assert "total_revenue" in data
    assert "total_orders" in data
    assert "growth_rate" in data


def test_get_monthly_data(client):
    """Test getting monthly data"""
    response = client.get("/api/dashboard/monthly-data")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert "name" in data[0]
    assert "revenue" in data[0]


def test_get_device_distribution(client):
    """Test getting device distribution"""
    response = client.get("/api/dashboard/device-distribution")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert "name" in data[0]
    assert "value" in data[0]


def test_get_hourly_activity(client):
    """Test getting hourly activity"""
    response = client.get("/api/dashboard/hourly-activity")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert "time" in data[0]
    assert "value" in data[0]


def test_get_transactions(client):
    """Test getting recent transactions"""
    response = client.get("/api/dashboard/transactions")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert "id" in data[0]
    assert "user" in data[0]
    assert "amount" in data[0]


# =============================================================================
# Landing Page Tests
# =============================================================================

def test_get_hero_data(client):
    """Test getting landing page hero data"""
    response = client.get("/api/landing/hero")
    assert response.status_code == 200
    data = response.json()
    assert "title" in data
    assert "description" in data
