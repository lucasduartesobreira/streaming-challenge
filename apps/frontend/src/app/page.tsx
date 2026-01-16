import { EventProducer } from "./components/event-producer";
import { FeatureFlagsPanel } from "./components/feature-flags-panel";
import { EventReplay } from "./components/event-replay";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">
          Event Replay System
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <EventProducer />
            <FeatureFlagsPanel />
          </div>

          <div>
            <EventReplay />
          </div>
        </div>
      </div>
    </main>
  );
}
