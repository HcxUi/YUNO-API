#!/usr/bin/env python3
"""
YUNO-OS-0.5B — Master Unified Single-LLM Entrypoint
===================================================
Developer: @hcxui
License: MIT

Single entrypoint to run, test, compile, or manage YUNO OS.

Usage:
  python yuno_runner.py --cli         Launch interactive CLI terminal session
  python yuno_runner.py --web         Launch Streamlit Glassmorphism Web UI
  python yuno_runner.py --demo        Run OS cognitive demonstration & test suite
  python yuno_runner.py --compile     Compile model into single unified binary (.bin)
  python yuno_runner.py --pack        Pack model into anti-tamper container (.yuno)
  python yuno_runner.py --info        Display Master System & Architecture Specs
"""

import sys
import os
os.environ["TQDM_DISABLE"] = "1"
import io
import subprocess
import argparse
from pathlib import Path

# Fix Windows console UTF-8 encoding
if sys.platform == "win32":
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding="utf-8", errors="replace")

ROOT = Path(__file__).parent.resolve()


def print_banner():
    print("=" * 68)
    print("      YUNO-OS-v6 (v0.6.0) — Personal AI Operating System")
    print("      Developer: @hcxui | Architecture: YunoForCausalLM (596M)")
    print("=" * 68)


def run_cli():
    print_banner()
    print("🚀 Launching YUNO OS Interactive CLI Terminal Session...\n")
    cli_path = ROOT / "YUNO_OS_Release_Package" / "cli.py"
    subprocess.run([sys.executable, str(cli_path)])


def run_web():
    print_banner()
    print("🌐 Launching YUNO OS Streamlit Web UI (http://localhost:8501)...\n")
    app_path = ROOT / "YUNO_OS_Release_Package" / "app.py"
    subprocess.run([
        sys.executable, "-m", "streamlit", "run", str(app_path),
        "--server.port", "8501",
        "--server.address", "127.0.0.1",
        "--server.fileWatcherType", "none",
        "--server.enableCORS", "false",
        "--server.enableXsrfProtection", "false"
    ])


def run_demo():
    print_banner()
    print("🧪 Running YUNO OS Live Demonstration & Test Suite...\n")
    demo_path = ROOT / "scripts" / "demo_os_cli.py"
    subprocess.run([sys.executable, str(demo_path)])


def run_compile():
    print_banner()
    print("📦 Compiling YUNO OS v6 into Single Unified LLM Binary (.bin)...\n")
    compile_path = ROOT / "scripts" / "convert_single_file_model.py"
    subprocess.run([sys.executable, str(compile_path)])


def run_pack():
    print_banner()
    print("🛡️ Packing YUNO OS v6 into Anti-Tamper Container (.yuno)...\n")
    pack_path = ROOT / "YUNO_OS_Release_Package" / "pack_yuno_bin.py"
    subprocess.run([sys.executable, str(pack_path)])


def print_info():
    print_banner()
    info_text = """
📌 YUNO-OS-v6 MASTER SPECIFICATIONS:
--------------------------------------------------------------------
• Developer & Architect : @hcxui
• Model Base           : Qwen3-0.6B (YunoForCausalLM)
• Release Version      : Yuno v6 (v0.6.0)
• Parameter Count      : ~596 Million Parameters
• Context Window       : 40,960 tokens
• Languages Supported  : English, Hindi, Hinglish (Natural Native)
• Single Binary File   : models/yuno-v0.6.0-single.bin (2.38 GB)
• Encrypted Container  : YUNO_OS_Release_Package/yuno-os-v0.6.0.yuno (2.38 GB)
• Security Tiering     : Executive Constitution (5-Stage Constitutional Pipeline)
• Cognitive Architecture: 120 Architectural Upgrades (DNA, UPL, IMP, Trust Engine,
                         Simulation Workspace, Innovation Framework)

📌 AVAILABLE COMMANDS:
--------------------------------------------------------------------
  python yuno_runner.py --cli       Interactive CLI chat session
  python yuno_runner.py --web       Streamlit Web Application
  python yuno_runner.py --demo      End-to-End OS cognitive test
  python yuno_runner.py --compile   Build single .bin LLM binary (Yuno v6)
  python yuno_runner.py --pack      Build single encrypted .yuno file (Yuno v6)
--------------------------------------------------------------------
"""
    print(info_text)


def main():
    parser = argparse.ArgumentParser(
        description="YUNO-OS-0.5B Master Entrypoint Runner",
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    parser.add_argument("--cli", action="store_true", help="Launch interactive CLI assistant")
    parser.add_argument("--web", action="store_true", help="Launch Streamlit Web UI")
    parser.add_argument("--demo", action="store_true", help="Run OS demonstration script")
    parser.add_argument("--compile", action="store_true", help="Compile single .bin model file")
    parser.add_argument("--pack", action="store_true", help="Pack .yuno container file")
    parser.add_argument("--info", action="store_true", help="Show system architecture specs")

    args = parser.parse_args()

    if args.cli:
        run_cli()
    elif args.web:
        run_web()
    elif args.demo:
        run_demo()
    elif args.compile:
        run_compile()
    elif args.pack:
        run_pack()
    elif args.info:
        print_info()
    else:
        # Default behavior if no flag passed
        print_info()


if __name__ == "__main__":
    main()
