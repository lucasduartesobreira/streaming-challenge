export type EventType = "DOMAIN" | "FLAG_CHANGED";

export interface Event {
  id: string;
  type: EventType;
  payload: Record<string, any>;
  created_at: string;
}

export interface FeatureFlag {
  key: string;
  enabled: boolean;
  updated_at: string;
}

export type FlagKey = "new_checkout_flow" | "collapse_replay_events";
