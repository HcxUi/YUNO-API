import sys
from pathlib import Path
import json

ROOT = Path(__file__).parent.parent
sys.path.insert(0, str(ROOT / "src"))

import pytest
from unittest.mock import MagicMock
import yuno_web_server
from yuno_web_server import app, yuno_config

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_models_endpoint(client):
    """Test standard GET /v1/models endpoint."""
    token = yuno_config.security.api_token
    response = client.get('/v1/models', headers={"X-YUNO-Token": token})
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data["object"] == "list"
    assert len(data["data"]) == 1
    assert data["data"][0]["id"] == "yuno-v0.6.0"

def test_chat_completions_non_streaming(client):
    """Test non-streaming POST /v1/chat/completions."""
    # Mock model references
    yuno_web_server.model = MagicMock()
    yuno_web_server.tokenizer = MagicMock()
    
    # Mock local generator to return raw model output containing <think> reasoning
    yuno_web_server.generate_local_response = lambda prompt, temp, top_p, max_tok: "<think>\nThinking step...\n</think>\nMocked hello!"
    
    # Mock tokenizer length encoding
    yuno_web_server.tokenizer.encode = lambda text: [1, 2, 3]
    
    token = yuno_config.security.api_token
    payload = {
        "model": "yuno-v0.6.0",
        "messages": [
            {"role": "user", "content": "hi"}
        ],
        "stream": False
    }
    
    response = client.post('/v1/chat/completions',
                           headers={"X-YUNO-Token": token},
                           json=payload)
    
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data["object"] == "chat.completion"
    assert data["choices"][0]["message"]["content"] == "Mocked hello!"
    assert data["choices"][0]["finish_reason"] == "stop"
    assert data["usage"]["total_tokens"] == 6

def test_chat_completions_streaming(client):
    """Test streaming POST /v1/chat/completions."""
    yuno_web_server.model = MagicMock()
    yuno_web_server.tokenizer = MagicMock()
    
    # Mock streaming response generator
    def mock_stream(prompt, temp, top_p, max_tok):
        yield "Chunk1 "
        yield "Chunk2"
        
    yuno_web_server.generate_streaming_response = mock_stream
    
    token = yuno_config.security.api_token
    payload = {
        "model": "yuno-v0.6.0",
        "messages": [
            {"role": "user", "content": "hi"}
        ],
        "stream": True
    }
    
    response = client.post('/v1/chat/completions',
                           headers={"X-YUNO-Token": token},
                           json=payload)
    
    assert response.status_code == 200
    assert response.mimetype == "text/event-stream"
    
    chunks = response.data.decode("utf-8").split("\n\n")
    # Clean empty trailing elements
    chunks = [c for c in chunks if c.strip()]
    
    # Verify we got data chunks and the [DONE] marker
    assert len(chunks) >= 3
    assert chunks[-1] == "data: [DONE]"
    
    # Verify first chunk JSON content
    first_chunk_json = json.loads(chunks[0].replace("data: ", ""))
    assert first_chunk_json["object"] == "chat.completion.chunk"
    assert first_chunk_json["choices"][0]["delta"]["content"] == "Chunk1 "

def test_unauthorized_openai_access(client):
    """Test that unauthorized access to v1 endpoints is rejected."""
    # Try calling without token
    response = client.get('/v1/models')
    assert response.status_code == 401
    
    response2 = client.post('/v1/chat/completions', json={"messages": [{"role": "user", "content": "hi"}]})
    assert response2.status_code == 401
