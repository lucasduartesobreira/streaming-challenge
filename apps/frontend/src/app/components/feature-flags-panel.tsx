"use client";

import { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { Switch } from "./ui/switch";
import { api } from "@/app/lib/api";
import { FeatureFlag } from "@/app/types";

const FLAG_DESCRIPTIONS: Record<string, string> = {
  new_checkout_flow: "Write path: Create 3 events (created, validated, paid) instead of 1",
  collapse_replay_events: "Read path: Collapse order events into single 'order_completed' during replay"
};

export function FeatureFlagsPanel() {
  const [flags, setFlags] = useState<FeatureFlag[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadFlags();
  }, []);

  const loadFlags = async () => {
    try {
      const data = await api.getFlags();
      setFlags(data);
      setError(null);
    } catch (error) {
      console.error("Failed to load flags:", error);
      setError("Failed to load feature flags");
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (key: string, enabled: boolean) => {
    try {
      const updated = await api.updateFlag(key, enabled);
      setFlags((prev) =>
        prev.map((f) => (f.key === key ? updated : f))
      );
    } catch (error) {
      console.error("Failed to update flag:", error);
    }
  };

  if (loading) return <Card>Loading flags...</Card>;
  if (error) return <Card className="text-red-600">{error}</Card>;

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4">Feature Flags</h2>
      <div className="space-y-4">
        {flags.map((flag) => (
          <div key={flag.key} className="flex items-start justify-between">
            <div className="flex-1">
              <div className="font-medium">{flag.key}</div>
              <div className="text-sm text-gray-600 mt-1">
                {FLAG_DESCRIPTIONS[flag.key] || "No description available"}
              </div>
            </div>
            <Switch
              checked={flag.enabled}
              onCheckedChange={(enabled) => handleToggle(flag.key, enabled)}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
