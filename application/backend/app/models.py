from datetime import datetime
from sqlalchemy import ForeignKey, String, DateTime, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db import Base


class Service(Base):
    __tablename__ = "services"
    uuid: Mapped[str] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100), unique=True)
    repo_url: Mapped[str] = mapped_column(String(255))
    environment: Mapped[str] = mapped_column(String(50), default="dev")
    current_version: Mapped[str | None] = mapped_column(String(100))
    deployments: Mapped[list["Deployment"]] = relationship(
        back_populates="service")


class Deployment(Base):
    __tablename__ = "deployments"
    uuid: Mapped[str] = mapped_column(primary_key=True)
    service_uuid: Mapped[str] = mapped_column(
        ForeignKey("services.uuid"), index=True)
    version: Mapped[str] = mapped_column(String(100))
    # pending|in_progress|succeeded|failed|rolled_back
    status: Mapped[str] = mapped_column(String(20), index=True)
    commit_sha: Mapped[str] = mapped_column(String(40))
    triggered_by: Mapped[str] = mapped_column(String(100))
    started_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now())
    finished_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True))
    service: Mapped[Service] = relationship(back_populates="deployments")

    @property
    def service_name(self) -> str:
        return self.service.name
