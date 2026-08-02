# YUNO-OS-0.5B

> **Personal AI Operating System — Private, Local, Offline-First, Natural Hinglish Native**

[![Model Card](https://img.shields.io/badge/Model%20Card-YUNO--OS--0.5B-brightgreen.svg)](MODEL_CARD.md)
[![Release Notes](https://img.shields.io/badge/Release%20Notes-v0.5.0-orange.svg)](RELEASE_NOTES.md)
[![Version](https://img.shields.io/badge/version-0.5.0-blue.svg)](https://github.com/HcxUi/YUNO-OS-0.5B)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/)
[![Developer](https://img.shields.io/badge/developer-@hcxui-purple.svg)](https://github.com/HcxUi)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Streamlit%20Web%20UI-ff4b4b.svg)](#-live-web-playground--interactive-demo)

---

## 🌟 Overview & Mission

**YUNO-OS-0.5B** is not "just another chatbot" — it is a **Cognitive AI Platform** designed for desktop automation, multi-modal reasoning (Vision & Voice), high-performance computing, and natural conversation in **English**, **Hindi**, and **Hinglish**.

Rather than relying on stateless, single-pass LLM text generation, YUNO OS integrates an **8-Engine Modular Cognitive Architecture** (*Reasoning, Planning, Experience, Memory, Learning, Tool, Knowledge, and Conversation Engines*) with persistent goal tracking, failure learning, self-evaluation loops, and dynamic persona context switching.

Developed from the ground up by **[@hcxui](https://github.com/HcxUi)**, YUNO OS operates completely locally on personal workstation hardware while ensuring complete user privacy and total action safety through a 3-tier Human-In-The-Loop (HITL) permission architecture.

---

## 👑 Creator & Developer Attribution

> **"I was created and developed by @hcxui."**  
> **"मुझे @hcxui द्वारा बनाया और विकसित किया गया है। 😊"**

- **Developer & Architect:** [@hcxui](https://github.com/HcxUi)
- **Model Architecture:** `YunoForCausalLM` (`YUNO-OS-0.5B`)
- **Package Container Format:** `YUNO_LLM_PROPRIETARY_V1`

---

## 🌐 Live Web Playground & Interactive Demo

Test `YUNO-OS-0.5B` interactively directly through the built-in Streamlit Glassmorphism Web Interface or CLI Assistant:

### 1. Launch Streamlit Web Application (Direct Local Web UI)
```bash
python -m streamlit run YUNO_OS_Release_Package/app.py
```
> 📍 **Local Playground URL:** [http://localhost:8502](http://localhost:8502)

### 2. Launch Interactive CLI AI Assistant
```bash
python YUNO_OS_Release_Package/cli.py
```

### 3. Quick Test & Reasoning Workflow Script
```bash
python scripts/demo_os_cli.py
```

---

## 🛡️ Key Features & Anti-Tamper Security

1. **🔒 Privacy-First & Offline-First**
   - Operates 100% locally on your workstation.
   - Conversation history, facts, and episodic embeddings never leave your device.
2. **🛡️ 1-Piece Compiled Anti-Tamper Container (`.yuno`)**
   - Cryptographic **SHA-256 weight hash signature** embedded in binary metadata to prevent unauthorized modification.
   - **XOR 0x77 Anti-Decompile Cipher:** Model byte-stream protected against reverse engineering, editing, or unauthorized re-mastering.
3. **🤝 Human-In-The-Loop (HITL) Tool Safety**
   - State-modifying actions (`write_file`, `init_project`, `run_script`) **ALWAYS** require typed explicit user approval.
   - Read-only actions (`read_file`, `list_dir`, `search_files`) execute automatically.
4. **🗣️ Natural Hinglish Native**
   - Seamlessly handles mixed Hindi-English grammar, technical terminology, and natural daily phrasing.
5. **🧠 SQLite FTS5 Episodic Memory**
   - Zero-dependency, zero-cloud full-text searchable memory store for past discussions, project notes, and preferences.
6. **👁️ Vision & 🎙️ Voice Modules**
   - Native OCR, image analysis, desktop screenshot inspection, PDF text extraction, Text-To-Speech (TTS), and Speech-To-Text (STT).

---

## 📦 YUNO OS Release Package (`YUNO_OS_Release_Package`)

The repository includes a ready-to-run release package with both Web UI and CLI interfaces:

```text
YUNO_OS_Release_Package/
├── yuno-os-v0.5.0.yuno          # Official Anti-Tamper LLM Binary Container (2.38 GB)
├── README.md                    # Official Launch Release Documentation
├── yuno_os_launch_poster.png    # Cyberpunk Promotional Release Banner
├── app.py                       # Streamlit Glassmorphism Web Interface
├── cli.py                       # Interactive CLI Terminal Application
├── run_web_ui.bat               # One-click Launcher for Streamlit Web UI
├── run_cli.bat                  # One-click Launcher for Interactive CLI
├── extract_and_run.py           # Integrity unpacker & decryptor script
└── pack_yuno_bin.py             # Proprietary secure pack & signature utility
```

---

## 🏗️ System & Cognitive Architecture

Detailed in [docs/architecture/YUNO_OS_Architecture.md](docs/architecture/YUNO_OS_Architecture.md), YUNO-OS-0.5B transitions traditional stateless LLMs into a **Cognitive AI Platform** powered by 8 modular internal engines:

```
  Reasoning Engine ──> Planning Engine ──> Experience Engine ──> Memory Engine
          │                                                          │
          ▼                                                          ▼
  Conversation Engine <── Knowledge Engine <── Tool Engine <── Learning Engine
```

### 🧠 8 Modular Cognitive Engines

| Engine | Core Responsibility |
|---|---|
| 🧠 **Reasoning Engine** | Implements pre-response self-evaluation: `Think → Verify → Find Weakness → Improve → Answer`. |
| 🎯 **Planning Engine** | Hierarchical decomposition: `Mission → Sub Goals → Dependencies → Execution → Verification`. |
| 🧪 **Experience Engine** | Extracts post-task experience summaries for future reuse. |
| 💾 **Memory Engine** | Multi-tier context storage (Short-Term, SQLite FTS5 Episodic, and Long-Term profiles). |
| 🔁 **Learning Engine** | Indexes failure signatures to guarantee identical errors are never repeated. |
| 🛠️ **Tool Engine** | Maintains dynamic Skill Graph mapping capabilities, limits, and tool requirements. |
| 📚 **Knowledge Engine** | Local document indexing, codebase structural mapping, and RAG retrieval. |
| 🗣️ **Conversation Engine** | Adaptive persona switching (*User, Developer, Teacher, Doctor, Research, Business*) & Hinglish fluency. |

### 🌌 Enterprise Module Architecture (220 Modules across 12 Layers)

Detailed in [docs/architecture/YUNO_OS_Complete_Master_Project_Summary.md](docs/architecture/YUNO_OS_Complete_Master_Project_Summary.md) and [docs/architecture/YUNO_v2.0_Master_220_Modules_Architecture_Spec.md](docs/architecture/YUNO_v2.0_Master_220_Modules_Architecture_Spec.md), YUNO OS expands into a **220-Module Enterprise Cognitive AI Stack** organized across 12 Infrastructure Layers + 10 Phase 2 Expansion Suites:

$$\text{220 Modules} = \text{Core System (20)} + \text{Cognitive Core (25)} + \text{Memory (25)} + \text{Knowledge (20)} + \text{Language (20)} + \text{Vision (15)} + \text{Voice (15)} + \text{Tools (20)} + \text{Learning (15)} + \text{Security (15)} + \text{Deployment (15)} + \text{Dev Platform (15)}$$

#### 🚀 The 8-Phase Engineering Execution Plan
$$\text{Phase A (Master Arch)} \rightarrow \text{Phase B (Structure)} \rightarrow \text{Phase C (APIs)} \rightarrow \text{Phase D (PyTorch)} \rightarrow \text{Phase E (Training)} \rightarrow \text{Phase F (Benchmarks)} \rightarrow \text{Phase G (Quantization)} \rightarrow \text{Phase H (Release)}$$

---

## 🛠️ Complete Tool & Permission Matrix (15 Tools)

| Tool Name | Category | Permission Level | Description |
|---|---|---|---|
| `read_file` | File I/O | `AUTO` | Read contents of local text/code file. |
| `list_dir` | File I/O | `AUTO` | List files and directories. |
| `search_files` | File I/O | `AUTO` | Full-text search across workspace files. |
| `summarize_file` | File I/O | `AUTO` | Summarize large text files. |
| `analyze_image` | Vision | `AUTO` | Extract dimensions, format, & Pytesseract OCR text. |
| `analyze_screenshot` | Vision | `AUTO` | Capture screen & analyze visible text. |
| `extract_document_ocr` | Vision | `AUTO` | Extract text & OCR from PDF files. |
| `speak_text` | Voice | `AUTO` | Offline Text-To-Speech synthesis (`pyttsx3`). |
| `listen_speech` | Voice | `AUTO` | Microphone & audio file transcription. |
| `schedule_reminder` | Automation | `AUTO` | Log task reminders (`reminders.json`). |
| `organize_files` | Automation | `CONFIRM` | Sort loose directory files into subfolders (y/n prompt). |
| `write_file` | File I/O | `EXPLICIT` | Write or overwrite file (requires typed "yes"). |
| `create_note` | File I/O | `EXPLICIT` | Create Markdown notes. |
| `run_script` | Execution | `EXPLICIT` | Execute sandboxed Python script. |
| `init_project` | Automation | `EXPLICIT` | Scaffold project boilerplate (Python, Web, C++). |

---

## 💻 Quickstart & System Commands

### 1. Installation

```bash
git clone https://github.com/HcxUi/YUNO-OS-0.5B.git
cd YUNO-OS-0.5B
pip install -r requirements.txt
```

### 2. Verification & Live Execution

```bash
# Run End-To-End System Diagnostics Test Suite (10/10 Checks)
python tests/test_e2e_full_os.py

# Launch Main System CLI Session
python src/yuno_llm/generation.py

# Run Live Workflows Demo Script
python scripts/demo_os_cli.py
```

---

## 🎓 Training & Fine-Tuning Pipeline

YUNO-OS includes a complete LoRA SFT fine-tuning and evaluation workflow:

```bash
# 1. Generate clean Hinglish dataset (500 train, 50 eval)
python scripts/generate_dataset.py

# 2. Run LoRA SFT Fine-Tuning
python training/train_sft.py --config config/training_config.yaml --train datasets/train.jsonl --eval datasets/eval.jsonl

# 3. Run Benchmark Evaluations
python evaluation/run_evals.py --model HcxUi/YUNO-OS-0.5B --n-samples 10 --benchmarks latency yuno_hinglish
```

---

## 📄 License

Distributed under the **MIT License**. Created & Developed by **[@hcxui](https://github.com/HcxUi)**.
