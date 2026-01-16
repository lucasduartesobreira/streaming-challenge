from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.database import get_db
from app.models.feature_flag import FeatureFlag
from app.schemas.feature_flag import FeatureFlagResponse, FeatureFlagUpdate
from app.services.event_service import EventService
from typing import List

router = APIRouter(prefix="/flags", tags=["flags"])


@router.get("/", response_model=List[FeatureFlagResponse])
async def list_flags(db: AsyncSession = Depends(get_db)):
    """
    List all feature flags

    TODO: Implement endpoint logic:
    - Query all feature flags from database
    - Return list of flags
    """
    raise HTTPException(status_code=501, detail="Not implemented")


@router.put("/{key}", response_model=FeatureFlagResponse)
async def update_flag(
    key: str,
    update: FeatureFlagUpdate,
    db: AsyncSession = Depends(get_db)
):
    """
    Update feature flag and create FLAG_CHANGED event

    TODO: Implement endpoint logic:
    - Find flag by key (404 if not found)
    - Update enabled state
    - Call EventService.create_flag_changed_event()
    - Commit transaction
    - Return updated flag
    """
    raise HTTPException(status_code=501, detail="Not implemented")
