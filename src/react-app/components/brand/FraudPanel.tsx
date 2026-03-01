import { Shield, AlertTriangle, FileWarning, Lock } from "lucide-react";
import { fraudMetrics } from "@/react-app/data/brandData";

export function FraudPanel() {
  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-5 h-5 text-blue-400" />
        <h3 className="font-semibold">Fraud & Security Monitor</h3>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <MetricCard 
          icon={<AlertTriangle className="w-4 h-4" />}
          label="Suspicious Activity"
          value={fraudMetrics.suspiciousActivityScore}
          unit="/100"
          status="good"
        />
        <MetricCard 
          icon={<FileWarning className="w-4 h-4" />}
          label="Fake Reviews"
          value={fraudMetrics.fakeReviewDetection}
          unit="%"
          status="good"
        />
        <MetricCard 
          icon={<AlertTriangle className="w-4 h-4" />}
          label="Reward Abuse"
          value={fraudMetrics.rewardAbuseRisk}
          unit="/100"
          status="good"
        />
        <MetricCard 
          icon={<Lock className="w-4 h-4" />}
          label="System Integrity"
          value={fraudMetrics.systemIntegrityScore}
          unit="%"
          status="excellent"
        />
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value, unit, status }: {
  icon: React.ReactNode;
  label: string;
  value: number;
  unit: string;
  status: 'excellent' | 'good' | 'warning' | 'danger';
}) {
  const statusColors = {
    excellent: "text-green-400 bg-green-500/10 border-green-500/20",
    good: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    warning: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
    danger: "text-red-400 bg-red-500/10 border-red-500/20",
  };

  return (
    <div className={`p-3 rounded-xl border ${statusColors[status]}`}>
      <div className="flex items-center gap-2 mb-2 text-muted-foreground">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <div className={`text-xl font-bold ${statusColors[status].split(' ')[0]}`}>
        {value}{unit}
      </div>
    </div>
  );
}
