from pydantic import BaseModel
from datetime import datetime


class FeatureFlagBase(BaseModel):
    key: str
    enabled: bool


class FeatureFlagUpdate(BaseModel):
    enabled: bool


class FeatureFlagResponse(FeatureFlagBase):
    updated_at: datetime

    model_config = {"from_attributes": True}
