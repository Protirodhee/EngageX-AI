// Dummy customer data for NeuroLedger Labs

export interface Activity {
  id: string;
  type: 'purchase' | 'review' | 'event' | 'login';
  title: string;
  description: string;
  date: string;
  icon: string;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  aiConfidence: number;
  expiresIn?: number; // hours
  reason: string;
  triggerType: 'purchase' | 'inactivity' | 'review' | 'loyalty';
  behaviorFactors: string[];
  riskLevel: 'low' | 'medium' | 'high';
  valueScore: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
}

export interface AIFeedEvent {
  id: string;
  message: string;
  timestamp: string;
  type: 'detection' | 'reward' | 'achievement' | 'upgrade';
}

export const userData = {
  name: "Anuj Sharma",
  email: "anuj.sharma@email.com",
  avatar: "AS",
  reputationScore: 820,
  tier: "Gold" as const,
  tierProgress: 72,
  pointsBalance: 4850,
  pointsToNextTier: 1150,
  memberSince: "2023-06-15",
  isVIP: true,
  lastActive: "2024-01-15",
  daysInactive: 3,
};

export const tiers = [
  { name: "Bronze", minPoints: 0, color: "from-amber-600 to-amber-800" },
  { name: "Silver", minPoints: 2000, color: "from-gray-300 to-gray-500" },
  { name: "Gold", minPoints: 4000, color: "from-yellow-400 to-amber-500" },
  { name: "Platinum", minPoints: 6000, color: "from-cyan-300 to-blue-400" },
];

export const activities: Activity[] = [
  { id: "1", type: "purchase", title: "Nike Air Max", description: "Purchased sneakers", date: "2024-01-12", icon: "👟" },
  { id: "2", type: "purchase", title: "Adidas Ultra Boost", description: "Purchased sneakers", date: "2024-01-08", icon: "👟" },
  { id: "3", type: "review", title: "Product Review", description: "Reviewed Nike Air Max", date: "2024-01-10", icon: "⭐" },
  { id: "4", type: "purchase", title: "Concert Ticket", description: "Event booking", date: "2024-01-05", icon: "🎫" },
  { id: "5", type: "purchase", title: "Puma RS-X", description: "Purchased sneakers", date: "2024-01-02", icon: "👟" },
  { id: "6", type: "event", title: "Fashion Week", description: "Attended event", date: "2023-12-28", icon: "🎪" },
  { id: "7", type: "login", title: "Daily Login", description: "Streak bonus earned", date: "2024-01-15", icon: "✨" },
];

export const purchaseStats = {
  shoes: 3,
  events: 2,
  other: 1,
  totalPurchases: 6,
  reviewsWritten: 1,
};

export const spendingData = {
  categories: [
    { name: "Shoes", percentage: 60, amount: 12500 },
    { name: "Events", percentage: 25, amount: 5200 },
    { name: "Other", percentage: 15, amount: 3100 },
  ],
  monthlyTrend: [
    { month: "Sep", amount: 2100 },
    { month: "Oct", amount: 3400 },
    { month: "Nov", amount: 4200 },
    { month: "Dec", amount: 5800 },
    { month: "Jan", amount: 5300 },
  ],
};

export const badges: Badge[] = [
  { id: "1", name: "First Purchase", description: "Made your first purchase", icon: "🛒", earned: true, earnedDate: "2023-06-20" },
  { id: "2", name: "Review Master", description: "Written 1+ reviews", icon: "📝", earned: true, earnedDate: "2024-01-10" },
  { id: "3", name: "Event Explorer", description: "Attended 2+ events", icon: "🎭", earned: true, earnedDate: "2024-01-05" },
  { id: "4", name: "Early Supporter", description: "Joined in first 1000 users", icon: "🌟", earned: true, earnedDate: "2023-06-15" },
  { id: "5", name: "VIP Status", description: "Reputation score above 800", icon: "💎", earned: true, earnedDate: "2024-01-01" },
  { id: "6", name: "Spending Streak", description: "5 purchases in a month", icon: "🔥", earned: false },
  { id: "7", name: "Social Butterfly", description: "Referred 3 friends", icon: "🦋", earned: false },
];

export const weeklyChallenge = {
  title: "Weekly Power Challenge",
  description: "Complete 2 purchases this week to unlock bonus reward",
  progress: 1,
  target: 2,
  reward: "500 bonus points + Mystery Box",
  endsIn: 96, // hours
};

export const aiInsights = {
  engagementTrend: "up" as const,
  engagementChange: 23,
  predictedNextAction: "Likely to purchase sneakers in 5 days",
  loyaltyGrowthSuggestion: "Write 1 more review to reach Platinum faster",
  forecastScore: 87,
  transparencyScore: 92,
};

export const aiFeedEvents: AIFeedEvent[] = [
  { id: "1", message: "AI detected high purchase intent", timestamp: "2 min ago", type: "detection" },
  { id: "2", message: "Sneaker Early Access reward issued", timestamp: "15 min ago", type: "reward" },
  { id: "3", message: "VIP Badge unlocked!", timestamp: "1 hour ago", type: "achievement" },
  { id: "4", message: "Upgraded to Gold tier", timestamp: "2 hours ago", type: "upgrade" },
  { id: "5", message: "AI analyzed behavior patterns", timestamp: "3 hours ago", type: "detection" },
  { id: "6", message: "Bonus Reputation Reward queued", timestamp: "5 hours ago", type: "reward" },
];

// AI Reward Generation Logic
export function generatePersonalizedRewards(isAIMode: boolean): Reward[] {
  if (!isAIMode) {
    // Generic rewards when AI is off
    return [
      {
        id: "generic-1",
        title: "10% Off Next Purchase",
        description: "Standard discount for all customers",
        aiConfidence: 0,
        reason: "Standard promotional offer",
        triggerType: "purchase",
        behaviorFactors: ["Standard offer"],
        riskLevel: "low",
        valueScore: 50,
      },
      {
        id: "generic-2",
        title: "Free Shipping",
        description: "Free shipping on orders over ₹500",
        aiConfidence: 0,
        reason: "Available to all customers",
        triggerType: "purchase",
        behaviorFactors: ["Standard offer"],
        riskLevel: "low",
        valueScore: 40,
      },
    ];
  }

  const rewards: Reward[] = [];

  // Rule: Shoes purchased > 2 → Sneaker Early Access
  if (purchaseStats.shoes > 2) {
    rewards.push({
      id: "sneaker-access",
      title: "Sneaker Early Access",
      description: "Get exclusive early access to new sneaker drops before anyone else",
      aiConfidence: 94,
      expiresIn: 48,
      reason: "You purchased shoes multiple times, so you qualify for early sneaker drops.",
      triggerType: "purchase",
      behaviorFactors: [
        `${purchaseStats.shoes} shoe purchases detected`,
        "High affinity for footwear category",
        "Premium brand preference identified",
      ],
      riskLevel: "low",
      valueScore: 92,
    });
  }

  // Rule: Review written → Bonus Reputation Reward
  if (purchaseStats.reviewsWritten > 0) {
    rewards.push({
      id: "review-bonus",
      title: "Bonus Reputation Reward",
      description: "Earn 200 bonus reputation points for being an active reviewer",
      aiConfidence: 87,
      reason: "Your reviews help the community. Here's a thank you bonus!",
      triggerType: "review",
      behaviorFactors: [
        `${purchaseStats.reviewsWritten} review(s) written`,
        "Quality feedback contributor",
        "Community engagement detected",
      ],
      riskLevel: "low",
      valueScore: 78,
    });
  }

  // Rule: Inactive > 7 days → Comeback Discount
  if (userData.daysInactive > 7) {
    rewards.push({
      id: "comeback-discount",
      title: "Comeback Discount",
      description: "We miss you! Get 25% off your next purchase",
      aiConfidence: 76,
      expiresIn: 72,
      reason: "You've been away for a while. This exclusive discount welcomes you back!",
      triggerType: "inactivity",
      behaviorFactors: [
        `${userData.daysInactive} days since last activity`,
        "Churn risk identified",
        "Re-engagement campaign triggered",
      ],
      riskLevel: "medium",
      valueScore: 85,
    });
  }

  // Always show VIP exclusive for VIP users
  if (userData.isVIP) {
    rewards.push({
      id: "vip-exclusive",
      title: "VIP Exclusive Experience",
      description: "Invitation to private shopping event with 40% discount",
      aiConfidence: 91,
      expiresIn: 168,
      reason: "Your VIP status unlocks this exclusive invitation.",
      triggerType: "loyalty",
      behaviorFactors: [
        `Reputation score: ${userData.reputationScore}`,
        "VIP threshold exceeded",
        "High lifetime value customer",
      ],
      riskLevel: "low",
      valueScore: 95,
    });
  }

  return rewards;
}
