from pydantic import BaseModel


class OptimizeRequest(BaseModel):
    prompt: str
    mode: str = "automatic"
    selected_framework: str | None = None


class OptimizeResponse(BaseModel):
    original_prompt: str
    optimized_prompt: str
    framework_used: str
    framework_id: str
    reasoning: str
    steps: list[str]
    confidence: int
    variables_filled: dict[str, str]
    token_count: int
