import { useState } from "react";
import { Gift, Clock, Brain, Sparkles, ChevronRight, X, Shield, TrendingUp } from "lucide-react";
import { generatePersonalizedRewards, Reward } from "@/react-app/data/customerData";
import { Button } from "@/react-app/components/ui/button";
import { Switch } from "@/react-app/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/react-app/components/ui/dialog";
import { Progress } from "@/react-app/components/ui/progress";

export function RewardsSection() {
  const [isAIMode, setIsAIMode] = useState(true);
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  
  const rewards = generatePersonalizedRewards(isAIMode);

  return (
    <div className="glass rounded-2xl p-6">
      {/* Header with Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Gift className="w-5 h-5 text-neon-purple" />
          {isAIMode ? "AI-Personalized Rewards" : "Standard Rewards"}
        </h3>
        
        <div className="flex items-center gap-3 p-2 rounded-xl bg-background/50">
          <span className={`text-sm ${!isAIMode ? 'text-foreground' : 'text-muted-foreground'}`}>
            Traditional
          </span>
          <Switch 
            checked={isAIMode} 
            onCheckedChange={setIsAIMode}
            className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-neon-cyan data-[state=checked]:to-neon-purple"
          />
          <span className={`text-sm flex items-center gap-1 ${isAIMode ? 'text-neon-cyan' : 'text-muted-foreground'}`}>
            <Brain className="w-4 h-4" />
            AI Mode
          </span>
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        {rewards.map((reward) => (
          <RewardCard 
            key={reward.id} 
            reward={reward} 
            isAIMode={isAIMode}
            onClick={() => setSelectedReward(reward)}
          />
        ))}
      </div>

      {/* Explainability Modal */}
      <Dialog open={!!selectedReward} onOpenChange={() => setSelectedReward(null)}>
        <DialogContent className="glass border-neon-purple/30 max-w-lg">
          {selectedReward && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-neon-cyan" />
                  AI Decision Breakdown
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Reward Title */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 border border-neon-cyan/20">
                  <h4 className="font-semibold text-lg mb-1">{selectedReward.title}</h4>
                  <p className="text-sm text-muted-foreground">{selectedReward.description}</p>
                </div>

                {/* AI Confidence */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">AI Confidence Score</span>
                    <span className="text-neon-cyan font-bold">{selectedReward.aiConfidence}%</span>
                  </div>
                  <Progress value={selectedReward.aiConfidence} className="h-2" />
                </div>

                {/* Behavior Factors */}
                <div>
                  <h5 className="text-sm font-medium mb-3 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-neon-purple" />
                    Behavior Factors Analyzed
                  </h5>
                  <div className="space-y-2">
                    {selectedReward.behaviorFactors.map((factor, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
                        {factor}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Risk & Value */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-xl bg-background/50">
                    <div className="text-xs text-muted-foreground mb-1">Risk Level</div>
                    <div className={`font-semibold capitalize ${
                      selectedReward.riskLevel === 'low' ? 'text-green-400' :
                      selectedReward.riskLevel === 'medium' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {selectedReward.riskLevel}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-background/50">
                    <div className="text-xs text-muted-foreground mb-1">Value Score</div>
                    <div className="font-semibold text-neon-cyan">{selectedReward.valueScore}/100</div>
                  </div>
                </div>

                {/* Transparency Score */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Transparency Score</span>
                  </div>
                  <span className="font-bold text-green-400">92%</span>
                </div>

                <Button className="w-full bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90">
                  Claim Reward
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function RewardCard({ reward, isAIMode, onClick }: { 
  reward: Reward; 
  isAIMode: boolean;
  onClick: () => void;
}) {
  return (
    <div 
      className="group relative p-4 rounded-xl bg-background/50 border border-transparent hover:border-neon-cyan/30 transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      {/* Glow Effect on Hover */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-neon-cyan/0 to-neon-purple/0 group-hover:from-neon-cyan/5 group-hover:to-neon-purple/5 transition-all duration-300" />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center">
            <Gift className="w-5 h-5 text-background" />
          </div>
          
          {isAIMode && reward.aiConfidence > 0 && (
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/30">
              <Brain className="w-3 h-3 text-neon-cyan" />
              <span className="text-xs font-medium text-neon-cyan">{reward.aiConfidence}%</span>
            </div>
          )}
        </div>

        {/* Content */}
        <h4 className="font-semibold mb-1">{reward.title}</h4>
        <p className="text-sm text-muted-foreground mb-3">{reward.description}</p>

        {/* Timer */}
        {reward.expiresIn && (
          <div className="flex items-center gap-1 text-xs text-yellow-400 mb-3">
            <Clock className="w-3 h-3" />
            <span>Expires in {reward.expiresIn}h</span>
          </div>
        )}

        {/* Why Section */}
        {isAIMode && (
          <div className="p-3 rounded-lg bg-neon-purple/10 border border-neon-purple/20">
            <div className="flex items-center gap-1 text-xs text-neon-purple mb-1">
              <Sparkles className="w-3 h-3" />
              Why you received this
            </div>
            <p className="text-xs text-muted-foreground">{reward.reason}</p>
          </div>
        )}

        {/* View Details */}
        <div className="flex items-center justify-end mt-3 text-xs text-muted-foreground group-hover:text-neon-cyan transition-colors">
          <span>View Details</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
}
