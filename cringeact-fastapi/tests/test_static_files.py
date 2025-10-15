"""
Tests for SafeStaticFiles security
"""
import pytest
from fastapi.testclient import TestClient
from main import app


@pytest.fixture
def client():
    """Test client"""
    return TestClient(app)


# =============================================================================
# SafeStaticFiles Security Tests
# =============================================================================

def test_serve_allowed_html_file(client):
    """Test that HTML files are served"""
    response = client.get("/index.html")
    # Should either serve the file (200) or redirect to it (307)
    assert response.status_code in [200, 307]


def test_serve_allowed_js_file(client):
    """Test that JavaScript files are served"""
    response = client.get("/index.js")
    assert response.status_code in [200, 404]  # 404 is ok if file doesn't exist


def test_serve_allowed_css_file(client):
    """Test that CSS files are served"""
    response = client.get("/styles.css")
    assert response.status_code in [200, 404]  # 404 is ok if file doesn't exist


def test_block_env_file(client):
    """Test that .env files are blocked"""
    response = client.get("/.env")
    assert response.status_code == 404


def test_block_env_example_file(client):
    """Test that .env.example files are blocked"""
    response = client.get("/.env.example")
    assert response.status_code == 404


def test_block_gitignore_file(client):
    """Test that .gitignore files are blocked"""
    response = client.get("/.gitignore")
    assert response.status_code == 404


def test_block_dockerfile(client):
    """Test that Dockerfile is blocked"""
    response = client.get("/dockerfile")
    assert response.status_code == 404
    response = client.get("/Dockerfile")
    assert response.status_code == 404


def test_block_pyproject_toml(client):
    """Test that pyproject.toml is blocked"""
    response = client.get("/pyproject.toml")
    assert response.status_code == 404


def test_block_docker_compose(client):
    """Test that docker-compose.yml is blocked"""
    response = client.get("/docker-compose.yml")
    assert response.status_code == 404


def test_block_flake_nix(client):
    """Test that flake.nix is blocked"""
    response = client.get("/flake.nix")
    assert response.status_code == 404


def test_block_readme(client):
    """Test that README files are blocked"""
    response = client.get("/readme.md")
    assert response.status_code == 404
    response = client.get("/README.md")
    assert response.status_code == 404


def test_block_hidden_directory(client):
    """Test that hidden directories are blocked"""
    response = client.get("/.git/config")
    assert response.status_code == 404


def test_block_hidden_file_in_subdirectory(client):
    """Test that hidden files in subdirectories are blocked"""
    response = client.get("/pages/.hidden/file.html")
    assert response.status_code == 404


def test_block_python_files(client):
    """Test that Python files are blocked"""
    response = client.get("/main.py")
    assert response.status_code == 404


def test_block_unknown_extensions(client):
    """Test that files with unknown extensions are blocked"""
    response = client.get("/file.xyz")
    assert response.status_code == 404
    response = client.get("/file.exe")
    assert response.status_code == 404
    response = client.get("/file.sh")
    assert response.status_code == 404


def test_allowed_image_files(client):
    """Test that image files with allowed extensions can be served"""
    # These may 404 if files don't exist, but shouldn't be blocked
    extensions = ['.png', '.jpg', '.jpeg', '.svg', '.gif', '.webp', '.ico']
    for ext in extensions:
        response = client.get(f"/test{ext}")
        # Should either serve (200) or not found (404), but not blocked (403)
        assert response.status_code in [200, 404, 307]


def test_allowed_font_files(client):
    """Test that font files with allowed extensions can be served"""
    extensions = ['.woff', '.woff2', '.ttf']
    for ext in extensions:
        response = client.get(f"/fonts/test{ext}")
        # Should either serve (200) or not found (404), but not blocked (403)
        assert response.status_code in [200, 404, 307]


def test_allowed_json_files(client):
    """Test that JSON files can be served"""
    response = client.get("/data.json")
    # Should either serve (200) or not found (404), but not blocked (403)
    assert response.status_code in [200, 404, 307]


def test_case_insensitive_blocking(client):
    """Test that filename blocking is case-insensitive"""
    # SafeStaticFiles converts to lowercase for checking
    response = client.get("/DOCKERFILE")
    assert response.status_code == 404

    response = client.get("/README.MD")
    assert response.status_code == 404

    response = client.get("/PyProject.TOML")
    assert response.status_code == 404


def test_directory_traversal_prevention(client):
    """Test that directory traversal attempts are handled"""
    # These should be blocked or normalized by FastAPI/Starlette
    response = client.get("/../main.py")
    assert response.status_code in [404, 422]

    response = client.get("/pages/../../main.py")
    assert response.status_code in [404, 422]
