import { Target, Clock, Gift } from "lucide-react";
import { weeklyChallenge } from "@/react-app/data/customerData";
import { Progress } from "@/react-app/components/ui/progress";

export function WeeklyChallenge() {
  const progressPercentage = (weeklyChallenge.progress / weeklyChallenge.target) * 100;
  const hoursLeft = weeklyChallenge.endsIn;
  const daysLeft = Math.floor(hoursLeft / 24);
  const remainingHours = hoursLeft % 24;

  return (
    <div className="glass rounded-2xl p-6 relative overflow-hidden border border-neon-pink/20">
      {/* Background Effect */}
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-neon-pink/20 rounded-full blur-3xl" />
      
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Target className="w-5 h-5 text-neon-pink" />
            Weekly Challenge
          </h3>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{daysLeft}d {remainingHours}h left</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-background/50 mb-4">
          <h4 className="font-medium mb-2">{weeklyChallenge.title}</h4>
          <p className="text-sm text-muted-foreground mb-4">{weeklyChallenge.description}</p>
          
          {/* Progress */}
          <div className="mb-2">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">
                {weeklyChallenge.progress}/{weeklyChallenge.target}
              </span>
            </div>
            <div className="relative h-3 rounded-full bg-muted overflow-hidden">
              <div 
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-pink to-neon-purple rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Reward Preview */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-500/20">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
            <Gift className="w-5 h-5 text-background" />
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Reward</div>
            <div className="text-sm font-medium">{weeklyChallenge.reward}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
