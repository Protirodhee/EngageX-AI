import { Crown, Star, TrendingUp, Sparkles } from "lucide-react";
import { userData, tiers } from "@/react-app/data/customerData";
import { Progress } from "@/react-app/components/ui/progress";

export function ProfileCard() {
  const currentTierIndex = tiers.findIndex(t => t.name === userData.tier);
  const nextTier = tiers[currentTierIndex + 1];
  
  return (
    <div className="glass rounded-2xl p-6 relative overflow-hidden">
      {/* VIP Glow Effect */}
      {userData.isVIP && (
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-neon-purple/30 rounded-full blur-3xl animate-pulse-slow" />
      )}
      
      <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
        {/* Avatar */}
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-2xl font-bold text-background">
            {userData.avatar}
          </div>
          {userData.isVIP && (
            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center neon-glow-cyan">
              <Crown className="w-4 h-4 text-background" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-2xl font-bold">{userData.name}</h2>
            {userData.isVIP && (
              <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-yellow-400/20 to-amber-500/20 text-yellow-400 border border-yellow-400/30">
                VIP
              </span>
            )}
          </div>
          <p className="text-muted-foreground text-sm mb-4">{userData.email}</p>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatItem 
              icon={<Star className="w-4 h-4" />}
              label="Reputation"
              value={userData.reputationScore.toLocaleString()}
              gradient="from-neon-cyan to-blue-500"
            />
            <StatItem 
              icon={<Sparkles className="w-4 h-4" />}
              label="Points"
              value={userData.pointsBalance.toLocaleString()}
              gradient="from-neon-purple to-pink-500"
            />
            <StatItem 
              icon={<TrendingUp className="w-4 h-4" />}
              label="Tier"
              value={userData.tier}
              gradient="from-yellow-400 to-amber-500"
            />
            <StatItem 
              icon={<Crown className="w-4 h-4" />}
              label="Member Since"
              value={new Date(userData.memberSince).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              gradient="from-green-400 to-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Tier Progress */}
      {nextTier && (
        <div className="mt-6 pt-6 border-t border-border/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              Progress to <span className="text-foreground font-medium">{nextTier.name}</span>
            </span>
            <span className="text-sm font-medium text-neon-cyan">{userData.tierProgress}%</span>
          </div>
          <div className="relative">
            <Progress value={userData.tierProgress} className="h-3 bg-muted" />
            <div 
              className="absolute top-0 left-0 h-3 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple transition-all duration-1000"
              style={{ width: `${userData.tierProgress}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {userData.pointsToNextTier.toLocaleString()} more points needed
          </p>
        </div>
      )}
    </div>
  );
}

function StatItem({ icon, label, value, gradient }: { 
  icon: React.ReactNode; 
  label: string; 
  value: string;
  gradient: string;
}) {
  return (
    <div className="text-center sm:text-left">
      <div className={`inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br ${gradient} mb-2`}>
        {icon}
      </div>
      <div className="text-lg font-bold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
