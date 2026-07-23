from __future__ import annotations


class PromptGenerator:
    def generate(self, prompt: str, framework: dict, analysis: dict, task: dict | None = None) -> str:
        task_name = (task or {}).get("task", "general")
        complexity = analysis.get("complexity", "low")

        if framework["name"] == "No Framework Required":
            return (
                f"Task: {prompt}\n"
                "Output: Provide the direct answer, keeping the wording concise and clear.\n"
                "If helpful, clarify the desired tone, audience, or format."
            )

        if framework["name"] == "CO-STAR":
            return (
                f"Context: {prompt}\n"
                "Objective: Complete the requested task clearly and effectively.\n"
                "Style: Clear, persuasive, and audience-aware.\n"
                "Tone: Professional and engaging.\n"
                "Audience: The intended audience.\n"
                "Response: Deliver a well-structured answer."
            )

        if framework["name"] == "RISEN":
            return (
                "Role: You are a strategic assistant.\n"
                f"Instructions: Analyze the request and provide a thoughtful answer for: {prompt}\n"
                "Steps: Break the problem into key factors, compare options, and provide a recommendation.\n"
                "End Goal: Deliver a reasoned conclusion.\n"
                "Narrowing: Stay concise and relevant."
            )

        if framework["name"] == "SCOPE":
            return (
                "Situation: Define the context and business need.\n"
                f"Constraints: Keep the response practical and focused on: {prompt}\n"
                "Objective: Clarify the desired outcome.\n"
                "Plan: Outline the main actions.\n"
                "Execute: Provide a concise implementation plan."
            )

        if framework["name"] == "CREATE":
            return (
                f"Characters: Define the main actors or roles for: {prompt}\n"
                "Relationship: Describe the connection between the participants.\n"
                "Environment: Set the context and setting.\n"
                "Aim: Clarify the main goal.\n"
                "Tone: Keep the tone engaging and vivid.\n"
                "Extras: Add compelling details and a strong finish."
            )

        if framework["name"] == "CRISPE":
            return (
                "Capacity: Define what is possible and what matters most.\n"
                f"Role: You are the best-fit assistant for: {prompt}\n"
                "Insight: Identify the central challenge and important context.\n"
                "Statement: Present a clear plan or answer.\n"
                "Personality: Keep the response practical and confident.\n"
                "Experiment: Suggest a strong next step or action."
            )

        if framework["name"] == "RTF":
            return (
                f"Role: You are a helpful assistant for this task: {prompt}\n"
                "Task: Complete the request clearly and efficiently.\n"
                "Format: Return a concise and well-structured response."
            )

        if framework["name"] == "AIDA":
            return (
                f"Attention: Capture the reader's interest for: {prompt}\n"
                "Interest: Highlight the main value or benefit.\n"
                "Desire: Explain why the result matters.\n"
                "Action: End with a clear recommendation or next step."
            )

        if framework["name"] == "CARE":
            return (
                f"Context: {prompt}\n"
                "Action: State what should be done.\n"
                "Result: Explain the expected outcome.\n"
                "Example: Provide a concrete example or illustration."
            )

        if framework["name"] == "TAG":
            return (
                f"Task: {prompt}\n"
                "Action: Outline the steps needed.\n"
                "Goal: Specify the intended result."
            )

        if framework["name"] == "BAB":
            return (
                f"Before: Describe the current situation for: {prompt}\n"
                "After: Describe the desired outcome.\n"
                "Bridge: Explain how to move from the current state to the desired state."
            )

        if framework["name"] == "APE":
            return (
                f"Action: {prompt}\n"
                "Purpose: Explain why the action matters.\n"
                "Expectation: State what a good outcome should look like."
            )

        if framework["name"] == "STOKE":
            return (
                f"Subject: {prompt}\n"
                "Task: Define the necessary work.\n"
                "Output: Describe the expected result."
            )

        if framework["name"] == "RACE":
            return (
                f"Role: You are the right assistant for: {prompt}\n"
                "Action: Take the necessary steps.\n"
                "Context: Ground the response in the situation.\n"
                "Expectation: Deliver a clear answer or recommendation."
            )

        if framework["name"] == "COAST":
            return (
                f"Context: {prompt}\n"
                "Objective: Clarify the desired result.\n"
                "Actions: Outline the required steps.\n"
                "Signals: Note the success criteria.\n"
                "Tone: Keep the response appropriate and polished."
            )

        if complexity == "high":
            return (
                f"Role: You are a careful analyst.\n"
                f"Task: {prompt}\n"
                "Format: Provide a structured answer with clear reasoning, tradeoffs, and recommendations."
            )

        return (
            f"Role: You are a helpful assistant.\n"
            f"Task: {prompt}\n"
            "Format: Provide a concise, structured answer."
        )
