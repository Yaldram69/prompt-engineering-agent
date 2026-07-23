from __future__ import annotations

from backend.providers.base import BaseProvider
from backend.providers.litellm_provider import LiteLLMProvider


class ProviderFactory:
    def create(self, provider_name: str = "litellm") -> BaseProvider:
        if provider_name == "litellm":
            return LiteLLMProvider()
        raise ValueError(f"Unsupported provider: {provider_name}")
