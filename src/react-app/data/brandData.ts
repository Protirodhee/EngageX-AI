// Brand Dashboard dummy data for NeuroLedger Labs

export interface KPIMetric {
  id: string;
  label: string;
  value: number;
  unit: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  icon: string;
}

export interface FunnelStage {
  name: string;
  count: number;
  percentage: number;
  dropOff: number;
}

export interface CustomerSegment {
  id: string;
  name: string;
  userCount: number;
  revenueImpact: number;
  engagementScore: number;
  color: string;
  description: string;
}

export interface ChurnRiskUser {
  id: string;
  name: string;
  email: string;
  riskLevel: 'low' | 'medium' | 'high';
  riskScore: number;
  lastActive: string;
  suggestedAction: string;
  lifetimeValue: number;
}

export interface CampaignMetrics {
  conversionRate: number;
  engagementRate: number;
  retentionImpact: number;
  roi: number;
}

export const kpiMetrics: KPIMetric[] = [
  { id: "total-users", label: "Total Users", value: 52847, unit: "", change: 12.5, trend: "up", icon: "👥" },
  { id: "active-users", label: "Active Users", value: 38291, unit: "", change: 8.3, trend: "up", icon: "🔥" },
  { id: "retention", label: "Retention Rate", value: 78.4, unit: "%", change: 5.2, trend: "up", icon: "📈" },
  { id: "churn-risk", label: "Churn Risk", value: 12.3, unit: "%", change: -2.1, trend: "down", icon: "⚠️" },
  { id: "active-rewards", label: "Active Rewards", value: 1247, unit: "", change: 23.4, trend: "up", icon: "🎁" },
  { id: "loyalty-health", label: "Loyalty Health", value: 87, unit: "/100", change: 4.8, trend: "up", icon: "💎" },
];

export const funnelStages: FunnelStage[] = [
  { name: "Users", count: 52847, percentage: 100, dropOff: 0 },
  { name: "Active", count: 38291, percentage: 72.4, dropOff: 27.6 },
  { name: "Engaged", count: 24856, percentage: 47.0, dropOff: 25.4 },
  { name: "Loyal", count: 15234, percentage: 28.8, dropOff: 18.2 },
  { name: "VIP", count: 4821, percentage: 9.1, dropOff: 19.7 },
];

export const retentionTrendData = [
  { month: "Aug", value: 68 },
  { month: "Sep", value: 71 },
  { month: "Oct", value: 69 },
  { month: "Nov", value: 74 },
  { month: "Dec", value: 76 },
  { month: "Jan", value: 78 },
];

export const engagementData = [
  { day: "Mon", value: 65 },
  { day: "Tue", value: 72 },
  { day: "Wed", value: 68 },
  { day: "Thu", value: 81 },
  { day: "Fri", value: 76 },
  { day: "Sat", value: 58 },
  { day: "Sun", value: 52 },
];

export const rewardRedemptionData = [
  { week: "W1", redeemed: 342, issued: 520 },
  { week: "W2", redeemed: 456, issued: 610 },
  { week: "W3", redeemed: 521, issued: 680 },
  { week: "W4", redeemed: 634, issued: 750 },
];

export const customerSegments: CustomerSegment[] = [
  { 
    id: "high-intent", 
    name: "High Intent Buyers", 
    userCount: 8542, 
    revenueImpact: 2850000, 
    engagementScore: 92,
    color: "from-green-400 to-emerald-500",
    description: "Users showing strong purchase signals"
  },
  { 
    id: "dormant", 
    name: "Dormant Users", 
    userCount: 12456, 
    revenueImpact: -1250000, 
    engagementScore: 18,
    color: "from-orange-400 to-red-500",
    description: "Inactive for 14+ days, re-engagement needed"
  },
  { 
    id: "reviewers", 
    name: "Review Influencers", 
    userCount: 3214, 
    revenueImpact: 890000, 
    engagementScore: 85,
    color: "from-blue-400 to-cyan-500",
    description: "Active reviewers driving community trust"
  },
  { 
    id: "vip", 
    name: "VIP Tier Customers", 
    userCount: 4821, 
    revenueImpact: 4200000, 
    engagementScore: 96,
    color: "from-yellow-400 to-amber-500",
    description: "Top 10% by lifetime value"
  },
  { 
    id: "churn-risk", 
    name: "Churn Risk Users", 
    userCount: 6482, 
    revenueImpact: -1850000, 
    engagementScore: 24,
    color: "from-red-400 to-pink-500",
    description: "High probability of leaving in 30 days"
  },
];

export const churnRiskUsers: ChurnRiskUser[] = [
  { id: "1", name: "Priya Verma", email: "priya.v@email.com", riskLevel: "high", riskScore: 89, lastActive: "2024-01-02", suggestedAction: "Offer 30% comeback discount", lifetimeValue: 45000 },
  { id: "2", name: "Rahul Singh", email: "rahul.s@email.com", riskLevel: "high", riskScore: 82, lastActive: "2024-01-05", suggestedAction: "Send exclusive VIP preview", lifetimeValue: 38000 },
  { id: "3", name: "Neha Gupta", email: "neha.g@email.com", riskLevel: "medium", riskScore: 65, lastActive: "2024-01-08", suggestedAction: "Trigger re-engagement email", lifetimeValue: 28000 },
  { id: "4", name: "Amit Kumar", email: "amit.k@email.com", riskLevel: "medium", riskScore: 58, lastActive: "2024-01-10", suggestedAction: "Offer loyalty bonus points", lifetimeValue: 22000 },
  { id: "5", name: "Sneha Patel", email: "sneha.p@email.com", riskLevel: "low", riskScore: 35, lastActive: "2024-01-12", suggestedAction: "Monitor engagement", lifetimeValue: 18000 },
];

export const campaignComparison = {
  generic: { conversionRate: 3.2, engagementRate: 12.5, retentionImpact: 4.8, roi: 120 },
  aiTargeted: { conversionRate: 8.7, engagementRate: 34.2, retentionImpact: 15.6, roi: 340 },
};

export const fraudMetrics = {
  suspiciousActivityScore: 8,
  fakeReviewDetection: 2.4,
  rewardAbuseRisk: 5,
  systemIntegrityScore: 96,
};

export const investorMetrics = {
  cacReduction: 32,
  ltvIncrease: 47,
  loyaltyROI: 285,
  aiOptimizationEfficiency: 94,
  monthlyRecurringRevenue: 12500000,
  customerGrowthRate: 18.5,
};

export const brandActivityFeed = [
  { id: "1", message: "AI flagged 12 users as churn risk", timestamp: "1 min ago", type: "alert" },
  { id: "2", message: "Comeback campaign deployed to 856 users", timestamp: "5 min ago", type: "campaign" },
  { id: "3", message: "VIP tier upgraded for 23 customers", timestamp: "12 min ago", type: "upgrade" },
  { id: "4", message: "Revenue forecast updated: +₹2.4L projected", timestamp: "25 min ago", type: "insight" },
  { id: "5", message: "New segment detected: Weekend Shoppers", timestamp: "1 hour ago", type: "segment" },
  { id: "6", message: "AI optimized reward distribution", timestamp: "2 hours ago", type: "optimization" },
  { id: "7", message: "Fraud attempt blocked: 3 suspicious accounts", timestamp: "3 hours ago", type: "security" },
];

export const targetAudiences = [
  { value: "high-spenders", label: "High Spenders" },
  { value: "inactive", label: "Inactive Users" },
  { value: "reviewers", label: "Reviewers" },
  { value: "vip", label: "VIP Customers" },
  { value: "new-users", label: "New Users" },
];

export const rewardTypes = [
  { value: "discount", label: "Discount" },
  { value: "experience", label: "Experience" },
  { value: "exclusive-drop", label: "Exclusive Drop" },
  { value: "points-bonus", label: "Points Bonus" },
  { value: "free-shipping", label: "Free Shipping" },
];

// ROI Calculator
export function calculateROI(retentionIncrease: number) {
  const baseRevenue = 12500000; // ₹1.25 Cr monthly
  const avgLTV = 15000;
  const avgCAC = 2500;
  
  const revenueGrowth = baseRevenue * (retentionIncrease / 100) * 1.5;
  const ltvIncrease = avgLTV * (retentionIncrease / 100) * 0.8;
  const costSavings = avgCAC * (retentionIncrease / 100) * 0.6 * 1000;
  
  return {
    revenueGrowth: Math.round(revenueGrowth),
    ltvIncrease: Math.round(ltvIncrease),
    costSavings: Math.round(costSavings),
  };
}

// Campaign Performance Simulator
export function simulateCampaignPerformance(audience: string, rewardType: string, budget: number) {
  const audienceMultipliers: Record<string, number> = {
    "high-spenders": 1.4,
    "inactive": 0.8,
    "reviewers": 1.2,
    "vip": 1.5,
    "new-users": 1.0,
  };
  
  const rewardMultipliers: Record<string, number> = {
    "discount": 1.0,
    "experience": 1.3,
    "exclusive-drop": 1.5,
    "points-bonus": 0.9,
    "free-shipping": 1.1,
  };
  
  const baseEngagement = 15;
  const baseRetention = 8;
  const baseRevenue = budget * 3;
  
  const audienceMult = audienceMultipliers[audience] || 1;
  const rewardMult = rewardMultipliers[rewardType] || 1;
  
  return {
    engagementBoost: Math.round(baseEngagement * audienceMult * rewardMult),
    retentionLift: Math.round(baseRetention * audienceMult * rewardMult * 10) / 10,
    projectedRevenue: Math.round(baseRevenue * audienceMult * rewardMult),
    aiConfidence: Math.min(95, Math.round(70 + (budget / 10000) * audienceMult * 10)),
  };
}
