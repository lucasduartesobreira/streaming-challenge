from pydantic import BaseModel, Field
from datetime import datetime
from uuid import UUID
from typing import Literal


class EventBase(BaseModel):
    type: Literal["DOMAIN", "FLAG_CHANGED"]
    payload: dict


class EventCreate(EventBase):
    pass


class EventResponse(EventBase):
    id: UUID
    created_at: datetime

    model_config = {"from_attributes": True}


class CreateOrderRequest(BaseModel):
    """Simplified request for creating order events"""
    order_id: int = Field(..., gt=0)
