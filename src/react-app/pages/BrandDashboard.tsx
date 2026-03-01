import { Link } from "react-router";
import { Brain, ArrowLeft, LogOut, Bell, Settings } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";
import { KPICards } from "@/react-app/components/brand/KPICards";
import { LoyaltyFunnel } from "@/react-app/components/brand/LoyaltyFunnel";
import { RetentionChart, EngagementChart, RewardRedemptionChart, CampaignComparisonChart } from "@/react-app/components/brand/AnalyticsCharts";
import { SegmentationPanel } from "@/react-app/components/brand/SegmentationPanel";
import { ChurnRiskPanel } from "@/react-app/components/brand/ChurnRiskPanel";
import { OfferCreation } from "@/react-app/components/brand/OfferCreation";
import { ROISimulator } from "@/react-app/components/brand/ROISimulator";
import { FraudPanel } from "@/react-app/components/brand/FraudPanel";
import { InvestorMetrics } from "@/react-app/components/brand/InvestorMetrics";
import { BrandActivityFeed } from "@/react-app/components/brand/BrandActivityFeed";

function DashboardNav() {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-border/50">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
              <Brain className="w-4 h-4 text-background" />
            </div>
            <div>
              <span className="font-semibold hidden sm:inline">NeuroLedger</span>
              <span className="text-xs text-muted-foreground ml-2 hidden md:inline">Brand Admin</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
          </Button>
          <Button variant="ghost" size="icon">
            <Settings className="w-5 h-5" />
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

export default function BrandDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Background Effects */}
      <div className="fixed inset-0 gradient-mesh opacity-30 pointer-events-none" />
      <div className="fixed top-0 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl pointer-events-none" />
      
      <DashboardNav />
      
      <main className="relative max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            Brand <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">Intelligence Hub</span>
          </h1>
          <p className="text-muted-foreground">AI-powered analytics and campaign management</p>
        </div>

        {/* KPI Overview */}
        <section className="mb-6">
          <KPICards />
        </section>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Analytics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Funnel */}
            <LoyaltyFunnel />
            
            {/* Charts Row */}
            <div className="grid md:grid-cols-2 gap-6">
              <RetentionChart />
              <EngagementChart />
            </div>
            
            {/* More Charts */}
            <div className="grid md:grid-cols-2 gap-6">
              <RewardRedemptionChart />
              <CampaignComparisonChart />
            </div>
            
            {/* Segmentation */}
            <SegmentationPanel />
            
            {/* Churn Risk */}
            <ChurnRiskPanel />
          </div>

          {/* Right Column - Actions & Tools */}
          <div className="space-y-6">
            {/* Campaign Creation */}
            <OfferCreation />
            
            {/* ROI Simulator */}
            <ROISimulator />
            
            {/* Fraud Monitor */}
            <FraudPanel />
            
            {/* Investor Metrics */}
            <InvestorMetrics />
            
            {/* Live Feed */}
            <BrandActivityFeed />
          </div>
        </div>
      </main>
    </div>
  );
}
