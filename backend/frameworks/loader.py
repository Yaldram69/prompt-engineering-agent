from __future__ import annotations

import json
from pathlib import Path


class FrameworkLoader:
    def __init__(self, library_dir: str | None = None) -> None:
        self.library_dir = Path(library_dir or Path(__file__).resolve().parent / "library")

    def load(self) -> list[dict]:
        frameworks = []
        for path in sorted(self.library_dir.glob("*.json")):
            with path.open("r", encoding="utf-8") as handle:
                frameworks.append(json.load(handle))
        return frameworks
