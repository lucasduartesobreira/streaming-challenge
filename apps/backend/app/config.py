from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False
    )

    # Database
    database_url: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/event_replay"
    alembic_database_url: str = "postgresql://postgres:postgres@localhost:5432/event_replay"

    # Application
    app_name: str = "Event Replay System"
    debug: bool = True

    # CORS
    cors_origins: list[str] = ["http://localhost:3000"]


settings = Settings()
