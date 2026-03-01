import { activities, userData, purchaseStats } from "@/react-app/data/customerData";
import { Clock, ShoppingBag, Star, Calendar } from "lucide-react";

export function ActivityHistory() {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Clock className="w-5 h-5 text-neon-cyan" />
        Activity History
      </h3>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <QuickStat icon="👟" label="Shoes Bought" value={purchaseStats.shoes} />
        <QuickStat icon="🎫" label="Events" value={purchaseStats.events} />
        <QuickStat icon="⭐" label="Reviews" value={purchaseStats.reviewsWritten} />
        <QuickStat 
          icon="📅" 
          label="Days Inactive" 
          value={userData.daysInactive} 
          warning={userData.daysInactive > 7}
        />
      </div>

      {/* Timeline */}
      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
        {activities.map((activity, index) => (
          <div 
            key={activity.id}
            className="flex items-start gap-3 p-3 rounded-xl bg-background/50 hover:bg-background/80 transition-colors group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 flex items-center justify-center text-lg shrink-0 group-hover:scale-110 transition-transform">
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-medium truncate">{activity.title}</h4>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {formatDate(activity.date)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground truncate">{activity.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Last Active */}
      <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Last Active</span>
        <span className="font-medium">{formatDate(userData.lastActive)}</span>
      </div>
    </div>
  );
}

function QuickStat({ icon, label, value, warning = false }: {
  icon: string;
  label: string;
  value: number;
  warning?: boolean;
}) {
  return (
    <div className={`p-3 rounded-xl ${warning ? 'bg-destructive/10 border border-destructive/30' : 'bg-background/50'}`}>
      <div className="text-lg mb-1">{icon}</div>
      <div className={`text-xl font-bold ${warning ? 'text-destructive' : ''}`}>{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
