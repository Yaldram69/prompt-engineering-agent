from __future__ import annotations

from backend.frameworks.loader import FrameworkLoader


class FrameworkRegistry:
    def __init__(self) -> None:
        self.loader = FrameworkLoader()
        self.frameworks = self.loader.load()

    def get_all(self) -> list[dict]:
        return self.frameworks
