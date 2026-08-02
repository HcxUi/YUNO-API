"""
YUNO Internal Event Bus
=========================
Asynchronous Pub/Sub Event Bus for inter-module communication.
Milestone 4 of YUNO OS v3.0 Phase 3 Engineering.
"""

import time
import logging
from typing import Dict, Any, List, Callable
from dataclasses import dataclass, field

logger = logging.getLogger("yuno_llm.event_bus")

@dataclass
class YunoEvent:
    """Represents an event published on the YUNO OS Event Bus."""
    event_type: str
    data: Dict[str, Any] = field(default_factory=dict)
    sender: str = "system"
    timestamp: float = field(default_factory=time.time)

class YunoEventBus:
    """
    Decoupled Pub/Sub Event Bus for YUNO OS modules.
    Events: MemoryUpdated, TaskCreated, ToolFinished, ReasoningCompleted, VisionCompleted, VoiceInputReceived.
    """

    def __init__(self):
        self._subscribers: Dict[str, List[Callable[[YunoEvent], None]]] = {}

    def subscribe(self, event_type: str, callback: Callable[[YunoEvent], None]) -> None:
        """Subscribe a callback to a specific event type."""
        if event_type not in self._subscribers:
            self._subscribers[event_type] = []
        self._subscribers[event_type].append(callback)
        logger.debug(f"[EventBus] Subscribed to '{event_type}'")

    def publish(self, event_type: str, data: Dict[str, Any], sender: str = "system") -> YunoEvent:
        """Publish an event to all subscribers."""
        event = YunoEvent(event_type=event_type, data=data, sender=sender)
        logger.info(f"[EventBus] Event published: '{event_type}' from {sender}")
        if event_type in self._subscribers:
            for cb in self._subscribers[event_type]:
                try:
                    cb(event)
                except Exception as e:
                    logger.error(f"[EventBus] Callback error on '{event_type}': {e}")
        return event

    def clear(self) -> None:
        """Clear all subscribers."""
        self._subscribers.clear()
