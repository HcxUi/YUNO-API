"""
Unit tests for YunoUpdater (Safe Update System)
"""
import sys
from pathlib import Path

ROOT = Path(__file__).parent.parent
sys.path.insert(0, str(ROOT / "src"))

from yuno_llm.updater import YunoUpdater
from yuno_llm.config import YunoConfig


def test_updater_config_defaults():
    updater = YunoUpdater()
    assert updater.enabled is True
    assert updater.check_model_updates is False
    assert updater.require_user_approval is True


def test_updater_disabled():
    cfg = YunoConfig()

    class DummyUpdaterConfig:
        enabled = False
        check_on_startup = False
        require_user_approval = True
        auto_apply = False
        backup_before_update = True
        verify_signatures = False
        rollback_on_failure = True
        timeout_seconds = 2
        check_model_updates = False

    cfg.updater = DummyUpdaterConfig()

    updater = YunoUpdater(cfg)
    assert updater.enabled is False

    info = updater.check_for_updates()
    assert info is None


def test_check_internet_mocked():
    updater = YunoUpdater()

    updater.check_internet = lambda: False
    info = updater.check_for_updates()
    assert info is None
