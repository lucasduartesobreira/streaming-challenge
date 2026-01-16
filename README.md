# Event Replay System with Behavioral Feature Flags

A small event-driven system demonstrating async streaming, event modeling, and feature flags that have real, observable behavioral impact.

## Overview

This project implements a complete event-driven architecture where:

- Domain events are stored in a database
- Feature flags modify system behavior at both write and read paths
- All events (including feature flag changes) can be replayed from any timestamp
- Replay preserves original timing and applies flag-based transformations

## Core Concepts

### Events

All meaningful actions in the system are stored as immutable events. Events can be replayed at any point in time to reconstruct system state or observe behavior under different flag configurations.

### Feature Flags

Feature flags change system behavior, not just configuration. They affect:

- **Write path**: How events are produced when creating orders
- **Read path**: How events are replayed and potentially transformed
- **Tracking**: Feature flag changes are themselves stored as events

## Data Model

### Table: `events`

| Column | Type | Notes |
|--------|------|-------|
| `id` | UUID | Primary key |
| `type` | TEXT | `DOMAIN` or `FLAG_CHANGED` |
| `payload` | JSONB | Event-specific data |
| `created_at` | TIMESTAMPTZ | Event timestamp |

### Table: `feature_flags`

| Column | Type | Notes |
|--------|------|-------|
| `key` | TEXT | Primary key |
| `enabled` | BOOLEAN | Current flag state |
| `updated_at` | TIMESTAMPTZ | Last update time |

## Event Types

### DOMAIN

Represents business events with flexible payloads.

**Example:**
```json
{
  "name": "order_created",
  "order_id": 123
}
```

### FLAG_CHANGED

Represents a feature flag update event.

**Example:**
```json
{
  "key": "new_checkout_flow",
  "enabled": true
}
```

## Feature Flags

### `new_checkout_flow`

Affects how order events are produced during the write path.

**When OFF (default):**
Creating an order emits a single event:
- `order_created`

**When ON:**
Creating an order emits three events:
- `order_created`
- `order_validated`
- `order_paid`

Events are inserted with increasing `created_at` timestamps. No background workers or async jobs are required.

### `collapse_replay_events`

Affects event replay behavior during the read path only.

**When OFF (default):**
Replay emits all stored events as-is

**When ON:**
Replay collapses related order events into a single synthetic event: `order_completed`

**Collapse rules:**
- Only applies to: `order_created`, `order_validated`, `order_paid`
- The synthetic event uses the timestamp of the last event in the group
- Stored events are never modified—transformation happens only during replay

## API Endpoints

### Create Domain Event

```
POST /events
```

Creates an order-related domain event. Behavior depends on the `new_checkout_flow` flag.

### List Feature Flags

```
GET /flags
```

Returns the current state of all feature flags.

### Update Feature Flag

```
PUT /flags/{key}
```

Updates the flag state and inserts a `FLAG_CHANGED` event into the events table.

### Replay Events (Streaming)

```
GET /events/replay?from=ISO_TIMESTAMP
```

Streams events using Server-Sent Events (SSE). Events are ordered by `created_at`, with relative timing preserved between events.

**Replay timing logic:**
- The first event is emitted immediately
- Each subsequent event is delayed by the difference between its `created_at` and the previous event

**Replay behavior:**
- Depends on the `collapse_replay_events` flag state
- Deterministic and repeatable

## Replay Behavior Matrix

| Checkout Flag | Collapse Flag | Events Stored | Events on Replay |
|---|---|---|---|
| OFF | OFF | 1 | 1 |
| ON | OFF | 3 | 3 |
| ON | ON | 3 | 1 (synthetic) |

## Frontend

The frontend is a single-page application with three main sections:

### Event Producer

- **Create Order button**: Emits events based on the `new_checkout_flow` flag
- Immediate visual feedback when events are created

### Feature Flags Panel

- Toggle switches for each feature flag
- Immediate visual feedback when flags change
- Clear descriptions of behavioral impact

### Event Replay

- Timestamp input to choose replay start point
- Replay and Stop controls
- Live list of replayed events with visual distinction between:
  - Domain events
  - Feature flag changes
  - Collapsed synthetic events

## Design Principles

- **Feature flags must change observable behavior** — Not just configuration, but actual system output
- **Events are the single source of truth** — All state changes are captured as events
- **Replay logic is deterministic** — Same inputs always produce same outputs
- **Write-path and read-path concerns are clearly separated** — Flags affect different parts of the system
- **Complexity is intentional and visible** — Easy to observe and understand flag impact

## Explicit Non-Goals

This project intentionally excludes:

- Background workers or scheduled jobs
- WebSocket connections
- Authentication or user management
- Pagination
- Event snapshots or compaction
- Complex distributed system concerns

## Implementation Notes

- No background workers required for event creation
- Flag-based transformations are pure functions
- Replay preserves original event timing through calculated delays
- System is single-threaded friendly with minimal concurrency concerns

## Expected Outcome

A small but expressive system that demonstrates:

- Async streaming with FastAPI
- Event-driven architecture patterns
- Feature flags with real behavioral impact
- Clean separation of backend and frontend concerns
- Observable impact of feature flags on system behavior
