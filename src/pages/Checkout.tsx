import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Lock, CreditCard, Calendar, User } from "lucide-react";

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { plan, planDetails } = location.state || {};

  const [formData, setFormData] = useState({
    cardNumber: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
    cardName: "",
    billingAddress: "",
    city: "",
    state: "",
    zipCode: "",
    country: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Format card number with spaces
    if (name === 'cardNumber') {
      const formattedValue = value.replace(/\s/g, '').match(/.{1,4}/g)?.join(' ') || '';
      if (formattedValue.length <= 19) { // 16 digits + 3 spaces
        setFormData({ ...formData, [name]: formattedValue });
      }
      return;
    }
    
    // Limit CVV to 4 digits
    if (name === 'cvv' && value.length > 4) return;
    
    setFormData({ ...formData, [name]: value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Store subscription data and navigate to success
    const subscriptionData = {
      plan,
      planDetails,
      startDate: new Date().toISOString(),
      trialEnds: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'trial'
    };
    localStorage.setItem("userSubscription", JSON.stringify(subscriptionData));
    navigate("/properties-subscriber");
  };

  if (!plan || !planDetails) {
    navigate("/subscription-plans");
    return null;
  }

  const months = [
    "01", "02", "03", "04", "05", "06",
    "07", "08", "09", "10", "11", "12"
  ];

  const years = Array.from({ length: 10 }, (_, i) => 
    (new Date().getFullYear() + i).toString()
  );

  return (
    <div className="min-h-screen bg-secondary">
      {/* Navigation */}
      <nav className="bg-secondary border-b px-6 py-4 border-white/10 max-md:px-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 max-md:space-x-2">
            <Button
              variant="ghost"
              onClick={() => navigate("/subscription-plans")}
              className="text-white hover:text-gray-200 p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <img src="/lovable-uploads/ae7e5785-6708-44b5-adfd-34162ce7eac0.png" alt="Cashflow Properties" className="h-12 w-auto object-contain max-md:h-10" />
          </div>
          <div className="flex items-center gap-2 text-gray-300 max-md:gap-1.5">
            <Lock className="w-4 h-4" />
            <span className="text-sm max-md:text-xs">Secure Checkout</span>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8 max-md:gap-4">
          {/* Order Summary */}
          <div className="lg:order-2">
            <Card className="bg-white/5 border-white/20 sticky top-8">
              <CardHeader className="max-md:p-4">
                <CardTitle className="text-white max-md:text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="max-md:p-4 space-y-4 max-md:pt-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-white">{planDetails.name}</h3>
                    <p className="text-sm text-gray-300">{planDetails.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-gold">{planDetails.price}</div>
                    <div className="text-sm text-gray-300">{planDetails.period}</div>
                  </div>
                </div>
                
                <Separator className="bg-white/20" />
                
                <div className="bg-gold/10 border border-gold/20 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gold font-medium">7-Day Free Trial</span>
                    <span className="text-gold font-bold">$0.00</span>
                  </div>
                  <p className="text-xs text-gray-300">
                    You won't be charged until your trial ends on {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  </p>
                </div>

                <Separator className="bg-white/20" />
                
                <div className="flex justify-between items-center text-lg font-bold">
                  <span className="text-white font-semibold">Due Today</span>
                  <span className="text-gold">$0.00</span>
                </div>
                
                <div className="text-xs text-gray-300">
                  After your free trial, you'll be charged {planDetails.price}{planDetails.period}. 
                  Cancel anytime before your trial ends to avoid charges.
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Form */}
          <div className="lg:order-1">
            <Card className="bg-white/5 border-white/20">
              <CardHeader className="max-md:p-4">
                <CardTitle className="text-white flex items-center gap-2 max-md:text-lg">
                  <CreditCard className="w-5 h-5" />
                  Payment Information
                </CardTitle>
                <CardDescription className="text-gray-300 ">
                  Enter your payment details to start your free trial
                </CardDescription>
              </CardHeader>
              <CardContent className="max-md:p-4 max-md:pt-0">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="bg-gold/10 border border-gold/30 rounded-lg p-4 mb-6">
                    <p className="text-sm text-gray-300 text-center">
                      💳 Your card will be charged {planDetails.price}{planDetails.period} after the 7-day trial ends. Cancel anytime from My Subscriptions.
                    </p>
                  </div>

                  {/* Card Number */}
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber" className="text-gray-200 flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      Card Number
                    </Label>
                    <Input
                      id="cardNumber"
                      name="cardNumber"
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-500"
                    />
                  </div>

                  {/* Card Name */}
                  <div className="space-y-2">
                    <Label htmlFor="cardName" className="text-gray-200 flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Cardholder Name
                    </Label>
                    <Input
                      id="cardName"
                      name="cardName"
                      type="text"
                      placeholder="John Doe"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-500"
                    />
                  </div>

                  {/* Expiry and CVV */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiryMonth" className="text-gray-200 text-sm">
                        Month
                      </Label>
                      <Select
                        value={formData.expiryMonth}
                        onValueChange={(value) => handleSelectChange('expiryMonth', value)}
                        required
                      >
                        <SelectTrigger className="bg-white/10 border-white/20 text-white">
                          <SelectValue placeholder="MM" />
                        </SelectTrigger>
                        <SelectContent>
                          {months.map((month) => (
                            <SelectItem key={month} value={month}>
                              {month}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="expiryYear" className="text-gray-200 text-sm">
                        Year
                      </Label>
                      <Select
                        value={formData.expiryYear}
                        onValueChange={(value) => handleSelectChange('expiryYear', value)}
                        required
                      >
                        <SelectTrigger className="bg-white/10 border-white/20 text-white">
                          <SelectValue placeholder="YYYY" />
                        </SelectTrigger>
                        <SelectContent>
                          {years.map((year) => (
                            <SelectItem key={year} value={year}>
                              {year}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="cvv" className="text-gray-200 text-sm">
                        CVV
                      </Label>
                      <Input
                        id="cvv"
                        name="cvv"
                        type="text"
                        placeholder="123"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        maxLength={4}
                        required
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-500"
                      />
                    </div>
                  </div>

                  <Separator className="bg-white/20" />

                  <Button type="submit" variant="gold" className="w-full h-12 text-lg font-semibold max-md:text-sm">
                    Start 7-Day Free Trial
                  </Button>
                  
                  <div className="space-y-2 text-xs text-gray-300 text-center">
                    <p>
                      By clicking "Start 7-Day Free Trial", you agree to our Terms of Service and Privacy Policy.
                    </p>
                    <p className="text-gold">
                      ✓ Cancel anytime from My Subscriptions before trial ends to avoid charges
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
