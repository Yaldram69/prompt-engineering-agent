from __future__ import annotations


class FrameworkSelector:
    def select(self, prompt: str, task: dict, mode: str, selected_framework: str | None, analysis: dict | None = None) -> dict:
        prompt_text = prompt.lower()

        if selected_framework:
            return {
                "id": selected_framework.lower().replace(" ", "-"),
                "name": selected_framework,
                "summary": f"Manual framework selected: {selected_framework}.",
                "confidence": 95,
                "reason": "The user explicitly chose this framework.",
            }

        if any(word in prompt_text for word in ["translate", "translation", "german", "french", "spanish", "define", "what is", "good morning"]):
            return {
                "id": "no-framework",
                "name": "No Framework Required",
                "summary": "No formal framework needed for this simple request.",
                "confidence": 88,
                "reason": "The request is already simple and does not need additional scaffolding.",
            }

        candidates = [
            {"id": "co-star", "name": "CO-STAR", "score": 0},
            {"id": "risen", "name": "RISEN", "score": 0},
            {"id": "scope", "name": "SCOPE", "score": 0},
            {"id": "crispe", "name": "CRISPE", "score": 0},
            {"id": "create", "name": "CREATE", "score": 0},
            {"id": "care", "name": "CARE", "score": 0},
            {"id": "rtf", "name": "RTF", "score": 0},
            {"id": "tag", "name": "TAG", "score": 0},
            {"id": "bab", "name": "BAB", "score": 0},
            {"id": "ape", "name": "APE", "score": 0},
            {"id": "stoke", "name": "STOKE", "score": 0},
            {"id": "race", "name": "RACE", "score": 0},
            {"id": "coast", "name": "COAST", "score": 0},
            {"id": "aida", "name": "AIDA", "score": 0},
            {"id": "no-framework", "name": "No Framework Required", "score": 0},
        ]

        task_name = (task or {}).get("task", "general")
        if task_name == "content-creation":
            candidates[0]["score"] += 10
            candidates[12]["score"] += 2
        elif task_name == "comparison":
            candidates[1]["score"] += 10
            candidates[3]["score"] += 3
        elif task_name == "planning":
            candidates[2]["score"] += 10
            candidates[3]["score"] += 2
        elif task_name == "writing":
            candidates[6]["score"] += 8
            candidates[7]["score"] += 2
        elif task_name == "analysis":
            candidates[1]["score"] += 6
            candidates[3]["score"] += 2

        if any(word in prompt_text for word in ["marketing", "campaign", "social media", "content", "linkedin", "promotion", "blog post", "blog", "article"]):
            candidates[0]["score"] += 4
        if any(word in prompt_text for word in ["compare", "recommend", "better", "versus", "pros", "cons", "evaluate", "choose"]):
            candidates[1]["score"] += 4
        if any(word in prompt_text for word in ["plan", "strategy", "business", "roadmap", "project", "launch", "improve sales", "business plan"]):
            candidates[2]["score"] += 4
        if any(word in prompt_text for word in ["email", "message", "letter", "write", "draft"]):
            candidates[6]["score"] += 4
        if any(word in prompt_text for word in ["sales", "copy", "persuade", "headline", "convince"]):
            candidates[13]["score"] += 4
        if any(word in prompt_text for word in ["story", "creative", "poem", "novel", "script"]):
            candidates[4]["score"] += 4
        if any(word in prompt_text for word in ["summarize", "summary", "outline", "brief"]):
            candidates[10]["score"] += 4

        complexity = (analysis or {}).get("complexity", "low")
        if complexity == "medium":
            candidates[5]["score"] += 3
            candidates[11]["score"] += 2
        elif complexity == "high":
            candidates[3]["score"] += 4
            candidates[2]["score"] += 3

        winner = max(candidates, key=lambda item: item["score"])
        confidence = 70 + min(winner["score"] * 3, 24)
        if winner["id"] == "no-framework":
            confidence = 88

        reason_map = {
            "co-star": "The request needs audience-aware, style-driven content generation.",
            "risen": "The request benefits from structured reasoning and a clear recommendation.",
            "scope": "The request requires a more deliberate plan and execution structure.",
            "crispe": "The request is complex and benefits from a richer planning framework.",
            "create": "The request is creative and needs a storytelling-oriented structure.",
            "care": "The request needs practical guidance with a clear result and example.",
            "rtf": "The request is direct and does not need a heavy framework.",
            "tag": "The request is concise and can be handled with a compact framework.",
            "bab": "The request needs a before-after-bridge narrative structure.",
            "ape": "The request is best served by an action-purpose-expectation outline.",
            "stoke": "The request benefits from a simple subject-task-output structure.",
            "race": "The request needs role, action, context, and expectation framing.",
            "coast": "The request needs context, objective, actions, signals, and tone.",
            "aida": "The request is persuasive and benefits from attention-interest-desire-action framing.",
            "no-framework": "The request is already simple and does not need formal scaffolding.",
        }

        return {
            "id": winner["id"],
            "name": winner["name"],
            "summary": f"Selected {winner['name']} based on task and complexity.",
            "confidence": confidence,
            "reason": reason_map[winner["id"]],
        }
