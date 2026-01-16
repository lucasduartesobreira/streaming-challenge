import { Event, FeatureFlag } from "../types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const api = {
  async createOrder(orderId: number): Promise<Event[]> {
    const response = await fetch(`${API_URL}/events/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order_id: orderId })
    });
    if (!response.ok) throw new Error("Failed to create order");
    return response.json();
  },

  async getFlags(): Promise<FeatureFlag[]> {
    const response = await fetch(`${API_URL}/flags/`);
    if (!response.ok) throw new Error("Failed to fetch flags");
    return response.json();
  },

  async updateFlag(key: string, enabled: boolean): Promise<FeatureFlag> {
    const response = await fetch(`${API_URL}/flags/${key}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled })
    });
    if (!response.ok) throw new Error("Failed to update flag");
    return response.json();
  }
};
