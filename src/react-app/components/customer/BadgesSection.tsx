import { Award, Lock } from "lucide-react";
import { badges } from "@/react-app/data/customerData";

export function BadgesSection() {
  const earnedBadges = badges.filter(b => b.earned);
  const lockedBadges = badges.filter(b => !b.earned);

  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Award className="w-5 h-5 text-yellow-400" />
        Achievements & Badges
        <span className="ml-auto text-sm text-muted-foreground">
          {earnedBadges.length}/{badges.length}
        </span>
      </h3>

      {/* Earned Badges */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-4">
        {earnedBadges.map((badge) => (
          <div
            key={badge.id}
            className="group relative p-3 rounded-xl bg-gradient-to-br from-neon-cyan/10 to-neon-purple/10 border border-neon-cyan/20 text-center hover:border-neon-cyan/50 transition-all cursor-pointer"
          >
            {/* Glow */}
            <div className="absolute inset-0 rounded-xl bg-neon-cyan/0 group-hover:bg-neon-cyan/10 transition-all" />
            
            <div className="relative">
              <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">
                {badge.icon}
              </div>
              <div className="text-xs font-medium truncate">{badge.name}</div>
            </div>
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg bg-background border border-border text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
              <div className="font-medium mb-1">{badge.name}</div>
              <div className="text-muted-foreground">{badge.description}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Locked Badges */}
      {lockedBadges.length > 0 && (
        <>
          <div className="text-xs text-muted-foreground mb-3">Locked</div>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {lockedBadges.map((badge) => (
              <div
                key={badge.id}
                className="group relative p-3 rounded-xl bg-muted/30 border border-border/50 text-center opacity-50"
              >
                <div className="text-2xl mb-1 grayscale">{badge.icon}</div>
                <div className="text-xs font-medium truncate text-muted-foreground">{badge.name}</div>
                <div className="absolute inset-0 flex items-center justify-center bg-background/50 rounded-xl">
                  <Lock className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
