import { Link } from "react-router";
import { Brain, ArrowLeft, LogOut, Bell } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";
import { ProfileCard } from "@/react-app/components/customer/ProfileCard";
import { ActivityHistory } from "@/react-app/components/customer/ActivityHistory";
import { RewardsSection } from "@/react-app/components/customer/RewardsSection";
import { AIInsightsCard } from "@/react-app/components/customer/AIInsights";
import { BadgesSection } from "@/react-app/components/customer/BadgesSection";
import { WeeklyChallenge } from "@/react-app/components/customer/WeeklyChallenge";
import { ActivityFeed } from "@/react-app/components/customer/ActivityFeed";
import { SpendingInsights } from "@/react-app/components/customer/SpendingInsights";

function DashboardNav() {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
              <Brain className="w-4 h-4 text-background" />
            </div>
            <span className="font-semibold hidden sm:inline">NeuroLedger</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-neon-cyan" />
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link to="/">
              <LogOut className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}

export default function CustomerDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Background Effects */}
      <div className="fixed inset-0 gradient-mesh opacity-50 pointer-events-none" />
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl pointer-events-none" />
      
      <DashboardNav />
      
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            Welcome back, <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">Anuj</span>
          </h1>
          <p className="text-muted-foreground">Your AI-powered loyalty dashboard</p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Card */}
            <ProfileCard />
            
            {/* Rewards Section */}
            <RewardsSection />
            
            {/* Achievements */}
            <BadgesSection />
            
            {/* Activity History & Spending Row */}
            <div className="grid md:grid-cols-2 gap-6">
              <ActivityHistory />
              <SpendingInsights />
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* AI Insights */}
            <AIInsightsCard />
            
            {/* Weekly Challenge */}
            <WeeklyChallenge />
            
            {/* Live Activity Feed */}
            <ActivityFeed />
          </div>
        </div>
      </main>
    </div>
  );
}
