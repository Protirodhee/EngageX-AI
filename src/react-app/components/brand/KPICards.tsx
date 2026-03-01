import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { kpiMetrics } from "@/react-app/data/brandData";

export function KPICards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {kpiMetrics.map((metric) => (
        <KPICard key={metric.id} metric={metric} />
      ))}
    </div>
  );
}

function KPICard({ metric }: { metric: typeof kpiMetrics[0] }) {
  const [displayValue, setDisplayValue] = useState(0);
  
  // Animate number count on load
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = metric.value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= metric.value) {
        setDisplayValue(metric.value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [metric.value]);

  const TrendIcon = metric.trend === 'up' ? TrendingUp : 
                    metric.trend === 'down' ? TrendingDown : Minus;
  
  const trendColor = metric.id === 'churn-risk' 
    ? (metric.trend === 'down' ? 'text-green-400' : 'text-red-400')
    : (metric.trend === 'up' ? 'text-green-400' : metric.trend === 'down' ? 'text-red-400' : 'text-yellow-400');

  return (
    <div className="glass rounded-xl p-4 hover:border-neon-cyan/30 transition-all group">
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl group-hover:scale-110 transition-transform">{metric.icon}</span>
        <div className={`flex items-center gap-1 text-xs ${trendColor}`}>
          <TrendIcon className="w-3 h-3" />
          <span>{Math.abs(metric.change)}%</span>
        </div>
      </div>
      <div className="text-2xl font-bold mb-1">
        {displayValue.toLocaleString()}{metric.unit}
      </div>
      <div className="text-xs text-muted-foreground">{metric.label}</div>
    </div>
  );
}
