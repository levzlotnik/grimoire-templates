"""
Tests for WebSocket functionality
"""
import pytest
from fastapi.testclient import TestClient
from main import app
import json


@pytest.fixture
def client():
    """Test client"""
    return TestClient(app)


# =============================================================================
# WebSocket Tests
# =============================================================================

def test_websocket_connection(client):
    """Test WebSocket connection establishment"""
    with client.websocket_connect("/ws") as websocket:
        # Send a message
        message = {"type": "test", "data": "hello"}
        websocket.send_text(json.dumps(message))

        # Receive the echoed message
        data = websocket.receive_text()
        received = json.loads(data)

        assert received["type"] == "echo"
        assert received["data"] == message


def test_websocket_invalid_json(client):
    """Test WebSocket with invalid JSON"""
    with client.websocket_connect("/ws") as websocket:
        # Send invalid JSON
        websocket.send_text("not valid json")

        # Should receive error message
        data = websocket.receive_text()
        received = json.loads(data)

        assert received["type"] == "error"
        assert "Invalid JSON" in received["data"]["message"]


def test_websocket_broadcast(client):
    """Test WebSocket broadcast to multiple clients"""
    # Connect two clients
    with client.websocket_connect("/ws") as websocket1:
        with client.websocket_connect("/ws") as websocket2:
            # Send message from first client
            message = {"type": "broadcast_test", "data": "hello everyone"}
            websocket1.send_text(json.dumps(message))

            # Both clients should receive the broadcast
            data1 = websocket1.receive_text()
            data2 = websocket2.receive_text()

            received1 = json.loads(data1)
            received2 = json.loads(data2)

            assert received1["type"] == "echo"
            assert received2["type"] == "echo"
            assert received1["data"] == message
            assert received2["data"] == message


def test_websocket_disconnect(client):
    """Test WebSocket disconnection"""
    with client.websocket_connect("/ws") as websocket:
        # Send a message to verify connection
        websocket.send_text(json.dumps({"test": "connection"}))
        websocket.receive_text()

    # Connection should be closed after exiting context
    # No assertion needed - if context exits cleanly, disconnect worked


def test_websocket_multiple_messages(client):
    """Test sending multiple messages over WebSocket"""
    with client.websocket_connect("/ws") as websocket:
        messages = [
            {"id": 1, "text": "first"},
            {"id": 2, "text": "second"},
            {"id": 3, "text": "third"},
        ]

        for msg in messages:
            websocket.send_text(json.dumps(msg))
            data = websocket.receive_text()
            received = json.loads(data)
            assert received["type"] == "echo"
            assert received["data"] == msg
