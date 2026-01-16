from sqlalchemy.ext.asyncio import AsyncSession
from app.models.event import Event
from typing import List


class EventService:
    @staticmethod
    async def create_order_event(db: AsyncSession, order_id: int) -> List[Event]:
        """
        Create order events based on new_checkout_flow flag

        TODO: Implement logic:
        - Check new_checkout_flow flag state
        - If OFF: Create 1 event (order_created)
        - If ON: Create 3 events (order_created, order_validated, order_paid) with incremental timestamps
        - Return list of created events
        """
        raise NotImplementedError("create_order_event not yet implemented")

    @staticmethod
    async def create_flag_changed_event(db: AsyncSession, flag_key: str, enabled: bool) -> Event:
        """
        Create FLAG_CHANGED event when a feature flag is updated

        TODO: Implement logic:
        - Create event with type FLAG_CHANGED
        - Payload should contain flag key and new enabled state
        - Return created event
        """
        raise NotImplementedError("create_flag_changed_event not yet implemented")
