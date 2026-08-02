import sys
from pathlib import Path
import json

ROOT = Path(__file__).parent.parent
sys.path.insert(0, str(ROOT / "src"))

import pytest
from yuno_web_server import app, yuno_config

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_api_unauthorized_missing_token(client):
    """Test that querying /api/chat without a token returns 401."""
    if not yuno_config.security.enabled:
        pytest.skip("Security is disabled in config.")
        
    response = client.post('/api/chat', json={"prompt": "hello"})
    assert response.status_code == 401
    data = json.loads(response.data)
    assert "Unauthorized" in data["error"]

def test_api_unauthorized_invalid_token(client):
    """Test that querying /api/chat with an invalid token returns 401."""
    if not yuno_config.security.enabled:
        pytest.skip("Security is disabled in config.")
        
    response = client.post('/api/chat', 
                           headers={"X-YUNO-Token": "wrong-token"},
                           json={"prompt": "hello"})
    assert response.status_code == 401
    data = json.loads(response.data)
    assert "Unauthorized" in data["error"]

def test_api_authorized_valid_token(client):
    """Test that querying /api/chat with the correct token bypasses the security check."""
    # We mock generate_local_response so we don't load the heavy 2.38GB model in unit tests
    import yuno_web_server
    yuno_web_server.model = object()  # dummy non-None reference to bypass initialization check
    yuno_web_server.tokenizer = object()  # dummy non-None reference
    
    # Mock model generate call helper
    yuno_web_server.generate_local_response = lambda prompt, temp, top_p, max_tok: "mocked response"
    
    token = yuno_config.security.api_token
    response = client.post('/api/chat',
                           headers={"X-YUNO-Token": token},
                           json={"prompt": "hello"})
    # If the token is accepted, it won't return 401. It might return 200 or another success status.
    assert response.status_code != 401
