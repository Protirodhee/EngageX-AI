import { PieChart, TrendingUp, DollarSign } from "lucide-react";
import { spendingData } from "@/react-app/data/customerData";

export function SpendingInsights() {
  const maxAmount = Math.max(...spendingData.monthlyTrend.map(m => m.amount));

  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <PieChart className="w-5 h-5 text-neon-purple" />
        Spending Insights
      </h3>

      <div className="grid gap-6">
        {/* Category Breakdown */}
        <div>
          <div className="text-sm text-muted-foreground mb-3">Category Breakdown</div>
          <div className="space-y-3">
            {spendingData.categories.map((cat, i) => (
              <div key={i}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span>{cat.name}</span>
                  <span className="text-muted-foreground">{cat.percentage}%</span>
                </div>
                <div className="relative h-2 rounded-full bg-muted overflow-hidden">
                  <div 
                    className={`absolute inset-y-0 left-0 rounded-full transition-all duration-700 ${
                      i === 0 ? 'bg-neon-cyan' : 
                      i === 1 ? 'bg-neon-purple' : 'bg-neon-pink'
                    }`}
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Trend */}
        <div>
          <div className="text-sm text-muted-foreground mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Monthly Trend
          </div>
          <div className="flex items-end gap-2 h-24">
            {spendingData.monthlyTrend.map((month, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div 
                  className="w-full rounded-t-lg bg-gradient-to-t from-neon-cyan to-neon-purple transition-all duration-500 hover:opacity-80"
                  style={{ height: `${(month.amount / maxAmount) * 100}%` }}
                />
                <span className="text-xs text-muted-foreground">{month.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Total Spending */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 border border-neon-cyan/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-background" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Total Spending</div>
              <div className="text-lg font-bold">
                ₹{spendingData.categories.reduce((acc, c) => acc + c.amount, 0).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
