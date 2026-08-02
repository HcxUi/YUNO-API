# streamlit_app.py
# Standard entry point redirect for Streamlit Community Cloud deployment.

import sys
from pathlib import Path

# Add project root and src directories to path
ROOT_DIR = Path(__file__).parent.resolve()
sys.path.insert(0, str(ROOT_DIR))
sys.path.insert(0, str(ROOT_DIR / "src"))

# Execute the main Yuno OS Release package app
import YUNO_OS_Release_Package.app
