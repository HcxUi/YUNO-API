"""
YUNO Service Registry & Dependency Injection
==============================================
Decoupled service registry for dynamic module injection and testing.
Milestone 5 of YUNO OS v3.0 Phase 3 Engineering.
"""

import logging
from typing import Dict, Any, Optional

logger = logging.getLogger("yuno_llm.service_registry")

class YunoServiceRegistry:
    """
    Service Registry enabling dependency injection for YUNO OS modules.
    """

    def __init__(self):
        self._services: Dict[str, Any] = {}

    def register(self, service_name: str, instance: Any) -> None:
        """Register a service instance under a unique name."""
        self._services[service_name] = instance
        logger.info(f"[ServiceRegistry] Registered service '{service_name}'")

    def get(self, service_name: str) -> Optional[Any]:
        """Retrieve a registered service instance."""
        return self._services.get(service_name)

    def has(self, service_name: str) -> bool:
        """Check if a service is registered."""
        return service_name in self._services

    def unregister(self, service_name: str) -> None:
        """Unregister a service."""
        if service_name in self._services:
            del self._services[service_name]
            logger.info(f"[ServiceRegistry] Unregistered service '{service_name}'")

    def clear(self) -> None:
        """Clear all registered services."""
        self._services.clear()
