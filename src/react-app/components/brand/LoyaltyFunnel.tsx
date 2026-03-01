import { funnelStages } from "@/react-app/data/brandData";
import { ChevronRight } from "lucide-react";

export function LoyaltyFunnel() {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-6">Loyalty Funnel</h3>
      
      {/* Desktop Horizontal Funnel */}
      <div className="hidden md:flex items-center justify-between">
        {funnelStages.map((stage, index) => (
          <div key={stage.name} className="flex items-center">
            <div className="flex flex-col items-center">
              <div 
                className="rounded-xl flex items-center justify-center transition-all hover:scale-105"
                style={{
                  width: `${120 - index * 15}px`,
                  height: `${100 - index * 12}px`,
                  background: `linear-gradient(135deg, 
                    hsl(${190 + index * 20}, 100%, ${50 - index * 5}%) 0%, 
                    hsl(${270 + index * 10}, 80%, ${60 - index * 5}%) 100%)`,
                }}
              >
                <div className="text-center">
                  <div className="text-lg font-bold text-background">{stage.count.toLocaleString()}</div>
                  <div className="text-xs text-background/80">{stage.percentage}%</div>
                </div>
              </div>
              <div className="mt-2 text-sm font-medium">{stage.name}</div>
              {index > 0 && (
                <div className="text-xs text-red-400">-{stage.dropOff}%</div>
              )}
            </div>
            {index < funnelStages.length - 1 && (
              <ChevronRight className="w-6 h-6 text-muted-foreground mx-2" />
            )}
          </div>
        ))}
      </div>

      {/* Mobile Vertical Funnel */}
      <div className="md:hidden space-y-3">
        {funnelStages.map((stage, index) => (
          <div key={stage.name} className="relative">
            <div 
              className="rounded-xl p-4 transition-all"
              style={{
                marginLeft: `${index * 8}%`,
                marginRight: `${index * 8}%`,
                background: `linear-gradient(90deg, 
                  hsl(${190 + index * 20}, 100%, ${50 - index * 5}%) 0%, 
                  hsl(${270 + index * 10}, 80%, ${60 - index * 5}%) 100%)`,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-background">{stage.name}</span>
                <div className="text-right">
                  <span className="font-bold text-background">{stage.count.toLocaleString()}</span>
                  <span className="text-xs text-background/80 ml-2">({stage.percentage}%)</span>
                </div>
              </div>
            </div>
            {index > 0 && (
              <div className="absolute -top-1 right-4 text-xs text-red-400 bg-background px-1 rounded">
                -{stage.dropOff}%
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
