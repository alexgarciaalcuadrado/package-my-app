from pydantic_settings import BaseSettings
import os
from dotenv import load_dotenv

load_dotenv()  # Load environment variables from .env file


class Settings(BaseSettings):
    database_url: str = os.getenv("DATABASE_URL")


settings = Settings()
