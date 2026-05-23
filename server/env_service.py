from __future__ import annotations

PLUGIN_VERSION = "0.1.0"


def get_env() -> dict[str, object]:
    return {
        "pluginVersion": PLUGIN_VERSION,
        "frontendMode": "unknown",
        "supportsCommands": True,
        "supportsKeybindings": True,
    }
