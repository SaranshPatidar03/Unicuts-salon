from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Environment-based application configuration."""

    APP_NAME: str = "Unicuts Salon API"
    APP_VERSION: str = "1.0.0"
    APP_DESCRIPTION: str = "Backend API for Unicuts Salon Management System"
    DEBUG: bool = True
    FRONTEND_URL: str = "http://localhost:3000"
    DATABASE_URL: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )

    @property
    def cors_origins(self) -> list[str]:
        """Return explicit allowed CORS origins (never wildcard)."""
        origin = self.FRONTEND_URL.strip().rstrip("/")
        return [origin] if origin and origin != "*" else ["http://localhost:3000"]


@lru_cache
def get_settings() -> Settings:
    """Return a cached Settings instance so env values load once."""
    return Settings()


settings = get_settings()
