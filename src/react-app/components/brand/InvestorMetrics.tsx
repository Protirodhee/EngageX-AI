import { useState } from "react";
import { Briefcase, TrendingUp, Target, Zap, DollarSign, Users, Eye, EyeOff } from "lucide-react";
import { investorMetrics } from "@/react-app/data/brandData";
import { Switch } from "@/react-app/components/ui/switch";

export function InvestorMetrics() {
  const [showMetrics, setShowMetrics] = useState(false);

  return (
    <div className="glass rounded-2xl p-6 relative overflow-hidden">
      {/* Special background for investor mode */}
      {showMetrics && (
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-amber-500/5" />
      )}
      
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-yellow-400" />
            <h3 className="font-semibold">Investor Metrics</h3>
          </div>
          <div className="flex items-center gap-2">
            {showMetrics ? <Eye className="w-4 h-4 text-yellow-400" /> : <EyeOff className="w-4 h-4 text-muted-foreground" />}
            <Switch 
              checked={showMetrics} 
              onCheckedChange={setShowMetrics}
              className="data-[state=checked]:bg-yellow-500"
            />
          </div>
        </div>
        
        {showMetrics ? (
          <div className="grid grid-cols-2 gap-3">
            <InvestorCard 
              icon={<Target className="w-4 h-4" />}
              label="CAC Reduction"
              value={investorMetrics.cacReduction}
              unit="%"
              trend="down"
            />
            <InvestorCard 
              icon={<TrendingUp className="w-4 h-4" />}
              label="LTV Increase"
              value={investorMetrics.ltvIncrease}
              unit="%"
              trend="up"
            />
            <InvestorCard 
              icon={<DollarSign className="w-4 h-4" />}
              label="Loyalty ROI"
              value={investorMetrics.loyaltyROI}
              unit="%"
              trend="up"
            />
            <InvestorCard 
              icon={<Zap className="w-4 h-4" />}
              label="AI Efficiency"
              value={investorMetrics.aiOptimizationEfficiency}
              unit="%"
              trend="up"
            />
            <div className="col-span-2 p-4 rounded-xl bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted-foreground">Monthly Recurring Revenue</div>
                  <div className="text-2xl font-bold text-yellow-400">
                    ₹{(investorMetrics.monthlyRecurringRevenue / 10000000).toFixed(2)} Cr
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground">Growth Rate</div>
                  <div className="text-lg font-bold text-green-400">
                    +{investorMetrics.customerGrowthRate}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <EyeOff className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Enable to view investor metrics</p>
          </div>
        )}
      </div>
    </div>
  );
}

function InvestorCard({ icon, label, value, unit, trend }: {
  icon: React.ReactNode;
  label: string;
  value: number;
  unit: string;
  trend: 'up' | 'down';
}) {
  return (
    <div className="p-3 rounded-xl bg-background/50 border border-yellow-500/20">
      <div className="flex items-center gap-2 mb-2 text-yellow-400">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <div className="text-xl font-bold">
        {trend === 'down' ? '-' : '+'}{value}{unit}
      </div>
    </div>
  );
}
