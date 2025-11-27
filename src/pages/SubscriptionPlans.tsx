import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { Check, Star, Crown } from "lucide-react";

const SubscriptionPlans = () => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly' | null>(null);
  const navigate = useNavigate();

  const plans = {
    monthly: {
      name: "Monthly Plan",
      price: "$49",
      period: "/month",
      description: "Perfect for getting started with real estate investing",
      features: [
        "Access to curated property listings",
        "Basic financial analysis tools",
        "Monthly market reports",
        "Email support",
        "Mobile app access",
        "Community forum access"
      ]
    },
    yearly: {
      name: "Yearly Plan",
      price: "$490",
      period: "/year",
      originalPrice: "$588",
      description: "Best value for serious real estate investors",
      features: [
        "All Monthly Plan features",
        "Advanced IPPA & IPRA analyzers",
        "Priority email & phone support",
        "Exclusive webinars & training",
        "Early access to premium properties",
        "Personal investment advisor consultation",
        "Advanced portfolio tracking",
        "Tax optimization guides"
      ]
    }
  };

  const handleSelectPlan = (planType: 'monthly' | 'yearly') => {
    setSelectedPlan(planType);
    navigate("/checkout", { state: { plan: planType, planDetails: plans[planType] } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-secondary/95 to-primary/20">
      {/* Navigation */}
      <nav className="bg-secondary/80 backdrop-blur-lg border-b px-6 py-4 border-white/10 sticky top-0 z-50">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <img src="/lovable-uploads/ae7e5785-6708-44b5-adfd-34162ce7eac0.png" alt="Cashflow Properties" className="h-12 w-auto" />
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <Badge className="bg-gold/20 text-gold border-gold/40 px-4 py-2 text-sm font-medium">
              <Star className="w-4 h-4 mr-2 inline" />
              Limited Time Offer - 7-Day Free Trial
            </Badge>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 bg-gradient-to-r from-white via-white to-gold/80 bg-clip-text text-transparent">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Unlock premium real estate insights and tools to accelerate your investment journey
          </p>
        </div>

        {/* Plans */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Monthly Plan */}
          <Card className="relative bg-gradient-to-br from-white/10 to-white/5 border-white/20 backdrop-blur-sm hover:shadow-2xl hover:shadow-gold/10 transition-all duration-500 hover:scale-[1.02] overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader className="text-center pb-8 relative">
              <div className="inline-block mx-auto mb-4 p-3 rounded-full bg-white/10">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold text-white mb-4">Monthly Plan</CardTitle>
              <div className="mb-4">
                <span className="text-5xl font-bold text-white">$49</span>
                <span className="text-gray-300 text-lg">/month</span>
              </div>
              <CardDescription className="text-gray-300 text-base">
                Perfect for getting started with real estate investing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 relative">
              <div className="space-y-4">
                {plans.monthly.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 group/item">
                    <div className="mt-0.5 p-1 rounded-full bg-gold/20">
                      <Check className="w-4 h-4 text-gold" />
                    </div>
                    <span className="text-gray-200 text-base">{feature}</span>
                  </div>
                ))}
              </div>
              <Button 
                onClick={() => handleSelectPlan('monthly')}
                variant="outline" 
                className="w-full h-14 text-lg border-2 border-white/30 text-white hover:bg-white hover:text-secondary font-semibold transition-all duration-300"
              >
                Start Free Trial
              </Button>
            </CardContent>
          </Card>

          {/* Yearly Plan */}
          <Card className="relative bg-gradient-to-br from-gold/20 via-gold/10 to-white/5 border-2 border-gold/50 backdrop-blur-sm shadow-2xl shadow-gold/20 hover:shadow-gold/30 transition-all duration-500 hover:scale-[1.02] overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-10">
              <Badge className="bg-gradient-to-r from-gold via-gold to-yellow-600 text-black px-6 py-2 font-bold text-sm shadow-lg">
                <Crown className="w-4 h-4 mr-2 inline" />
                MOST POPULAR - SAVE 17%
              </Badge>
            </div>
            <CardHeader className="text-center pb-8 pt-10 relative">
              <div className="inline-block mx-auto mb-4 p-3 rounded-full bg-gold/20">
                <Crown className="w-8 h-8 text-gold" />
              </div>
              <CardTitle className="text-3xl font-bold text-white mb-4">Yearly Plan</CardTitle>
              <div className="mb-2">
                <span className="text-5xl font-bold text-gold">$490</span>
                <span className="text-gray-200 text-lg">/year</span>
              </div>
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="text-lg text-gray-400 line-through">$588/year</span>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  Save $98
                </Badge>
              </div>
              <CardDescription className="text-gray-200 text-base font-medium">
                Best value for serious real estate investors
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 relative">
              <div className="space-y-4">
                {plans.yearly.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 group/item">
                    <div className="mt-0.5 p-1 rounded-full bg-gold/30">
                      <Check className="w-4 h-4 text-gold" />
                    </div>
                    <span className="text-gray-100 text-base font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              <Button 
                onClick={() => handleSelectPlan('yearly')}
                variant="gold" 
                className="w-full h-14 text-lg font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                Start Free Trial
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Trust Section */}
        <div className="mt-16 text-center">
          <div className="flex flex-wrap justify-center gap-8 items-center text-gray-400">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-gold" />
              <span>Cancel Anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-gold" />
              <span>No Hidden Fees</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-gold" />
              <span>Secure Payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlans;
