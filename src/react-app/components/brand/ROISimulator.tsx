import { useState } from "react";
import { Calculator, TrendingUp, DollarSign, PiggyBank } from "lucide-react";
import { Slider } from "@/react-app/components/ui/slider";
import { calculateROI } from "@/react-app/data/brandData";

export function ROISimulator() {
  const [retention, setRetention] = useState([10]);
  const roi = calculateROI(retention[0]);

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <Calculator className="w-5 h-5 text-green-400" />
        <h3 className="text-lg font-semibold">ROI Simulator</h3>
      </div>
      
      {/* Slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm text-muted-foreground">Retention Increase</label>
          <span className="text-xl font-bold text-neon-cyan">+{retention[0]}%</span>
        </div>
        <Slider 
          value={retention} 
          onValueChange={setRetention}
          min={1}
          max={30}
          step={1}
          className="py-2"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>1%</span>
          <span>30%</span>
        </div>
      </div>
      
      {/* Results */}
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-background" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Revenue Growth</div>
              <div className="text-xl font-bold text-green-400">
                +₹{(roi.revenueGrowth / 100000).toFixed(1)}L
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-4 rounded-xl bg-gradient-to-r from-neon-cyan/10 to-blue-500/10 border border-neon-cyan/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-blue-500 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-background" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">LTV Increase (per user)</div>
              <div className="text-xl font-bold text-neon-cyan">
                +₹{roi.ltvIncrease.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-4 rounded-xl bg-gradient-to-r from-neon-purple/10 to-pink-500/10 border border-neon-purple/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-pink-500 flex items-center justify-center">
              <PiggyBank className="w-5 h-5 text-background" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Cost Savings</div>
              <div className="text-xl font-bold text-neon-purple">
                ₹{(roi.costSavings / 100000).toFixed(1)}L
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
