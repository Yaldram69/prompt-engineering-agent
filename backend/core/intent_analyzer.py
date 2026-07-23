from __future__ import annotations


class IntentAnalyzer:
    def analyze(self, prompt: str) -> dict:
        prompt_text = prompt.strip().lower()
        word_count = len(prompt_text.split())

        complexity = "low"
        if word_count > 24 or any(word in prompt_text for word in ["compare", "recommend", "strategy", "analyze", "business plan", "enterprise", "platform", "roadmap", "research"]):
            complexity = "high"
        elif word_count > 10 or any(word in prompt_text for word in ["marketing", "campaign", "email", "presentation", "plan", "proposal"]):
            complexity = "medium"

        if any(word in prompt_text for word in ["compare", "analyze", "recommend", "strategy", "plan", "research", "problem", "decision"]):
            reasoning = "The request appears to require structured reasoning, context, and a clearer expected output."
        elif any(word in prompt_text for word in ["translate", "german", "french", "spanish", "define", "what is"]):
            reasoning = "The request is simple and does not need a formal framework."
        else:
            reasoning = "The request is straightforward and can be handled with a lightweight structure."

        task_categories = []
        if "marketing" in prompt_text or "campaign" in prompt_text or "content" in prompt_text or "blog" in prompt_text:
            task_categories.append("content")
        if "email" in prompt_text or "message" in prompt_text or "letter" in prompt_text:
            task_categories.append("writing")
        if "compare" in prompt_text or "recommend" in prompt_text or "analysis" in prompt_text:
            task_categories.append("analysis")
        if not task_categories:
            task_categories.append("general")

        return {
            "summary": "Intent analyzed.",
            "complexity": complexity,
            "reasoning": reasoning,
            "task_categories": task_categories,
        }
