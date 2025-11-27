import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Download, FileText, Printer, Info, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import propertyImage from "@/assets/property-image.jpg";
import apartment1 from "@/assets/apartment-1.jpg";
import apartment2 from "@/assets/apartment-2.jpg";
import apartment3 from "@/assets/apartment-3.jpg";
const PropertyDetail = () => {
  const propertyImages = [propertyImage, apartment1, apartment2, apartment3];
  return <Layout>
      <div className="min-h-screen p-6 py-0 px-0">
        <div className="space-y-3">
          {/* Back Button */}
          <div className="flex items-center justify-between mb-3">
            <Link to="/properties">
              <Button variant="outline" size="sm" className="flex items-center space-x-2 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))] hover:bg-[hsl(var(--secondary))]/10">
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Back to Summary View</span>
              </Button>
            </Link>
          </div>

          {/* Property Header */}
          <div className="bg-white rounded-lg p-2" style={{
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
                    <h2 className="text-sm font-medium text-black mb-2">8-Unit Multifamily Property | Built in 1991 (4) Three-Bedroom, Two-Bath Units & (4) Two-Bedroom, Two-Bath Units Each Unit Includes a Two-Car Garage | 7 of 8 Units Fully Remodeled</h2>
                   
                     {/* Basic Info Grid */}
                     <div className="grid grid-cols-[1fr_.5fr_auto] gap-2 max-md:grid-cols-1">
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Property Type:</p>
                        <p className="text-sm font-semibold text-black">Multifamily</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Purchase Price</p>
                        <p className="text-sm font-semibold text-black">1,725,000.00</p>
                      </div>
                       <div>
                         <p className="text-xs text-gray-600 mb-1">Estimated Value Based on Pro Forma Income</p>
                         <p className="text-sm font-semibold text-black">$1,914,623.73</p>
                       </div>
                      <div className="col-span-3 max-md:col-auto">
                        <p className="text-xs text-gray-600 mb-1">Property Address:</p>
                        <p className="text-sm font-semibold text-black">Only some visible area of the address</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-2 max-md:grid-cols-1">
                    {/* Cap Rate Section */}
                      <div className="border rounded-lg p-2">
                        <h3 className="text-sm font-semibold text-black mb-2">Cap Rate</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-gray-600">Cap Rate</p>
                            <p className="text-sm font-bold text-black">8.200%</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-600">Pro Forma Cap Rate</p>
                            <p className="text-sm font-bold text-black">9.100%</p>
                          </div>
                        </div>
                      </div>

                      {/* Critical CapEx Requirements */}
                      <div className="border rounded-lg p-2">
                        <h3 className="text-sm font-semibold text-black mb-2">Critical CapEx Requirements</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-xs text-gray-600">Description</span>
                            <span className="text-sm text-black">None Disclosed</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-xs text-gray-600">Cost to Cure</span>
                            <span className="text-sm text-black">$-</span>
                          </div>
                        </div>
                      </div>
                    </div>
                 </div>
               </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-2 mb-3" style={{boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'}}>
            <div className="space-y-2">
              <h2 className="text-sm font-semibold text-black mb-2">Income Overview</h2>

              <div className="border rounded-lg overflow-x-auto mb-2">
                <div className="p-0">
                  <div>
                      <Table className="max-md:min-w-[700px]">
                        <TableHeader>
                          <TableRow>
                            <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black"></TableHead>
                            <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black w-[115px]">Monthly</TableHead>
                            <TableHead className="h-8 text-right text-sm px-3 py-0.5 text-black w-[120px]">Yearly</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="h-8 text-sm px-3 py-0.5 whitespace-nowrap">Current Gross Monthly Income</TableCell>
                            <TableCell className="h-8 text-sm px-3 py-0.5">$ 17,345.00</TableCell>
                            <TableCell className="h-8 text-right text-sm px-3 py-0.5">$208,140.00</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="h-8 text-sm px-3 py-0.5 whitespace-nowrap">Proforma Gross Monthly Income (Achievable Within 6 Months)</TableCell>
                            <TableCell className="h-8 text-sm px-3 py-0.5">$ 18,760.00</TableCell>
                            <TableCell className="h-8 text-right text-sm px-3 py-0.5">$225,120.00</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="h-8 text-sm px-3 py-0.5 whitespace-nowrap">Current Net Operating Income</TableCell>
                            <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                            <TableCell className="h-8 text-right text-sm px-3 py-0.5">$136,395.85</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="h-8 text-sm px-3 py-0.5">Pro Forma Net Operating Income</TableCell>
                            <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                            <TableCell className="h-8 text-right text-sm px-3 py-0.5">$151,508.05</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                </div>
              </div>
            </div>
          </div>

          {/* Income Breakdown Container */}
          <div className="bg-white rounded-lg p-2 mb-3" style={{boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'}}>
            <div className="space-y-2">
               {/* Income Breakdown Title */}
              <h2 className="text-sm font-semibold text-black mb-2">Income Breakdown</h2>
              
              {/* Income Breakdown Tables */}
              <div className="grid grid-cols-2 gap-2 max-lg:grid-cols-1">
                {/* Current Income Table */}
                <div className="border rounded-lg overflow-x-auto mb-2">
                  <div className="min-h-8 px-3 rounded-t-lg py-1 bg-[#e7e6e6] flex items-center">
                    <h3 className="text-sm font-medium text-black">Current</h3>
                  </div>
                  <div className="p-0">
                    <div>
                       <Table className="max-md:min-w-[700px]">
                         <TableHeader>
                           <TableRow>
                             <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Description of Units, Suites, or Spaces</TableHead>
                             <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Monthly</TableHead>
                             <TableHead className="h-8 text-right text-sm px-3 py-0.5 text-black">Yearly</TableHead>
                           </TableRow>
                         </TableHeader>
                         <TableBody>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5 whitespace-nowrap">(4) Three-Bedroom, Two-Bath Units</TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$8,850.00</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$106,200.00</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5 whitespace-nowrap">(4) Two-Bedroom, Two-Bath Units</TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$8,495.00</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$101,940.00</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                           </TableRow>
                            <TableRow className="border-b-yellow-200">
                              <TableCell className="h-8 text-sm px-3 py-0.5">Ancillary Income</TableCell>
                              <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                              <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                            </TableRow>
                             <TableRow className="transition-colors data-[state=selected]:bg-muted border bg-[#fffaf0] hover:bg-[#fffaf0] font-semibold">
                               <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-left font-medium">Totals</TableCell>
                               <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-left font-medium">$17,345.00</TableCell>
                               <TableCell className="h-8 text-right text-sm px-3 py-0.5 text-black font-medium">$208,140.00</TableCell>
                             </TableRow>
                          </TableBody>
                        </Table>
                     </div>
                  </div>
                </div>

                {/* Pro Forma Income Table */}
                <div className="border rounded-lg overflow-x-auto mb-2">
                  <div className="min-h-8 px-3 rounded-t-lg py-1 bg-[#e7e6e6] flex items-center">
                    <h3 className="text-sm font-medium text-black">Pro Forma</h3>
                  </div>
                  <div className="p-0">
                    <div>
                       <Table className="max-md:min-w-[700px]">
                         <TableHeader>
                           <TableRow>
                             <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Description of Units, Suites, or Spaces</TableHead>
                             <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Monthly</TableHead>
                             <TableHead className="h-8 text-right text-sm px-3 py-0.5 text-black">Yearly</TableHead>
                           </TableRow>
                         </TableHeader>
                         <TableBody>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5 whitespace-nowrap">(4) Three-Bedroom, Two-Bath Units</TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$9,980.00</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$119,760.00</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5 whitespace-nowrap">(4) Two-Bedroom, Two-Bath Units</TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$8,780.00</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$105,360.00</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                           </TableRow>
                           <TableRow>
                             <TableCell className="h-8 text-sm px-3 py-0.5"></TableCell>
                             <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                             <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                           </TableRow>
                            <TableRow className="border-b-yellow-200">
                              <TableCell className="h-8 text-sm px-3 py-0.5">Ancillary Income</TableCell>
                              <TableCell className="h-8 text-sm px-3 py-0.5">$</TableCell>
                              <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                            </TableRow>
                             <TableRow className="transition-colors data-[state=selected]:bg-muted border bg-[#fffaf0] hover:bg-[#fffaf0] font-semibold">
                               <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-left font-medium">Totals</TableCell>
                               <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-left font-medium">$18,760.00</TableCell>
                               <TableCell className="h-8 text-right text-sm px-3 py-0.5 text-black font-medium">$225,120.00</TableCell>
                             </TableRow>
                          </TableBody>
                        </Table>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Tables Container */}
          <div className="bg-white rounded-lg p-2" style={{
          boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
        }}>
            <div className="space-y-2">
              {/* Operating Expenses & Income Deductions Tables */}
              <div className="grid grid-cols-2 gap-2 max-lg:grid-cols-1">
                {/* Current Income Table */}
                <div className="border rounded-lg overflow-x-auto mb-2">
                  <div className="min-h-8 px-3 rounded-t-lg py-1 bg-[#e7e6e6] flex items-center">
                    <h3 className="text-sm font-medium text-black">Operating Expenses & Income Deductions (Based on Current Income)</h3>
                  </div>
                  <div className="p-0">
                  <Table className="max-md:min-w-[700px]">
                    <TableHeader>
                      <TableRow>
                        <TableHead colSpan={2} className="h-8 text-left text-sm px-3 py-0.5 text-black">
                          {/* Description of Units, Suites, or Spaces */}
                          </TableHead>
                        <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Monthly</TableHead>
                        <TableHead className="h-8 text-right text-sm px-3 py-0.5 text-black">Yearly</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Vacancy Allowance</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">5.000%</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">$867.25</TableCell>
                        <TableCell className="h-8 text-right text-sm px-3 py-0.5">$10,407.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Management Fee</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">6.000%</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">$1,040.70</TableCell>
                        <TableCell className="h-8 text-right text-sm px-3 py-0.5">$12,488.40</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Bad Debt</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">0.000%</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">$-</TableCell>
                        <TableCell className="h-8 text-right text-sm px-3 py-0.5">$</TableCell>
                      </TableRow>
                        <TableRow>
                         <TableCell className="h-8 text-sm px-3 py-0.5">Property Taxes</TableCell>
                         <TableCell className="h-8 text-left text-sm px-3 py-0.5">
                           <span>Tax Rate &gt; 1.143000%</span>
                         </TableCell>
                         <TableCell className="h-8 text-left text-sm px-3 py-0.5">$1,643.06</TableCell>
                         <TableCell className="h-8 text-right text-sm px-3 py-0.5">$19,716.75</TableCell>
                       </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Insurance</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">$800.00</TableCell>
                        <TableCell className="h-8 text-right text-sm px-3 py-0.5">$9,600.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Maintenance</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">$175.00</TableCell>
                        <TableCell className="h-8 text-right text-sm px-3 py-0.5">$2,100.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Water & Trash</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">$1,099.00</TableCell>
                        <TableCell className="h-8 text-right text-sm px-3 py-0.5">$13,188.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Electricity</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">$57.00</TableCell>
                        <TableCell className="h-8 text-right text-sm px-3 py-0.5">$684.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Landscaping</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">$80.00</TableCell>
                        <TableCell className="h-8 text-right text-sm px-3 py-0.5">$960.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Other Expenses</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">$50.00</TableCell>
                        <TableCell className="h-8 text-right text-sm px-3 py-0.5">$600.00</TableCell>
                      </TableRow>
                      <TableRow className="border-b-yellow-200">
                        <TableCell className="h-8 text-sm px-3 py-0.5">Replacement Reserves</TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                        <TableCell className="h-8 text-left text-sm px-3 py-0.5">$166.67</TableCell>
                        <TableCell className="h-8 text-right text-sm px-3 py-0.5">$2,000.00</TableCell>
                      </TableRow>
                      <TableRow className="transition-colors data-[state=selected]:bg-muted border bg-[#fffaf0] hover:bg-[#fffaf0] font-semibold">
                          <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-left font-medium">Totals</TableCell>
                          <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-left font-medium"></TableCell>
                          <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-left font-medium">$5,978.68</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5 text-black font-medium">$71,744.15</TableCell>
                        </TableRow>
                    </TableBody>
                  </Table>
                  </div>
                </div>

                {/* Pro Forma Income Table */}
                <div className="border rounded-lg overflow-x-auto mb-2">
                  <div className="min-h-8 px-3 rounded-t-lg py-1 bg-[#e7e6e6] flex items-center">
                    <h3 className="text-sm font-medium text-black">Projected Expenses & Income Deductions (Based on Pro Forma Income)</h3>
                  </div>
                  <div className="p-0">
                  <Table className="max-md:min-w-[700px]">
                    <TableHeader>
                      <TableRow>
                        <TableHead colSpan={2} className="h-8 text-left text-sm px-3 py-0.5 text-black">
                          {/* Description of Units, Suites, or Spaces */}
                          </TableHead>
                        <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Monthly</TableHead>
                        <TableHead className="h-8 text-right text-sm px-3 py-0.5 text-black">Yearly</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                       <TableRow>
                         <TableCell className="h-8 text-sm px-3 py-0.5">Vacancy Allowance</TableCell>
                         <TableCell className="h-8 text-left text-sm px-3 py-0.5">5.000%</TableCell>
                         <TableCell className="h-8 text-left text-sm px-3 py-0.5">$938.00</TableCell>
                         <TableCell className="h-8 text-right text-sm px-3 py-0.5">$11,256.00</TableCell>
                       </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">Management Fee</TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5">6.000%</TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5">$1,125.60</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">$13,507.20</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">Bad Debt</TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5">0.000%</TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5">$-</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">$-</TableCell>
                        </TableRow>
                         <TableRow>
                           <TableCell className="h-8 text-sm px-3 py-0.5">Property Taxes</TableCell>
                           <TableCell className="h-8 text-left text-sm px-3 py-0.5">
                             <span>Tax Rate &gt; 1.143000%</span>
                           </TableCell>
                           <TableCell className="h-8 text-left text-sm px-3 py-0.5">$1,643.06</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">$19,716.75</TableCell>
                         </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">Insurance</TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5">$800.00</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">$9,600.00</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">Maintenance</TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5">$175.00</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">$2,100.00</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">Water & Trash</TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5">$1,099.00</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">$13,188.00</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">Electricity</TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5">$57.00</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">$684.00</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">Landscaping</TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5">$80.00</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">$960.00</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">Other Expenses</TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5">$50.00</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">$600.00</TableCell>
                        </TableRow>
                        <TableRow className="border-b-yellow-200">
                          <TableCell className="h-8 text-sm px-3 py-0.5">Replacement Reserves</TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5"></TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5">$166.67</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">$2,000.00</TableCell>
                        </TableRow>
                        <TableRow className="transition-colors data-[state=selected]:bg-muted border bg-[#fffaf0] hover:bg-[#fffaf0] font-semibold">
                          <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-left font-medium">Totals</TableCell>
                          <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-left font-medium"></TableCell>
                          <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-left font-medium">$6,134.33</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5 text-black font-medium">$73,611.95</TableCell>
                        </TableRow>
                    </TableBody>
                  </Table>
                  </div>
                </div>
              </div>

              {/* New Container above Loan Terms and Key Metrics */}
              <h3 className="text-sm font-semibold text-secondary mb-2 bg-[#e7e6e6] py-2 px-3 rounded">Key Financial Metrics – Pro Forma</h3>
              
              {/* Loan Terms and Key Metrics */}
              <div className="grid grid-cols-2 gap-2 max-md:grid-cols-1">
                {/* Estimated Loan Terms */}
                <div className="border rounded-lg overflow-x-auto mb-2">
                  <div className="min-h-8 px-3 rounded-t-lg py-1 bg-[#e7e6e6] flex items-center">
                    <h3 className="text-sm font-medium text-black">Estimated Loan Terms</h3>
                  </div>
                  <div className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Description</TableHead>
                        <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Value</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Minimum DSCR</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5">1.25</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Maximum LTV</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5">75.00%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Equity Contribution (Down Payment) 25.00%</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5">$431,250.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Commission to Cash Flow Property Club (2%)</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5">$34,500.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Closing Cost Estimate (This May Vary)</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5">$30,187.50</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Estimated Minimum Investment</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5 text-black-600">$495,937.50</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Loan Amount</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5">$1,293,750.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Estimated Interest Rate</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5">6.250%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Amortization Period: 30 Years (10-Year Term)</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5">$30</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Interest Only Period in Years</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5">$0</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">Monthly Payment</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5">$7,965.84</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">DSCR Based on Current Net Operating Income and Estimated Loan Terms</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5">$1.427</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                  </div>
                </div>

                {/* Key Financial Metrics */}
                <div className="border rounded-lg overflow-x-auto mb-2">
                  <div className="min-h-8 px-3 rounded-t-lg py-1 bg-[#e7e6e6] flex items-center">
                    <h3 className="text-sm font-medium text-black">NOI & Cap Rate</h3>
                  </div>
                  <div className="p-0">
                  <Table>
                    <TableBody>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-3 py-0.5">NOI</TableCell>
                        <TableCell className="text-left text-sm font-semibold px-3 py-0.5 text-black-600">$151,508.05</TableCell>
                      </TableRow>
                       <TableRow>
                         <TableCell className="h-8 text-sm px-3 py-0.5">Cap Rate</TableCell>
                         <TableCell className="text-left text-sm font-semibold px-3 py-0.5 text-black-600">8.783%</TableCell>
                       </TableRow>
                    </TableBody>
                  </Table>
                  </div>
                </div>
              </div>

               {/* Cashflow Breakdown */}
                <div className="border rounded-lg overflow-x-auto mb-2">
                  <div className="min-h-8 px-3 rounded-t-lg py-1 bg-[#e7e6e6] flex items-center">
                  <h3 className="text-sm font-medium text-black">Cash Flow Breakdown (10 years)</h3>
                </div>
                <div className="p-0">
                <Table className="max-md:min-w-[600px]">
                  <TableHeader>
                      <TableRow>
                        <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Year</TableHead>
                        <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Cumulative Amounts</TableHead>
                       <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Yearly</TableHead>
                       <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Monthly</TableHead>
                       <TableHead className="h-8 text-right text-sm px-3 py-0.5 text-black">Rent Increases</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="h-8 text-sm px-3 py-0.5">1</TableCell>
                       <TableCell className="h-8 text-left text-sm px-3 py-0.5">$55,917.95</TableCell>
                       <TableCell className="h-8 text-left text-sm px-3 py-0.5">$55,917.95</TableCell>
                       <TableCell className="h-8 text-left text-sm px-3 py-0.5">$4,659.83</TableCell>
                       <TableCell className="h-8 text-right text-sm px-3 py-0.5">4.00%</TableCell>
                    </TableRow>
                     <TableRow>
                       <TableCell className="h-8 text-sm px-3 py-0.5">2</TableCell>
                       <TableCell className="h-8 text-left text-sm px-3 py-0.5">$118,384.72</TableCell>
                       <TableCell className="h-8 text-left text-sm px-3 py-0.5">$62,466.76</TableCell>
                       <TableCell className="h-8 text-left text-sm px-3 py-0.5">$5,205.56</TableCell>
                       <TableCell className="h-8 text-right text-sm px-3 py-0.5">4.00%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="h-8 text-sm px-3 py-0.5">3</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$187,676.90</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$69,292.18</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$5,774.35</TableCell>
                      <TableCell className="h-8 text-right text-sm px-3 py-0.5">4.00%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="h-8 text-sm px-3 py-0.5">4</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$264,082.61</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$76,405.71</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$6,367.14</TableCell>
                      <TableCell className="h-8 text-right text-sm px-3 py-0.5">4.00%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="h-8 text-sm px-3 py-0.5">5</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$347,901.93</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$83,819.32</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$6,984.94</TableCell>
                      <TableCell className="h-8 text-right text-sm px-3 py-0.5">4.00%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="h-8 text-sm px-3 py-0.5">6</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$439,447.43</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$91,545.50</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$7,628.79</TableCell>
                      <TableCell className="h-8 text-right text-sm px-3 py-0.5">4.00%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="h-8 text-sm px-3 py-0.5">7</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$539,044.64</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$99,597.21</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$8,299.77</TableCell>
                      <TableCell className="h-8 text-right text-sm px-3 py-0.5">4.00%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="h-8 text-sm px-3 py-0.5">8</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$647,032.62</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$107,987.98</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$8,999.00</TableCell>
                      <TableCell className="h-8 text-right text-sm px-3 py-0.5">4.00%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="h-8 text-sm px-3 py-0.5">9</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$763,764.51</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$116,731.89</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$9,727.66</TableCell>
                      <TableCell className="h-8 text-right text-sm px-3 py-0.5">4.00%</TableCell>
                    </TableRow>
                    <TableRow className="border-b-yellow-200">
                      <TableCell className="h-8 text-sm px-3 py-0.5">10</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$889,608.08</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$125,843.57</TableCell>
                      <TableCell className="h-8 text-left text-sm px-3 py-0.5">$10,486.96</TableCell>
                      <TableCell className="h-8 text-right text-sm px-3 py-0.5">4.00%</TableCell>
                    </TableRow>

                    <TableRow className="bg-[#fffaf0] hover:bg-[#fffaf0]">
                      <TableCell colSpan={4} className="h-8 text-sm py-0.5 px-3 text-gray-600 text-left font-medium">Projected Cash Flow Earned (10 Years)</TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-right font-medium">$889,608.08</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
                     {/* <div style={{
                  backgroundColor: "#FFFAF0"
                }} className="border border-yellow-200 rounded-lg p-2 mt-2 mb-1.5">
                       <div className="flex justify-between">
                          <span className="text-sm font-medium text-gray-600">Projected Cashflow Earned (10 Years)</span>
                         <span className="text-sm font-semibold text-black">$889,608.08</span>
                       </div>
                     </div> */}
                     </div>
               </div>

               {/* ROI and Equity Tables */}
               <div className="grid grid-cols-2 gap-2 max-md:grid-cols-1 mt-1.5">
                {/* Cash-on-Cash ROI */}
                <div className="border rounded-lg overflow-x-auto mb-2">
                   <div className="min-h-8 px-3 rounded-t-lg py-1 bg-[#e7e6e6] flex items-center">
                  <h3 className="text-sm font-medium text-black">Cash-on-Cash ROI</h3>
                </div>
                  <div className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Year</TableHead>
                          <TableHead className="h-8 text-right text-sm px-3 py-0.5 text-black">ROI</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">1</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">11.28%</TableCell>
                         </TableRow>
                         <TableRow>
                           <TableCell className="h-8 text-sm px-3 py-0.5">2</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">12.60%</TableCell>
                         </TableRow>
                         <TableRow>
                           <TableCell className="h-8 text-sm px-3 py-0.5">3</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">13.97%</TableCell>
                         </TableRow>
                         <TableRow>
                           <TableCell className="h-8 text-sm px-3 py-0.5">4</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">15.41%</TableCell>
                         </TableRow>
                         <TableRow>
                           <TableCell className="h-8 text-sm px-3 py-0.5">5</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">16.90%</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">6</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">18.46%</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">7</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">20.08%</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">8</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">21.77%</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">9</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">23.54%</TableCell>
                        </TableRow>
                        <TableRow className="border-b-yellow-200">
                          <TableCell className="h-8 text-sm px-3 py-0.5">10</TableCell>
                          <TableCell className="h-8 text-right text-sm px-3 py-0.5">25.37%</TableCell>
                        </TableRow>

                        <TableRow className="bg-[#fffaf0] hover:bg-[#fffaf0]">
                        <TableCell className="h-8 text-sm py-0.5 px-3 text-gray-600 text-left font-medium">Total ROI over 10 Years</TableCell>
                        <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-right font-medium">179.38%</TableCell>
                      </TableRow>
                      </TableBody>
                    </Table>
                   </div>
                 </div>

                  {/* Equity Built Through Loan Balance Reduction */}
                  <div className="border rounded-lg overflow-x-auto mb-2">
                     <div className="min-h-8 px-3 rounded-t-lg py-1 bg-[#e7e6e6] flex items-center">
                  <h3 className="text-sm font-medium text-black">Equity Built Through Loan Balance Reduction</h3>
                </div>
                  <div className="p-0">
                    <Table className="max-md:min-w-[400px]">
                      <TableHeader>
                        <TableRow>
                         <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Year</TableHead>
                         <TableHead className="h-8 text-left text-sm px-3 py-0.5 text-black">Cumulative Amounts</TableHead>
                         <TableHead className="h-8 text-right text-sm px-3 py-0.5 text-black">Yearly</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">1</TableCell>
                           <TableCell className="h-8 text-left text-sm px-3 py-0.5">$15,160.11</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">$15,160.11</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="h-8 text-sm px-3 py-0.5">2</TableCell>
                          <TableCell className="h-8 text-left text-sm px-3 py-0.5">$31,295.34</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">$16,135.23</TableCell>
                         </TableRow>
                         <TableRow>
                           <TableCell className="h-8 text-sm px-3 py-0.5">3</TableCell>
                           <TableCell className="h-8 text-left text-sm px-3 py-0.5">$48,468.42</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">$17,173.08</TableCell>
                         </TableRow>
                         <TableRow>
                           <TableCell className="h-8 text-sm px-3 py-0.5">4</TableCell>
                           <TableCell className="h-8 text-left text-sm px-3 py-0.5">$66,746.10</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">$18,277.68</TableCell>
                         </TableRow>
                         <TableRow>
                           <TableCell className="h-8 text-sm px-3 py-0.5">5</TableCell>
                           <TableCell className="h-8 text-left text-sm px-3 py-0.5">$86,199.44</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">$19,453.34</TableCell>
                         </TableRow>
                         <TableRow>
                           <TableCell className="h-8 text-sm px-3 py-0.5">6</TableCell>
                           <TableCell className="h-8 text-left text-sm px-3 py-0.5">$106,904.05</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">$20,704.61</TableCell>
                         </TableRow>
                         <TableRow>
                           <TableCell className="h-8 text-sm px-3 py-0.5">7</TableCell>
                           <TableCell className="h-8 text-left text-sm px-3 py-0.5">$128,940.42</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">$22,036.37</TableCell>
                         </TableRow>
                         <TableRow>
                           <TableCell className="h-8 text-sm px-3 py-0.5">8</TableCell>
                           <TableCell className="h-8 text-left text-sm px-3 py-0.5">$152,394.21</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">$23,453.79</TableCell>
                         </TableRow>
                         <TableRow>
                           <TableCell className="h-8 text-sm px-3 py-0.5">9</TableCell>
                           <TableCell className="h-8 text-left text-sm px-3 py-0.5">$177,356.59</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">$24,962.38</TableCell>
                         </TableRow>
                         <TableRow className="border-b-yellow-200">
                           <TableCell className="h-8 text-sm px-3 py-0.5">10</TableCell>
                           <TableCell className="h-8 text-left text-sm px-3 py-0.5">$203,924.59</TableCell>
                           <TableCell className="h-8 text-right text-sm px-3 py-0.5">$26,568.00</TableCell>
                        </TableRow>

                        <TableRow className="bg-[#fffaf0] hover:bg-[#fffaf0]">
                          <TableCell colSpan={2} className="h-8 text-sm py-0.5 px-3 text-gray-600 text-left font-medium">Equity Gained From Loan Principal Reduction (10 years)</TableCell>
                          <TableCell className="h-8 text-sm py-0.5 px-3 text-black text-right font-medium">$203,924.59</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                   </div>
                 </div>
               </div>

                <div className="border rounded-lg overflow-x-auto mb-2">
              <Table className="w-full border-collapse max-md:min-w-[600px]">
                <TableHeader>
                  <TableRow className="bg-[#e7e6e6]">
                    <TableHead
                      colSpan={4}
                      className="h-8 text-left text-sm px-3 py-0.5 text-black"
                    >
                      <div className="flex justify-between items-center">
                        Projected Yearly Apreciation
                        <div className="flex gap-2 min-w-[400px] items-center">
                          <div className="bg-yellow-100 px-3 py-1 rounded relative">
                            <svg
                              className="w-7 h-7 top-0 -right-4 text-yellow-100 absolute"
                              width="15"
                              height="15"
                              viewBox="0 0 15 15"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M6 11L6 4L10.5 7.5L6 11Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                            <p className="text-sm text-center font-normal">
                              Local Market Cap Rate (Used for Valuation and Appreciation)
                            </p>
                          </div>
                          <div className="ml-2 px-0 text-lg leading-[1] font-semibold h-6 flex items-center rounded-sm">7.80%</div> 
                        </div>
                      </div>
                    </TableHead>
                  </TableRow>
                  <TableRow>
                    <TableHead className="h-8 text-black text-left text-sm px-3 py-0.5">
                      Year
                    </TableHead>
                    <TableHead className="h-8 text-black text-left text-sm px-3 py-0.5">
                      Value
                    </TableHead>
                    <TableHead className="h-8 text-black text-right text-sm px-3 py-0.5 w-[180px]">
                      Increase
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      1
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      $28,58,160.84
                    </TableCell>
                    <TableCell className="h-8 text-right text-sm py-0.5 px-3 text-black">
                      $4,58,160.84
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      2
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      $29,41,249.90
                    </TableCell>
                    <TableCell className="h-8 text-right text-sm py-0.5 px-3 text-black">
                      $83,089.06
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      3
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      $30,26,831.63
                    </TableCell>
                    <TableCell className="h-8 text-right text-sm py-0.5 px-3 text-black">
                      $85,581.73
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      4
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      $31,14,980.81
                    </TableCell>
                    <TableCell className="h-8 text-right text-sm py-0.5 px-3 text-black">
                      $88,149.18
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      5
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      $32,05,774.47
                    </TableCell>
                    <TableCell className="h-8 text-right text-sm py-0.5 px-3 text-black">
                      $90,793.66
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      6
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      $32,99,291.94
                    </TableCell>
                    <TableCell className="h-8 text-right text-sm py-0.5 px-3 text-black">
                      $93,517.47
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      7
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      $33,95,614.94
                    </TableCell>
                    <TableCell className="h-8 text-right text-sm py-0.5 px-3 text-black">
                      $96,322.99
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      8
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      $34,94,827.62
                    </TableCell>
                    <TableCell className="h-8 text-right text-sm py-0.5 px-3 text-black">
                      $99,212.68
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      9
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      $35,97,016.68
                    </TableCell>
                    <TableCell className="h-8 text-right text-sm py-0.5 px-3 text-black">
                      $1,02,189.06
                    </TableCell>
                  </TableRow>

                  <TableRow className="border-b-yellow-200">
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      10
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-3 text-black">
                      $37,02,271.42
                    </TableCell>
                    <TableCell className="h-8 text-right text-sm py-0.5 px-3 text-black">
                      $1,05,254.74
                    </TableCell>
                  </TableRow>

                  <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                    <TableCell
                      colSpan={2}
                      className="h-8 text-sm py-0.5 px-3 text-gray-600 text-left font-medium"
                    >
                      Equity Gained From Appreciation Increase (10 Years)
                    </TableCell>
                    <TableCell className="h-8 text-right text-sm py-0.5 px-3 text-black font-semibold">
                      $13,02,271.42
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="overflow-auto gap-0">
              <div className="min-h-8 flex items-center justify-between border transition-colors data-[state=selected]:bg-muted bg-[#f0fdf4] hover:bg-[#f0fdf4] border-green-200 rounded-lg overflow-x-auto mb-2 max-md:min-w-[600px]">
                <span className="text-base py-0.5 px-3 text-gray-600 text-left font-medium max-md:text-sm">
                  Equity Growth: Appreciation + Principal Reduction (10 Years)
                </span>
                <span className="min-w-[180px] text-right text-base py-0.5 px-3 text-black font-semibold max-md:text-sm">
                  $15,49,959.72
                </span>
              </div>

              <div className="min-h-8 flex items-center justify-between border transition-colors data-[state=selected]:bg-muted bg-[#f0fdf4] hover:bg-[#f0fdf4] border-green-200 rounded-lg overflow-x-auto mb-2 max-md:min-w-[600px]">
                <span className="text-base py-0.5 px-3 text-gray-600 text-left font-medium max-md:text-sm">
                  Total Projected Returns: Equity + Cash Flow (10 Years)
                </span>
                <span className="min-w-[180px] text-right text-base py-0.5 px-3 text-black font-semibold max-md:text-sm">
                  $24,15,297.11
                </span>
              </div>
            </div>


               {/* Action Buttons */}
              <div className="flex items-center justify-between pt-1 max-md:flex-wrap max-md:gap-3">
                <div className="flex items-center space-x-2 max-md:flex-wrap max-md:gap-2 max-md:space-x-0">
                  <Link to="/properties" className="max-md:w-full">
                    <Button variant="outline" size="sm" className="flex items-center space-x-2 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))] hover:bg-[hsl(var(--secondary))]/10 max-md:w-full">
                      <ArrowLeft className="w-4 h-4" />
                      <span className="text-sm">Back to Summary View</span>
                    </Button>
                  </Link>
                  <Button className="bg-[hsl(var(--primary))] text-white hover:bg-[hsl(var(--primary))]/90 h-9 max-md:w-full">
                    Submit an Offer
                  </Button>
                </div>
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
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>;
};
export default PropertyDetail;