import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Building2, TrendingUp, Shield, Users, ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="bg-gray-light">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img src="/lovable-uploads/92d09af7-1afa-463d-ac93-51324f863c18.png" alt="Cashflow Properties" className="h-10 w-auto" />
              <h1 className="text-xl font-bold text-black">Cashflow Properties</h1>
            </div>
            <div className="hidden sm:flex items-center space-x-4">
              <Link to="/login">
                <Button variant="ghost" className="text-black hover:text-gold">
                  Sign In
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="gold">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="flex justify-center">
              <img src="/lovable-uploads/92d09af7-1afa-463d-ac93-51324f863c18.png" alt="Cashflow Properties" className="h-20 w-auto object-contain max-xl:h-16" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-black">
              Smart Real Estate
              <span className="block text-gold">Investment Platform</span>
            </h1>
            <p className="text-xl text-gray-medium max-w-3xl mx-auto">
              Evaluate property values, analyze market trends, and make data-driven investment decisions 
              with our comprehensive real estate platform designed for serious investors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button variant="gold" size="lg" className="w-full sm:w-auto px-8">
                  Start Investing Today
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="gold-outline" size="lg" className="w-full sm:w-auto px-8">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-medium max-w-2xl mx-auto">
              Comprehensive tools and insights for modern real estate investors
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-black">Market Analysis</h3>
                <p className="text-gray-medium">
                  Real-time market data and trend analysis to identify the best investment opportunities
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-black">Property Evaluation</h3>
                <p className="text-gray-medium">
                  Advanced algorithms to evaluate property values and potential returns accurately
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-black">Expert Guidance</h3>
                <p className="text-gray-medium">
                  Connect with industry experts and get personalized investment strategies
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to Transform Your Investment Strategy?
          </h2>
          <p className="text-xl text-gray-light">
            Join thousands of successful investors who trust Cashflow Properties
          </p>
          <Link to="/signup">
            <Button variant="gold" size="lg" className="px-8">
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
