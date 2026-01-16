"use client";

import { useEffect, useRef, useState } from "react";
import { Event } from "../types";

export function useSSE(url: string | null) {
  const [events, setEvents] = useState<Event[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    if (!url) return;

    const eventSource = new EventSource(url);
    eventSourceRef.current = eventSource;

    eventSource.onopen = () => {
      setIsConnected(true);
    };

    eventSource.onmessage = (e) => {
      const event = JSON.parse(e.data) as Event;
      setEvents((prev) => [...prev, event]);
    };

    eventSource.onerror = () => {
      setIsConnected(false);
      eventSource.close();
    };

    return () => {
      eventSource.close();
      setIsConnected(false);
    };
  }, [url]);

  const disconnect = () => {
    eventSourceRef.current?.close();
    setIsConnected(false);
  };

  const reset = () => {
    setEvents([]);
  };

  return { events, isConnected, disconnect, reset };
}
