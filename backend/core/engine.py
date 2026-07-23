from __future__ import annotations

from backend.core.framework_selector import FrameworkSelector
from backend.core.intent_analyzer import IntentAnalyzer
from backend.core.prompt_generator import PromptGenerator
from backend.core.task_classifier import TaskClassifier
from backend.providers.factory import ProviderFactory


class Engine:
    def __init__(self) -> None:
        self.intent_analyzer = IntentAnalyzer()
        self.task_classifier = TaskClassifier()
        self.framework_selector = FrameworkSelector()
        self.prompt_generator = PromptGenerator()
        self.provider = ProviderFactory().create()

    def optimize(self, prompt: str, mode: str = "automatic", selected_framework: str | None = None) -> dict:
        analysis = self.intent_analyzer.analyze(prompt)
        task = self.task_classifier.classify(prompt)
        framework = self.framework_selector.select(prompt, task, mode, selected_framework, analysis)
        optimized_prompt = self.prompt_generator.generate(prompt, framework, analysis, task)

        provider_output = self.provider.generate(optimized_prompt)
        if provider_output and provider_output != optimized_prompt:
            optimized_prompt = provider_output

        variables_filled = {
            "context": prompt,
            "objective": "Complete the requested task clearly and effectively.",
            "tone": analysis.get("complexity", "clear")
        }

        return {
            "original_prompt": prompt,
            "optimized_prompt": optimized_prompt,
            "framework_used": framework["name"],
            "framework_id": framework["id"],
            "reasoning": framework.get("reason", analysis["reasoning"]),
            "steps": [analysis["summary"], task["summary"], framework["summary"]],
            "confidence": framework.get("confidence", 80),
            "variables_filled": variables_filled,
            "token_count": len(optimized_prompt.split()),
        }
