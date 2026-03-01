import { Brain, TrendingUp, TrendingDown, Minus, Lightbulb, Target, Activity } from "lucide-react";
import { aiInsights } from "@/react-app/data/customerData";
import { Progress } from "@/react-app/components/ui/progress";

export function AIInsightsCard() {
  const TrendIcon = aiInsights.engagementTrend === 'up' ? TrendingUp : 
                    aiInsights.engagementTrend === 'down' ? TrendingDown : Minus;
  
  const trendColor = aiInsights.engagementTrend === 'up' ? 'text-green-400' : 
                     aiInsights.engagementTrend === 'down' ? 'text-red-400' : 'text-yellow-400';

  return (
    <div className="glass rounded-2xl p-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-neon-cyan/20 rounded-full blur-3xl" />
      
      <div className="relative">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-neon-cyan" />
          AI Insights Summary
        </h3>

        <div className="space-y-4">
          {/* Engagement Trend */}
          <div className="p-4 rounded-xl bg-background/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Engagement Trend</span>
              <div className={`flex items-center gap-1 ${trendColor}`}>
                <TrendIcon className="w-4 h-4" />
                <span className="font-bold capitalize">{aiInsights.engagementTrend}</span>
                <span className="text-xs">+{aiInsights.engagementChange}%</span>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              Your activity is trending upward compared to last month
            </div>
          </div>

          {/* Predicted Action */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-neon-purple/10 to-neon-cyan/10 border border-neon-purple/20">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-neon-purple" />
              <span className="text-sm font-medium">Predicted Next Action</span>
            </div>
            <p className="text-sm text-muted-foreground">{aiInsights.predictedNextAction}</p>
          </div>

          {/* Growth Suggestion */}
          <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-medium">Growth Suggestion</span>
            </div>
            <p className="text-sm text-muted-foreground">{aiInsights.loyaltyGrowthSuggestion}</p>
          </div>

          {/* AI Forecast Meter */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-neon-cyan" />
                <span className="text-sm font-medium">AI Engagement Forecast</span>
              </div>
              <span className="text-neon-cyan font-bold">{aiInsights.forecastScore}%</span>
            </div>
            <div className="relative h-3 rounded-full bg-muted overflow-hidden">
              <div 
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full transition-all duration-1000"
                style={{ width: `${aiInsights.forecastScore}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              High probability of continued engagement
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
