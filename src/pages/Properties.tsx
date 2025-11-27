import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { FileDown, Printer, Info, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import propertyImage from "@/assets/property-image.jpg";
import apartment1 from "@/assets/apartment-1.jpg";
import apartment2 from "@/assets/apartment-2.jpg";
import apartment3 from "@/assets/apartment-3.jpg";
const Properties = () => {
  const propertyImages = [propertyImage, apartment1, apartment2, apartment3];
  const propertyData = [{
    id: 1,
    title: "8-Unit Multifamily Property | Built in 1991 (4) Three-Bedroom, Two-Bath Units & (4) Two-Bedroom, Two-Bath Units Each Unit Includes a Two-Car Garage | 7 of 8 Units Fully Remodeled",
    propertyType: "Multifamily",
    purchasePrice: "1,725,000.00",
    estimatedValue: "$1,914,623.73",
    capRate: "8.200%",
    proFormaCapRate: "9.100%",
    buyerEquity: "$495,937.50",
    cashFlowData: [{
      year: 1,
      yearly: "$55,917.95",
      monthly: "4,659.83"
    }],
    roiData: [{
      year: 1,
      roi: "11.28%"
    }],
    projectedCashflow: "$889,608.08",
    tenYearRoi: "179.38%",
    equityGained: "$203,024.59",
    equityAppreciation: "$1,038,720.76",
    equityGrowth: "$1,242,645.35",
    totalReturns: "$2,132,253.43"
  }];
  return <Layout>
      <div className="min-h-screen p-4 py-0 px-0">
        <div className="space-y-2">
          {/* Header with Filters */}
          <div className="bg-white rounded-lg p-2" style={{
          boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
        }}>
            <div className="flex items-center justify-between max-lg:flex-wrap max-lg:gap-2">
              <h1 className="text-lg font-medium text-black max-md:text-base">Listed Properties</h1>
              
              <div className="flex items-center space-x-3 max-md:flex-col max-md:gap-2 max-md:w-full max-md:space-x-0">
                <div className="flex items-center space-x-2 max-md:flex-col max-md:gap-1 max-md:w-full max-md:items-start [&_button]:max-md:w-full max-md:space-x-0">
                  <Label className="text-xs text-gray-600">Property Type</Label>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-36 h-8">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="multifamily">Multi-family</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="office">Office</SelectItem>
                      <SelectItem value="industrial">Industrial</SelectItem>
                      <SelectItem value="selfstorage">Self Storage</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2 max-md:flex-col max-md:gap-1 max-md:w-full max-md:items-start [&_button]:max-md:w-full max-md:space-x-0">
                  <Label className="text-xs text-gray-600">Cap rate</Label>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-36 h-8">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any Cap Rate</SelectItem>
                      <SelectItem value="2-3.99">2.0% – 3.99%</SelectItem>
                      <SelectItem value="4-4.99">4.0% – 4.99%</SelectItem>
                      <SelectItem value="5-5.99">5.0% – 5.99%</SelectItem>
                      <SelectItem value="6-6.99">6.0% – 6.99%</SelectItem>
                      <SelectItem value="7-7.99">7.0% – 7.99%</SelectItem>
                      <SelectItem value="8-8.99">8.0% – 8.99%</SelectItem>
                      <SelectItem value="9-9.99">9.0% – 9.99%</SelectItem>
                      <SelectItem value="10+">10.0%+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2 max-md:flex-col max-md:gap-1 max-md:w-full max-md:items-start [&_button]:max-md:w-full max-md:space-x-0">
                  <Label className="text-xs text-gray-600">Price Range</Label>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-36 h-8">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="under-1m">Under $1,000,000</SelectItem>
                      <SelectItem value="1m-2.5m">$1,000,001 – $2,500,000</SelectItem>
                      <SelectItem value="2.5m-5m">$2,500,001 – $5,000,000</SelectItem>
                      <SelectItem value="5m-10m">$5,000,001 – $10,000,000</SelectItem>
                      <SelectItem value="10m-15m">$10,000,001 – $15,000,000</SelectItem>
                      <SelectItem value="15m+">$15,000,001+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Property Listings */}
          <div className="space-y-2">
            {propertyData.map(property => <div key={property.id} className="bg-white rounded-lg p-2" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
                <div className="space-y-2">
                   {/* Property Title and Basic Info */}
                   <div className="flex space-x-2 max-md:flex-wrap max-md:gap-2 max-md:space-x-0">
                         {/* Property Image */}
                         <div className="w-[382px] h-[255px] bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 relative
                         max-lg:w-[250px] max-lg:h-[200px] max-md:w-full max-md:h-[200px]">
                        <img src={propertyImages[0]} alt="Property" className="w-full h-full object-cover rounded-lg" />
                        {/* Navigation arrows */}
                        <button className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors">
                          <ChevronLeft className="w-6 h-6 max-lg:w-4 max-lg:h-4" />
                        </button>
                        <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors">
                          <ChevronRight className="w-6 h-6 max-lg:w-4 max-lg:h-4" />
                        </button>
                      </div>

                     {/* Property Details */}
                      <div className="flex-1">
                        <h2 className="text-sm font-medium text-black mb-2">{property.title}</h2>
                       
                         {/* Basic Info Grid */}
                         <div className="grid grid-cols-[1fr_.5fr_auto] gap-2 max-md:grid-cols-1">
                          <div>
                            <p className="text-xs text-gray-600 mb-1">Property Type:</p>
                            <p className="text-sm font-semibold text-black">{property.propertyType}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-600 mb-1">Purchase Price</p>
                            <p className="text-sm font-semibold text-black">{property.purchasePrice}</p>
                          </div>
                           <div>
                             <p className="text-xs text-gray-600 mb-1">Estimated Value Based on Pro Forma Income</p>
                             <p className="text-sm font-semibold text-inherit">{property.estimatedValue}</p>
                           </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 mt-2 max-md:grid-cols-1">
                        {/* Cap Rate Section */}
                          <div className="border rounded-lg p-2">
                            <h3 className="text-sm font-semibold text-black mb-2">Cap Rate</h3>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-xs text-gray-600">Cap Rate</p>
                                <p className="text-sm font-bold text-black">{property.capRate}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-600">Pro Forma Cap Rate</p>
                                <p className="text-sm font-bold text-black">{property.proFormaCapRate}</p>
                              </div>
                            </div>
                          </div>
  
                          {/* Buyer's Equity Contribution Section */}
                          <div className="border rounded-lg p-2">
                            <h3 className="text-sm font-semibold text-black mb-2">Buyer's Equity Contribution</h3>
                            <div>
                              <p className="text-xs text-gray-600">Estimated Minimum Investment</p>
                              <p className="text-sm font-bold text-black">{property.buyerEquity}</p>
                            </div>
                          </div>
                        </div>
                     </div>
                   </div>

                     {/* Key Financial Metrics Header */}
                     <div className="border rounded-lg p-2 mb-2">
                       <h2 className="text-sm font-semibold text-black text-center">Key Financial Metrics – Pro Forma</h2>
                     </div>

                     {/* First Row - Three Sections */}
                     <div className="grid grid-cols-[1fr_.7fr_1fr] gap-2 mb-2  max-md:grid-cols-1">
                         {/* Key Financial Metrics Section */}
                         <div className="border rounded-lg p-2 flex flex-col">
                           <h3 className="text-sm font-semibold text-black mb-2">Cashflow</h3>
                           <div className="flex-1 mb-2">
                            <div className="grid grid-cols-3 gap-2 text-xs mb-1">
                              <span className="text-gray-600">Year</span>
                              <span className="text-gray-600">Yearly</span>
                              <span className="text-gray-600">Monthly</span>
                            </div>
                            <div>
                              {property.cashFlowData.map((row, idx) => <div key={idx} className="grid grid-cols-3 gap-2 mb-2">
                                  <span className="text-sm font-bold text-black">{row.year}</span>
                                  <span className="text-sm font-bold text-black">{row.yearly}</span>
                                  <span className="text-sm font-bold text-black">{row.monthly}</span>
                                </div>)}
                            </div>
                           </div>
                            <div style={{
                    backgroundColor: "#FFFAF0"
                  }} className="border border-yellow-200 rounded-lg p-2 mt-auto">
                              <p className="text-gray-600 text-sm">Projected Cashflow Earned (10 Years)</p>
                              <p className="text-sm font-bold text-black">{property.projectedCashflow}</p>
                            </div>
                         </div>

                        {/* Cash-on-Cash ROI Section */}
                           <div className="border rounded-lg p-2  flex flex-col">
                             <h3 className="text-sm font-semibold text-black mb-2">Cash-on-Cash ROI</h3>
                            <div className="mb-2">
                             <div className="grid grid-cols-2 gap-2 text-xs mb-1">
                               <span className="text-gray-600">Year</span>
                               <span className="text-gray-600">ROI</span>
                             </div>
                             {property.roiData.map((row, idx) => <div key={idx} className="grid grid-cols-2 gap-2">
                                 <span className="text-sm font-bold text-black">{row.year}</span>
                                 <span className="text-sm font-bold text-black">{row.roi}</span>
                               </div>)}
                           </div>
                             <div style={{
                    backgroundColor: "#FFFAF0"
                  }} className="border border-yellow-200 rounded-lg p-2 mt-auto">
                               <p className="text-gray-600 text-sm">10 Year ROI</p>
                               <p className="text-sm font-bold text-black">{property.tenYearRoi}</p>
                             </div>
                         </div>

                          {/* Equity Built Through Loan Balance Reduction Section */}
                          <div className="border rounded-lg p-2 flex flex-col">
                            <h3 className="text-sm font-semibold text-black mb-2">Equity Built Through Loan Balance Reduction</h3>
                            <div className="flex-1 mb-2">
                             <div className="grid grid-cols-2 gap-2 text-xs mb-1">
                                <span className="text-gray-600">Year</span>
                                <span className="text-gray-600">Amount</span>
                              </div>
                              <div>
                                <div className="grid grid-cols-2 gap-2 mb-2">
                                  <span className="text-sm font-bold text-black">1</span>
                                  <span className="text-sm font-bold text-black">$15,160.11</span>
                                </div>
                              </div>
                            </div>
                               <div style={{
                    backgroundColor: "#FFFAF0"
                  }} className="border border-yellow-200 rounded-lg p-2 mt-auto">
                                <p className="text-gray-600 text-sm">Equity Gained From Loan Principal Reduction (10 years)</p>
                                <p className="text-sm font-bold text-black">$203,924.59</p>
                              </div>
                          </div>
                     </div>

                       {/* Restructured Equity Sections */}
                        <div className="grid grid-cols-[2.5fr_.7fr] gap-2 mt-1 max-md:grid-cols-1">
                          {/* Equity Growth Summary Container (larger width) */}
                          <div className="border rounded-lg p-2">
                            <h3 className="text-sm font-semibold text-black mb-2">Equity Growth Summary</h3>
                            <div className="grid grid-cols-2 max-md:grid-cols-1 gap-2">
                              <div style={{
                      backgroundColor: "#FFFAF0"
                    }} className="border border-yellow-200 rounded-lg p-2">
                               <p className="text-gray-600 text-sm">Equity Gained From Appreciation Increase (10 Years)</p>
                               <p className="text-sm font-bold text-black">{property.equityAppreciation}</p>
                             </div>
                              <div style={{
                      backgroundColor: "#FFFAF0"
                    }} className="border border-yellow-200 rounded-lg p-2">
                               <p className="text-gray-600 text-sm">Equity Growth: Appreciation + Principal Reduction (10 Years)</p>
                               <p className="text-sm font-bold text-black">{property.equityGrowth}</p>
                             </div>
                            </div>
                          </div>
                          
                          {/* Total Projected Returns Container (smaller width) */}
                          <div className="border rounded-lg p-2">
                            <h3 className="text-sm font-semibold text-black mb-2">Total Projected Returns</h3>
                             <div style={{
                    backgroundColor: "#F0FDF4"
                  }} className="border border-green-200 rounded-lg p-2">
                              <p className="text-gray-600 text-sm">Equity + Cashflow in 10 years</p>
                              <p className="text-sm font-bold text-black">{property.totalReturns}</p>
                            </div>
                          </div>
                        </div>

                   {/* Action Buttons */}
                   <div className="flex items-center justify-between  max-md:flex-wrap max-md:gap-3">
                        <Link to="/property/1" className="max-md:w-full">
                           <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark max-md:w-full">
                             Open Expanded Financials
                           </Button>
                        </Link>
                     <div className="flex items-center space-x-4">
                       <button className="flex items-center text-gray-600 hover:text-gold transition-colors text-sm">
                         <Info className="w-4 h-4 mr-2" />
                         Disclosures
                       </button>
                       <button className="flex items-center text-gray-600 hover:text-gold transition-colors text-sm">
                         <Printer className="w-4 h-4 mr-2" />
                         Print
                       </button>
                       <button className="flex items-center text-gray-600 hover:text-gold transition-colors text-sm">
                         <FileDown className="w-4 h-4 mr-2" />
                         Download PDF
                       </button>
                     </div>
                   </div>
                </div>
              </div>)}
          </div>
        </div>
      </div>
    </Layout>;
};
export default Properties;