import { useState } from "react";
import { TrendingUp, BarChart3, Gift, Zap } from "lucide-react";
import { retentionTrendData, engagementData, rewardRedemptionData, campaignComparison } from "@/react-app/data/brandData";
import { Switch } from "@/react-app/components/ui/switch";

export function RetentionChart() {
  const maxValue = Math.max(...retentionTrendData.map(d => d.value));
  
  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-neon-cyan" />
        <h3 className="font-semibold">Retention Trend</h3>
      </div>
      
      <div className="flex items-end gap-3 h-40">
        {retentionTrendData.map((data, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full relative" style={{ height: '120px' }}>
              <div 
                className="absolute bottom-0 w-full rounded-t-lg bg-gradient-to-t from-neon-cyan to-neon-purple transition-all duration-700 hover:opacity-80"
                style={{ height: `${(data.value / maxValue) * 100}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground">{data.month}</span>
            <span className="text-xs font-medium">{data.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EngagementChart() {
  const maxValue = Math.max(...engagementData.map(d => d.value));
  
  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-5 h-5 text-neon-purple" />
        <h3 className="font-semibold">Daily Engagement</h3>
      </div>
      
      <div className="flex items-end gap-2 h-40">
        {engagementData.map((data, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full relative" style={{ height: '120px' }}>
              <div 
                className="absolute bottom-0 w-full rounded-t-lg bg-gradient-to-t from-neon-purple to-neon-pink transition-all duration-500 hover:opacity-80"
                style={{ height: `${(data.value / maxValue) * 100}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground">{data.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RewardRedemptionChart() {
  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <Gift className="w-5 h-5 text-yellow-400" />
        <h3 className="font-semibold">Reward Redemption</h3>
      </div>
      
      <div className="space-y-4">
        {rewardRedemptionData.map((data, i) => (
          <div key={i}>
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-muted-foreground">{data.week}</span>
              <span>{data.redeemed}/{data.issued}</span>
            </div>
            <div className="relative h-3 rounded-full bg-muted overflow-hidden">
              <div 
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500"
                style={{ width: `${(data.redeemed / data.issued) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CampaignComparisonChart() {
  const [showAI, setShowAI] = useState(true);
  const data = showAI ? campaignComparison.aiTargeted : campaignComparison.generic;
  const aiData = campaignComparison.aiTargeted;
  const genericData = campaignComparison.generic;
  
  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-green-400" />
          <h3 className="font-semibold">AI vs Traditional</h3>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className={!showAI ? 'text-foreground' : 'text-muted-foreground'}>Generic</span>
          <Switch checked={showAI} onCheckedChange={setShowAI} />
          <span className={showAI ? 'text-neon-cyan' : 'text-muted-foreground'}>AI</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <MetricCompare 
          label="Conversion" 
          aiValue={aiData.conversionRate} 
          genericValue={genericData.conversionRate}
          unit="%"
          showAI={showAI}
        />
        <MetricCompare 
          label="Engagement" 
          aiValue={aiData.engagementRate} 
          genericValue={genericData.engagementRate}
          unit="%"
          showAI={showAI}
        />
        <MetricCompare 
          label="Retention" 
          aiValue={aiData.retentionImpact} 
          genericValue={genericData.retentionImpact}
          unit="%"
          showAI={showAI}
        />
        <MetricCompare 
          label="ROI" 
          aiValue={aiData.roi} 
          genericValue={genericData.roi}
          unit="%"
          showAI={showAI}
        />
      </div>
    </div>
  );
}

function MetricCompare({ label, aiValue, genericValue, unit, showAI }: {
  label: string;
  aiValue: number;
  genericValue: number;
  unit: string;
  showAI: boolean;
}) {
  const value = showAI ? aiValue : genericValue;
  const improvement = ((aiValue - genericValue) / genericValue * 100).toFixed(0);
  
  return (
    <div className="p-3 rounded-xl bg-background/50">
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <div className={`text-xl font-bold ${showAI ? 'text-neon-cyan' : ''}`}>
        {value}{unit}
      </div>
      {showAI && (
        <div className="text-xs text-green-400">+{improvement}% vs generic</div>
      )}
    </div>
  );
}
