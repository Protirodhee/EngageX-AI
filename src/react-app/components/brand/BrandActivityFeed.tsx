import { useState, useEffect } from "react";
import { Radio, AlertTriangle, Rocket, TrendingUp, DollarSign, Users, Shield } from "lucide-react";
import { brandActivityFeed } from "@/react-app/data/brandData";

const typeConfig = {
  alert: { icon: AlertTriangle, color: "text-red-400" },
  campaign: { icon: Rocket, color: "text-neon-purple" },
  upgrade: { icon: TrendingUp, color: "text-green-400" },
  insight: { icon: DollarSign, color: "text-yellow-400" },
  segment: { icon: Users, color: "text-neon-cyan" },
  optimization: { icon: TrendingUp, color: "text-blue-400" },
  security: { icon: Shield, color: "text-orange-400" },
};

export function BrandActivityFeed() {
  const [events, setEvents] = useState(brandActivityFeed);
  const [newEventIndex, setNewEventIndex] = useState(-1);

  useEffect(() => {
    const interval = setInterval(() => {
      setNewEventIndex(0);
      setTimeout(() => setNewEventIndex(-1), 2000);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Radio className="w-5 h-5 text-green-400 animate-pulse" />
          <h3 className="font-semibold">Live AI Operations</h3>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-muted-foreground">Live</span>
        </div>
      </div>

      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
        {events.map((event, index) => {
          const config = typeConfig[event.type as keyof typeof typeConfig] || typeConfig.insight;
          const Icon = config.icon;
          const isNew = index === newEventIndex;

          return (
            <div
              key={event.id}
              className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-300 ${
                isNew 
                  ? 'bg-neon-cyan/20 border border-neon-cyan/40' 
                  : 'bg-background/50 hover:bg-background/80'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-current/10 shrink-0 ${config.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm">{event.message}</p>
                <span className="text-xs text-muted-foreground">{event.timestamp}</span>
              </div>
              {isNew && (
                <span className="px-2 py-0.5 rounded-full text-xs bg-neon-cyan/20 text-neon-cyan shrink-0">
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
