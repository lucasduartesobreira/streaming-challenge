"""Initial schema

Revision ID: 001
Revises:
Create Date: 2026-01-15
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision = '001'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Create events table
    op.create_table(
        'events',
        sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column('type', sa.Text(), nullable=False),
        sa.Column('payload', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.PrimaryKeyConstraint('id')
    )

    # Create index on created_at for replay queries
    op.create_index(
        'ix_events_created_at',
        'events',
        ['created_at']
    )

    # Create feature_flags table
    op.create_table(
        'feature_flags',
        sa.Column('key', sa.Text(), nullable=False),
        sa.Column('enabled', sa.Boolean(), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
        sa.PrimaryKeyConstraint('key')
    )

    # Seed initial feature flags
    op.execute("""
        INSERT INTO feature_flags (key, enabled, updated_at)
        VALUES
            ('new_checkout_flow', false, CURRENT_TIMESTAMP),
            ('collapse_replay_events', false, CURRENT_TIMESTAMP)
    """)


def downgrade() -> None:
    op.drop_index('ix_events_created_at', table_name='events')
    op.drop_table('feature_flags')
    op.drop_table('events')
