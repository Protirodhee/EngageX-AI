import { useState } from "react";
import { Rocket, Sparkles, TrendingUp, Target, Brain } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";
import { Input } from "@/react-app/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/react-app/components/ui/select";
import { Slider } from "@/react-app/components/ui/slider";
import { targetAudiences, rewardTypes, simulateCampaignPerformance } from "@/react-app/data/brandData";

export function OfferCreation() {
  const [offerName, setOfferName] = useState("");
  const [audience, setAudience] = useState("");
  const [rewardType, setRewardType] = useState("");
  const [budget, setBudget] = useState([50000]);
  const [showPreview, setShowPreview] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const performance = audience && rewardType 
    ? simulateCampaignPerformance(audience, rewardType, budget[0])
    : null;

  const handleLaunch = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
    // Reset form
    setOfferName("");
    setAudience("");
    setRewardType("");
    setBudget([50000]);
    setShowPreview(false);
  };

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <Rocket className="w-5 h-5 text-neon-purple" />
        <h3 className="text-lg font-semibold">Create AI Campaign</h3>
      </div>
      
      {/* Success Toast */}
      {showSuccess && (
        <div className="mb-4 p-4 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center gap-3 animate-in slide-in-from-top">
          <Sparkles className="w-5 h-5 text-green-400" />
          <span className="text-green-400 font-medium">AI Campaign Created Successfully!</span>
        </div>
      )}
      
      <div className="space-y-4">
        {/* Offer Name */}
        <div>
          <label className="text-sm text-muted-foreground mb-2 block">Campaign Name</label>
          <Input 
            placeholder="e.g., Summer VIP Exclusive"
            value={offerName}
            onChange={(e) => setOfferName(e.target.value)}
            className="bg-background/50"
          />
        </div>
        
        {/* Target Audience */}
        <div>
          <label className="text-sm text-muted-foreground mb-2 block">Target Audience</label>
          <Select value={audience} onValueChange={(val) => { setAudience(val); setShowPreview(true); }}>
            <SelectTrigger className="bg-background/50">
              <SelectValue placeholder="Select audience segment" />
            </SelectTrigger>
            <SelectContent>
              {targetAudiences.map((aud) => (
                <SelectItem key={aud.value} value={aud.value}>{aud.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        {/* Reward Type */}
        <div>
          <label className="text-sm text-muted-foreground mb-2 block">Reward Type</label>
          <Select value={rewardType} onValueChange={(val) => { setRewardType(val); setShowPreview(true); }}>
            <SelectTrigger className="bg-background/50">
              <SelectValue placeholder="Select reward type" />
            </SelectTrigger>
            <SelectContent>
              {rewardTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        {/* Budget Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-muted-foreground">Budget Allocation</label>
            <span className="text-sm font-medium">₹{budget[0].toLocaleString()}</span>
          </div>
          <Slider 
            value={budget} 
            onValueChange={setBudget}
            min={10000}
            max={200000}
            step={5000}
            className="py-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>₹10K</span>
            <span>₹2L</span>
          </div>
        </div>
        
        {/* Performance Preview */}
        {showPreview && performance && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 border border-neon-cyan/20">
            <div className="flex items-center gap-2 mb-3">
              <Brain className="w-4 h-4 text-neon-cyan" />
              <span className="text-sm font-medium">AI Performance Prediction</span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-muted-foreground">Engagement Boost</div>
                <div className="text-lg font-bold text-green-400">+{performance.engagementBoost}%</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Retention Lift</div>
                <div className="text-lg font-bold text-neon-cyan">+{performance.retentionLift}%</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Projected Revenue</div>
                <div className="text-lg font-bold text-neon-purple">₹{(performance.projectedRevenue / 1000).toFixed(0)}K</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">AI Confidence</div>
                <div className="text-lg font-bold">{performance.aiConfidence}%</div>
              </div>
            </div>
          </div>
        )}
        
        {/* Launch Button */}
        <Button 
          className="w-full bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90"
          disabled={!offerName || !audience || !rewardType}
          onClick={handleLaunch}
        >
          <Rocket className="w-4 h-4 mr-2" />
          Launch Campaign
        </Button>
      </div>
    </div>
  );
}
