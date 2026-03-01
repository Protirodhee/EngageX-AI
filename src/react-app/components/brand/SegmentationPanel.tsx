import { Users, DollarSign, Activity } from "lucide-react";
import { customerSegments } from "@/react-app/data/brandData";

export function SegmentationPanel() {
  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">AI Customer Segments</h3>
        <span className="text-xs text-muted-foreground">{customerSegments.length} segments</span>
      </div>
      
      <div className="space-y-3">
        {customerSegments.map((segment) => (
          <div 
            key={segment.id}
            className="p-4 rounded-xl bg-background/50 hover:bg-background/80 transition-all group cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-medium group-hover:text-neon-cyan transition-colors">
                  {segment.name}
                </h4>
                <p className="text-xs text-muted-foreground">{segment.description}</p>
              </div>
              <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${segment.color}`} />
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm font-medium">{segment.userCount.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">Users</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className={`text-sm font-medium ${segment.revenueImpact >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {segment.revenueImpact >= 0 ? '+' : ''}₹{Math.abs(segment.revenueImpact / 100000).toFixed(1)}L
                  </div>
                  <div className="text-xs text-muted-foreground">Impact</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-sm font-medium">{segment.engagementScore}</div>
                  <div className="text-xs text-muted-foreground">Score</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
