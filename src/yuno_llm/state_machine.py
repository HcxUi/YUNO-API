"""
YUNO OS Execution State Machine
=================================
Governs the 8-state lifecycle of YUNO AI Operating System.
Milestone 6 of YUNO OS v3.0 Phase 3 Engineering.
"""

import logging
from enum import Enum
from typing import Optional, List, Callable

logger = logging.getLogger("yuno_llm.state_machine")

class OSState(str, Enum):
    BOOT        = "Boot"
    READY       = "Ready"
    LISTENING   = "Listening"
    PROCESSING  = "Processing"
    EXECUTING   = "Executing"
    RESPONDING  = "Responding"
    IDLE        = "Idle"
    SHUTDOWN    = "Shutdown"

class YunoOSStateMachine:
    """
    Manages state transitions for YUNO OS.
    Lifecycle: Boot -> Ready -> Listening -> Processing -> Executing -> Responding -> Idle -> Shutdown
    """

    VALID_TRANSITIONS = {
        OSState.BOOT:       [OSState.READY, OSState.SHUTDOWN],
        OSState.READY:      [OSState.LISTENING, OSState.PROCESSING, OSState.IDLE, OSState.SHUTDOWN],
        OSState.LISTENING:  [OSState.PROCESSING, OSState.IDLE, OSState.SHUTDOWN],
        OSState.PROCESSING: [OSState.EXECUTING, OSState.RESPONDING, OSState.READY, OSState.SHUTDOWN],
        OSState.EXECUTING:  [OSState.RESPONDING, OSState.PROCESSING, OSState.SHUTDOWN],
        OSState.RESPONDING: [OSState.IDLE, OSState.READY, OSState.SHUTDOWN],
        OSState.IDLE:       [OSState.LISTENING, OSState.PROCESSING, OSState.SHUTDOWN],
        OSState.SHUTDOWN:   [OSState.BOOT]
    }

    def __init__(self, initial_state: OSState = OSState.BOOT):
        self._current_state = initial_state
        self._listeners: List[Callable[[OSState, OSState], None]] = []

    @property
    def current_state(self) -> OSState:
        return self._current_state

    def add_state_listener(self, callback: Callable[[OSState, OSState], None]) -> None:
        """Add callback invoked on state transition (old_state, new_state)."""
        self._listeners.append(callback)

    def transition_to(self, new_state: OSState) -> bool:
        """Transition OS to a new valid state."""
        allowed = self.VALID_TRANSITIONS.get(self._current_state, [])
        if new_state in allowed:
            old_state = self._current_state
            self._current_state = new_state
            logger.info(f"[OSStateMachine] State transition: {old_state.value} ──> {new_state.value}")
            for listener in self._listeners:
                try:
                    listener(old_state, new_state)
                except Exception as e:
                    logger.error(f"[OSStateMachine] Listener error: {e}")
            return True
        else:
            logger.warning(f"[OSStateMachine] Invalid state transition requested: {self._current_state.value} ──> {new_state.value}")
            return False
