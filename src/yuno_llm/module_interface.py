"""
YUNO Module Interface Standard
================================
Defines the standard lifecycle interface for all 220 YUNO OS modules.
Milestone 3 of YUNO OS v3.0 Phase 3 Engineering.
"""

from abc import ABC, abstractmethod
from typing import Dict, Any, Optional

class IYunoModule(ABC):
    """
    Standard lifecycle contract for interchangeable YUNO OS modules.
    """

    @abstractmethod
    def initialize(self, config: Optional[Dict[str, Any]] = None) -> bool:
        """Initialize module resources and config."""
        pass

    @abstractmethod
    def start(self) -> bool:
        """Start module operations."""
        pass

    @abstractmethod
    def stop(self) -> bool:
        """Stop module operations."""
        pass

    @abstractmethod
    def health(self) -> Dict[str, Any]:
        """Return module health metrics and status."""
        pass

    @abstractmethod
    def execute(self, request: Dict[str, Any]) -> Dict[str, Any]:
        """Execute a module request."""
        pass

    @abstractmethod
    def shutdown(self) -> None:
        """Gracefully release all resources."""
        pass
