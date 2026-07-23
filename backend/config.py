from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    openai_api_key: str | None = None
    openai_base_url: str = "https://api.openai.com/v1"
    analysis_model: str = "gpt-4o-mini"
    generation_model: str = "gpt-4o"

    class Config:
        env_file = ".env"


settings = Settings()
