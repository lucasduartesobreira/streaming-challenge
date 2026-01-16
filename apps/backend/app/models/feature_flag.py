from sqlalchemy import Column, Text, Boolean, DateTime
from datetime import datetime, timezone
from app.database import Base


class FeatureFlag(Base):
    __tablename__ = "feature_flags"

    key = Column(Text, primary_key=True)
    enabled = Column(Boolean, nullable=False, default=False)
    updated_at = Column(
        DateTime(timezone=True),
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc)
    )

    def __repr__(self):
        return f"<FeatureFlag(key={self.key}, enabled={self.enabled})>"
