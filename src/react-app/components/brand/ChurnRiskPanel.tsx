import { AlertTriangle, Send } from "lucide-react";
import { churnRiskUsers } from "@/react-app/data/brandData";
import { Button } from "@/react-app/components/ui/button";

export function ChurnRiskPanel() {
  const riskColors = {
    low: "bg-green-500/20 text-green-400 border-green-500/30",
    medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    high: "bg-red-500/20 text-red-400 border-red-500/30",
  };

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-5 h-5 text-red-400" />
        <h3 className="text-lg font-semibold">Churn Risk Monitor</h3>
        <span className="ml-auto px-2 py-1 text-xs rounded-full bg-red-500/20 text-red-400">
          {churnRiskUsers.filter(u => u.riskLevel === 'high').length} High Risk
        </span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-xs text-muted-foreground border-b border-border/50">
              <th className="text-left py-2 font-medium">User</th>
              <th className="text-left py-2 font-medium">Risk</th>
              <th className="text-left py-2 font-medium hidden sm:table-cell">Last Active</th>
              <th className="text-left py-2 font-medium hidden md:table-cell">LTV</th>
              <th className="text-left py-2 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {churnRiskUsers.map((user) => (
              <tr key={user.id} className="border-b border-border/30 hover:bg-background/50">
                <td className="py-3">
                  <div className="font-medium text-sm">{user.name}</div>
                  <div className="text-xs text-muted-foreground hidden sm:block">{user.email}</div>
                </td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 text-xs rounded-full border capitalize ${riskColors[user.riskLevel]}`}>
                      {user.riskLevel}
                    </span>
                    <span className="text-sm font-medium">{user.riskScore}%</span>
                  </div>
                </td>
                <td className="py-3 text-sm text-muted-foreground hidden sm:table-cell">
                  {new Date(user.lastActive).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </td>
                <td className="py-3 text-sm hidden md:table-cell">
                  ₹{(user.lifetimeValue / 1000).toFixed(1)}K
                </td>
                <td className="py-3">
                  <Button size="sm" variant="ghost" className="text-xs h-7 px-2 hover:text-neon-cyan">
                    <Send className="w-3 h-3 mr-1" />
                    <span className="hidden sm:inline">Deploy</span>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
