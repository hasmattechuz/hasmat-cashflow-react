import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import { Calendar, Download, ArrowUpDown } from "lucide-react";

const MySubscriptionSubscriber = () => {
  const [showPlanChange, setShowPlanChange] = useState(false);
  
  // Mock subscription data
  const subscription = {
    planName: "Yearly Plan",
    planType: "yearly",
    nextRenewal: "March 15, 2024",
    status: "active",
    price: "$490/year"
  };

  // Mock transaction history
  const transactions = [
    {
      id: "TXN-2024-001",
      planType: "Yearly Plan",
      date: "March 15, 2023",
      price: "$490.00"
    },
    {
      id: "TXN-2023-012",
      planType: "Monthly Plan",
      date: "February 15, 2023",
      price: "$49.00"
    },
    {
      id: "TXN-2023-011",
      planType: "Monthly Plan",
      date: "January 15, 2023",
      price: "$49.00"
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen p-4 py-0 px-0">
        <div className="space-y-2">
          {/* Header */}
          <div className="bg-white rounded-lg p-2" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-medium text-black">My Subscription</h1>
            </div>
          </div>

          {/* Current Subscription */}
          <div className="bg-white rounded-lg p-3" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            <div className="p-3">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-medium text-black">Current Subscription</h2>
                <Badge className="bg-green-100 text-green-800 px-3 py-1">
                  Active
                </Badge>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <Label className="text-sm font-medium text-gray-500">Plan Name</Label>
                  <p className="text-xl font-bold text-gray-900 mt-1">{subscription?.planName || "Yearly Plan"}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <Label className="text-sm font-medium text-gray-500">Next Renewal</Label>
                  <p className="text-xl font-bold text-gray-900 mt-1">{subscription?.nextRenewal || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <Label className="text-sm font-medium text-gray-500">Price</Label>
                  <p className="text-xl font-bold text-green-600 mt-1">{subscription?.price || "$490/year"}</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setShowPlanChange(!showPlanChange)}
                  className="flex-1"
                >
                  Change Plan
                </Button>
                <Button variant="outline" className="text-red-600 hover:text-red-700 border-red-200 hover:bg-red-50">
                  Cancel Subscription
                </Button>
              </div>
              
              {showPlanChange && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-semibold mb-4 text-gray-900">Switch Plan</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="border-2 border-blue-200 rounded-lg p-4 bg-blue-50/30">
                      <h4 className="font-semibold text-gray-900">Monthly Plan</h4>
                      <p className="text-2xl font-bold text-blue-600">$49/month</p>
                      <Button 
                        variant={subscription?.planType === "monthly" ? "secondary" : "default"}
                        className="w-full mt-3"
                        disabled={subscription?.planType === "monthly"}
                      >
                        {subscription?.planType === "monthly" ? "Current Plan" : "Switch to Monthly"}
                      </Button>
                    </div>
                    <div className="border-2 border-purple-200 rounded-lg p-4 bg-purple-50/30">
                      <h4 className="font-semibold text-gray-900">Yearly Plan</h4>
                      <p className="text-2xl font-bold text-purple-600">$490/year</p>
                      <p className="text-sm text-green-600 font-medium">Save $98 (17% off)</p>
                      <Button 
                        variant={subscription?.planType === "yearly" ? "secondary" : "default"}
                        className="w-full mt-3"
                        disabled={subscription?.planType === "yearly"}
                      >
                        {subscription?.planType === "yearly" ? "Current Plan" : "Switch to Yearly"}
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Transaction History */}
          <div className="bg-white rounded-lg p-3" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            <div className="p-3">
              <h2 className="text-lg font-medium text-black mb-4">Transaction History</h2>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 font-medium text-gray-700">Transaction ID</th>
                      <th className="text-left py-3 font-medium text-gray-700">Plan Type</th>
                      <th className="text-left py-3 font-medium text-gray-700">Purchase Date</th>
                      <th className="text-left py-3 font-medium text-gray-700">Price</th>
                      <th className="text-left py-3 font-medium text-gray-700">Invoice</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((transaction) => (
                      <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                        <td className="py-4 font-mono text-xs text-gray-800">{transaction.id}</td>
                        <td className="py-4">
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            {transaction.planType}
                          </Badge>
                        </td>
                        <td className="py-4 text-gray-800">{transaction.date}</td>
                        <td className="py-4 font-semibold text-gray-900">{transaction.price}</td>
                        <td className="py-4">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MySubscriptionSubscriber;
