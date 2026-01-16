"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { useSSE } from "@/app/hooks/use-sse";
import { Event } from "@/app/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export function EventReplay() {
  const [fromTimestamp, setFromTimestamp] = useState("");
  const [replayUrl, setReplayUrl] = useState<string | null>(null);
  const { events, isConnected, disconnect, reset } = useSSE(replayUrl);

  const handleStartReplay = () => {
    reset();
    const timestamp = fromTimestamp || new Date().toISOString();
    setReplayUrl(`${API_URL}/events/replay?from_timestamp=${encodeURIComponent(timestamp)}`);
  };

  const handleStopReplay = () => {
    disconnect();
    setReplayUrl(null);
  };

  // TODO: Implement advanced color coding logic based on event types
  const getEventStyle = (event: Event) => {
    if (event.type === "FLAG_CHANGED") {
      return "bg-purple-50 border-purple-200";
    }
    if (event.payload.name === "order_completed") {
      return "bg-green-50 border-green-200";
    }
    return "bg-blue-50 border-blue-200";
  };

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4">Event Replay</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Replay from timestamp (leave empty for now)
          </label>
          <input
            type="datetime-local"
            value={fromTimestamp}
            onChange={(e) => setFromTimestamp(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            disabled={isConnected}
          />
        </div>

        <div className="flex gap-2">
          <Button onClick={handleStartReplay} disabled={isConnected}>
            Start Replay
          </Button>
          {isConnected && (
            <Button onClick={handleStopReplay} variant="secondary">
              Stop
            </Button>
          )}
        </div>

        {isConnected && (
          <div className="text-sm text-green-600 font-medium">
            🔴 Live - streaming events...
          </div>
        )}

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {events.length === 0 && !isConnected && (
            <div className="text-gray-500 text-sm">
              No events replayed yet
            </div>
          )}

          {events.map((event, i) => (
            <div
              key={`${event.id}-${i}`}
              className={`p-3 rounded border ${getEventStyle(event)}`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="font-medium text-sm">
                  {event.type === "FLAG_CHANGED"
                    ? `Flag: ${event.payload.key}`
                    : event.payload.name}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(event.created_at).toLocaleTimeString()}
                </span>
              </div>
              <pre className="text-xs text-gray-600 overflow-x-auto">
                {JSON.stringify(event.payload, null, 2)}
              </pre>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
