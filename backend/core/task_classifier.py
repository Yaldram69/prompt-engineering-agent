from __future__ import annotations


class TaskClassifier:
    def classify(self, prompt: str) -> dict:
        prompt_text = prompt.lower()

        if any(word in prompt_text for word in ["marketing", "campaign", "social media", "content", "linkedin", "promotion", "blog post", "blog", "article", "presentation"]):
            task = "content-creation"
        elif any(word in prompt_text for word in ["compare", "recommend", "better", "versus", "pros", "cons", "evaluate", "choose"]):
            task = "comparison"
        elif any(word in prompt_text for word in ["plan", "strategy", "business", "roadmap", "project", "launch", "improve sales", "business plan"]):
            task = "planning"
        elif any(word in prompt_text for word in ["email", "message", "letter", "write", "draft"]):
            task = "writing"
        elif any(word in prompt_text for word in ["translate", "translation", "german", "french", "spanish", "translate"]):
            task = "translation"
        elif any(word in prompt_text for word in ["analyze", "research", "investigate", "review"]):
            task = "analysis"
        else:
            task = "general"

        return {
            "task": task,
            "summary": f"Task classified as {task}.",
        }
