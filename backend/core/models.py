from pydantic import BaseModel


class AnalyzeResult(BaseModel):
    summary: str
    complexity: str
    reasoning: str


class TaskResult(BaseModel):
    task: str
    summary: str


class FrameworkResult(BaseModel):
    id: str
    name: str
    summary: str
