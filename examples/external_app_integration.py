"""
YUNO OS LLM — External Application Integration Examples
=========================================================
Developer: @hcxui

This file demonstrates 3 simple ways to connect and use the YUNO OS LLM model
in any external application (Python, Web, Mobile, REST API).
"""

import os
import requests

# ------------------------------------------------------------------------------
# METHOD 1: OpenAI Python SDK / LangChain Compatibility
# (Requires yuno_web_server.py running on http://localhost:8080)
# ------------------------------------------------------------------------------
def example_openai_sdk():
    """Connect using standard 'openai' client library."""
    try:
        from openai import OpenAI
        client = OpenAI(
            base_url="http://localhost:8080/v1",
            api_key="yuno"
        )
        response = client.chat.completions.create(
            model="yuno-v0.6.0",
            messages=[
                {"role": "system", "content": "You are YUNO OS AI Assistant."},
                {"role": "user", "content": "Namaste! Apne bare me batao."}
            ],
            temperature=0.7
        )
        print("🤖 [OpenAI SDK Response]:", response.choices[0].message.content)
    except Exception as e:
        print("❌ Method 1 Error (Ensure yuno_web_server.py is running):", e)


# ------------------------------------------------------------------------------
# METHOD 2: Direct REST API Calls (HTTP / requests / cURL / JS fetch)
# (Requires yuno_web_server.py running on http://localhost:8080)
# ------------------------------------------------------------------------------
def example_rest_api():
    """Connect using standard HTTP REST requests."""
    try:
        url = "http://localhost:8080/api/chat"
        payload = {
            "prompt": "Hinglish me batao YUNO OS kya hai.",
            "mode": "Developer",
            "temperature": 0.7,
            "max_tokens": 256
        }
        res = requests.post(url, json=payload, timeout=30)
        data = res.json()
        print("🌐 [REST API Response]:", data.get("answer"))
    except Exception as e:
        print("❌ Method 2 Error:", e)


# ------------------------------------------------------------------------------
# METHOD 3: Direct PyTorch / HuggingFace Loading (Offline, No server needed)
# ------------------------------------------------------------------------------
def example_direct_pytorch():
    """Load model directly inside Python code without server."""
    try:
        import torch
        from transformers import AutoTokenizer, AutoConfig, AutoModelForCausalLM

        model_dir = "extracted_model"
        if not os.path.exists(model_dir):
            model_dir = "YUNO_OS_Release_Package/extracted_model"

        if not os.path.exists(model_dir):
            print("❌ Extracted model directory not found.")
            return

        print("⏳ Loading model into local Python memory...")
        config = AutoConfig.from_pretrained(model_dir)
        tokenizer = AutoTokenizer.from_pretrained(model_dir, trust_remote_code=True)
        model = AutoModelForCausalLM.from_pretrained(
            model_dir,
            config=config,
            torch_dtype=torch.float32,
            low_cpu_mem_usage=True
        )

        prompt = "<|im_start|>user\nHello YUNO OS!\n<|im_end|>\n<|im_start|>assistant\n"
        inputs = tokenizer(prompt, return_tensors="pt")
        outputs = model.generate(**inputs, max_new_tokens=128, temperature=0.7)
        ans = tokenizer.decode(outputs[0][inputs["input_ids"].shape[1]:], skip_special_tokens=True)
        print("🧠 [Direct PyTorch Response]:", ans)
    except Exception as e:
        print("❌ Method 3 Error:", e)


if __name__ == "__main__":
    print("=" * 60)
    print("YUNO OS LLM — External App Integration Suite")
    print("=" * 60)
    
    print("\n--- Testing Method 2: REST API Call ---")
    example_rest_api()

    print("\n--- Testing Method 1: OpenAI SDK Compatibility ---")
    example_openai_sdk()
