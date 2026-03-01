import { useState, useEffect } from "react";
import { Radio, Sparkles, Gift, Trophy, TrendingUp } from "lucide-react";
import { aiFeedEvents, AIFeedEvent } from "@/react-app/data/customerData";

const typeIcons = {
  detection: Radio,
  reward: Gift,
  achievement: Trophy,
  upgrade: TrendingUp,
};

const typeColors = {
  detection: "text-neon-cyan",
  reward: "text-neon-purple",
  achievement: "text-yellow-400",
  upgrade: "text-green-400",
};

export function ActivityFeed() {
  const [events, setEvents] = useState(aiFeedEvents);
  const [newEventIndex, setNewEventIndex] = useState(-1);

  // Simulate new events appearing
  useEffect(() => {
    const interval = setInterval(() => {
      setNewEventIndex(0);
      setTimeout(() => setNewEventIndex(-1), 2000);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Radio className="w-5 h-5 text-green-400 animate-pulse" />
        Live AI Activity
        <span className="ml-auto flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-muted-foreground">Live</span>
        </span>
      </h3>

      <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2">
        {events.map((event, index) => {
          const Icon = typeIcons[event.type];
          const colorClass = typeColors[event.type];
          const isNew = index === newEventIndex;

          return (
            <div
              key={event.id}
              className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-500 ${
                isNew 
                  ? 'bg-neon-cyan/20 border border-neon-cyan/40 animate-pulse' 
                  : 'bg-background/50 hover:bg-background/80'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-current/10 ${colorClass}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm">{event.message}</p>
                <span className="text-xs text-muted-foreground">{event.timestamp}</span>
              </div>
              {isNew && (
                <span className="px-2 py-0.5 rounded-full text-xs bg-neon-cyan/20 text-neon-cyan">
                  New
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
