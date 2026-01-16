"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { api } from "@/app/lib/api";

export function EventProducer() {
  const [orderId, setOrderId] = useState(1);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleCreateOrder = async () => {
    setLoading(true);
    setFeedback(null);

    try {
      const events = await api.createOrder(orderId);
      setFeedback(`Created ${events.length} event(s) for order ${orderId}`);
      setOrderId((prev) => prev + 1);
    } catch (error) {
      setFeedback(`Failed to create order: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4">Event Producer</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Next Order ID: {orderId}
          </label>
          <Button onClick={handleCreateOrder} disabled={loading}>
            {loading ? "Creating..." : "Create Order"}
          </Button>
        </div>
        {feedback && (
          <div className="text-sm text-gray-600 p-3 bg-gray-50 rounded">
            {feedback}
          </div>
        )}
      </div>
    </Card>
  );
}
