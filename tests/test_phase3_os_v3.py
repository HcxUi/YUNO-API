"""
Unit Tests for Phase 3 — YUNO OS v3.0 Alpha Engineering Implementation
================================================────────────────────────
Tests:
  1. IYunoModule implementation compliance
  2. YunoEventBus Pub/Sub event publishing & subscription
  3. YunoServiceRegistry dependency injection
  4. YunoOSStateMachine 8-state transition lifecycle
  5. YunoExecutiveRuntime 9-stage pipeline processing
"""

import pytest
from typing import Dict, Any, Optional

from yuno_llm import (
    IYunoModule,
    YunoEventBus,
    YunoEvent,
    YunoServiceRegistry,
    YunoOSStateMachine,
    OSState,
    YunoExecutiveRuntime,
    YunoRequestObject,
    YunoResponseObject,
)

class SampleDummyModule(IYunoModule):
    def __init__(self):
        self.is_running = False

    def initialize(self, config: Optional[Dict[str, Any]] = None) -> bool:
        return True

    def start(self) -> bool:
        self.is_running = True
        return True

    def stop(self) -> bool:
        self.is_running = False
        return True

    def health(self) -> Dict[str, Any]:
        return {"status": "ok", "running": self.is_running}

    def execute(self, request: Dict[str, Any]) -> Dict[str, Any]:
        return {"result": f"Executed: {request.get('action')}"}

    def shutdown(self) -> None:
        self.is_running = False

def test_module_interface_standard():
    mod = SampleDummyModule()
    assert mod.initialize() is True
    assert mod.start() is True
    assert mod.health()["status"] == "ok"
    res = mod.execute({"action": "ping"})
    assert res["result"] == "Executed: ping"
    assert mod.stop() is True

def test_event_bus():
    bus = YunoEventBus()
    received_events = []

    def on_task_created(event: YunoEvent):
        received_events.append(event)

    bus.subscribe("TaskCreated", on_task_created)
    evt = bus.publish("TaskCreated", {"task": "test_job"}, sender="TestRunner")

    assert len(received_events) == 1
    assert received_events[0].event_type == "TaskCreated"
    assert received_events[0].data["task"] == "test_job"
    assert received_events[0].sender == "TestRunner"

def test_service_registry():
    registry = YunoServiceRegistry()
    dummy = SampleDummyModule()
    
    registry.register("dummy_module", dummy)
    assert registry.has("dummy_module") is True
    assert registry.get("dummy_module") == dummy
    
    registry.unregister("dummy_module")
    assert registry.has("dummy_module") is False

def test_os_state_machine():
    sm = YunoOSStateMachine(OSState.BOOT)
    assert sm.current_state == OSState.BOOT
    
    assert sm.transition_to(OSState.READY) is True
    assert sm.current_state == OSState.READY
    
    assert sm.transition_to(OSState.PROCESSING) is True
    assert sm.transition_to(OSState.EXECUTING) is True
    assert sm.transition_to(OSState.RESPONDING) is True
    assert sm.transition_to(OSState.IDLE) is True

def test_executive_runtime():
    runtime = YunoExecutiveRuntime()
    assert runtime.state_machine.current_state == OSState.READY
    
    resp = runtime.process_request("What is the state of YUNO OS?", mode="Developer")
    assert isinstance(resp, YunoResponseObject)
    assert resp.verified is True
    assert "YUNO OS Executive Runtime" in resp.answer
    assert resp.latency_sec >= 0.0
