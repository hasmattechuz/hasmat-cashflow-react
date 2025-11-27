import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  InfoIcon,
  Save,
  Download,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { useState, useRef } from "react";

interface SelectInputProps {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  className?: string;
}

const SelectInput: React.FC<SelectInputProps> = ({
  value,
  onChange,
  options,
  placeholder = "Enter or Select",
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <div className="relative">
        <Input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 pr-6 focus-visible:ring-0 
          [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${className}`}
        />
        <PopoverTrigger asChild>
          <button
            type="button"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </PopoverTrigger>
      </div>
      <PopoverContent
        className="w-40 p-0 bg-white border border-gray-200 shadow-lg rounded-md z-50 -mr-[8px] mt-1"
        align="end"
      >
        <div className="max-h-48 overflow-auto">
          {options.map((option) => (
            <button
              key={option}
              className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer border-none bg-transparent"
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
            >
              {option}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

const Calculator = () => {
  const [investmentAmount, setInvestmentAmount] = useState(2400000);
  const [capRate, setCapRate] = useState<number | string>("");
  const [interestRate, setInterestRate] = useState<number | string>("");
  const [rentIncreasePerYear, setRentIncreasePerYear] = useState(3);

  // Dropdown options
  const capRateOptions = [
    4, 4.25, 4.5, 4.75, 5, 5.25, 5.5, 5.75, 6, 6.25, 6.5, 6.75, 7, 7.5, 8, 8.5,
    9,
  ];
  const interestRateOptions = [
    5.25, 5.5, 5.75, 6.0, 6.25, 6.5, 6.75, 7.0, 7.25, 7.5, 7.75,
  ];
  const rentIncreaseOptions = [2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5];
  const trainingScrollRef = useRef<HTMLDivElement>(null);
  const scrollTrainingVideos = (direction: "left" | "right") => {
    if (trainingScrollRef.current) {
      const scrollAmount = 200;
      const currentScroll = trainingScrollRef.current.scrollLeft;
      const newScroll =
        direction === "left"
          ? currentScroll - scrollAmount
          : currentScroll + scrollAmount;
      trainingScrollRef.current.scrollTo({
        left: newScroll,
        behavior: "smooth",
      });
    }
  };

  // Calculate derived values
  const grossOperatingIncome = 440000;
  const netOperatingIncome = 800000;
  const capRateNumber =
    typeof capRate === "string" ? parseFloat(capRate) || 0 : capRate;
  const purchasePrice =
    capRateNumber > 0 ? netOperatingIncome / (capRateNumber / 100) : 0;
  const downPaymentPercentage = 21.81;
  const loanAmount = 712500;
  const monthlyPayment = 4515;
  const annualDebtService = monthlyPayment * 12;

  const [CapRateSelect, setCapRateSelect] = useState("");

  return (
    <Layout>
      <div className="min-h-screen p-6 py-0 px-0">
        <div className="space-y-3">
          {/* Back Button */}
          <div className="flex items-center justify-between mb-3">
            <Link to="/tools">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-2 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))] hover:bg-[hsl(var(--secondary))]/10"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Back to Tools</span>
              </Button>
            </Link>
          </div>

          {/* Header */}

          <div className="grid grid-cols-[auto_1fr] gap-4 mb-3">
            <div
              className="bg-white rounded-lg p-3"
              style={{
                boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
              }}
            >
              <h1 className="text-lg font-semibold text-[hsl(var(--secondary))]">
                IPS- Income Property Simulator
              </h1>
            </div>
            <div
              className="bg-white rounded-lg p-3"
              style={{
                boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
              }}
            >
              <h2 className="text-sm font-semibold text-black mb-1">
                What could 10 years of rental income and appreciation do for
                you?
              </h2>
              <p className="text-sm text-gray-600">
                Run the numbers in 30 seconds!
              </p>
            </div>
          </div>

          {/* Video Training Section */}
          <div className="grid grid-cols-[auto_1fr] gap-4 mb-3">
            {/* Main Video */}
            <div
              className="bg-white rounded-lg p-4"
              style={{
                boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
              }}
            >
              <h2 className="text-sm font-semibold text-black mb-4">
                Main Video
              </h2>
              <div className="w-48 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                  <div className="w-0 h-0 border-l-[6px] border-l-gray-600 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent ml-1"></div>
                </div>
              </div>
            </div>

            {/* Training Videos */}
            <div
              className="bg-white rounded-lg p-4 min-w-0"
              style={{
                boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
              }}
            >
              <h2 className="text-sm font-semibold text-black mb-4">
                Tutorial Videos
              </h2>
              <div className="relative min-w-0">
                {/* Left Arrow */}
                <button
                  onClick={() => scrollTrainingVideos("left")}
                  className="absolute left-0 top-1/2 z-10 p-1 bg-white rounded-full shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
                  style={{
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <ChevronLeft className="w-4 h-4 text-gray-600" />
                </button>

                {/* Videos Container */}
                <div
                  ref={trainingScrollRef}
                  className="flex gap-4 overflow-x-auto px-6"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  }}
                >
                  <style
                    dangerouslySetInnerHTML={{
                      __html: `
            .overflow-x-auto::-webkit-scrollbar {
              display: none;
            }
          `,
                    }}
                  />
                  {[2, 3, 4, 5, 6].map((item) => (
                    <div
                      key={item}
                      className="w-48 h-32 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0"
                    >
                      <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                        <div className="w-0 h-0 border-l-[6px] border-l-gray-600 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent ml-1"></div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right Arrow */}
                <button
                  onClick={() => scrollTrainingVideos("right")}
                  className="absolute right-0 top-1/2 z-10 p-1 bg-white rounded-full shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
                  style={{
                    transform: "translate(50%, -50%)",
                  }}
                >
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div
              className="bg-white rounded-lg p-3 mb-3"
              style={{
                boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
              }}
            >
              <div className="space-y-2">
                <div>
                  <h3 className="text-sm font-semibold text-black !mb-3">
                    How Much Do You Want to Invest?
                  </h3>
                </div>

                <div className="flex items-center space-x-4 !mb-4">
                  <label className="text-sm font-medium text-black w-72">
                    Amount
                  </label>
                  <div className="relative w-40">
                    <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                      $
                    </span>
                    <Input
                      type="number"
                      placeholder="Enter"
                      value={purchasePrice || ""}
                      // onChange={(e) => setPurchasePrice(Number(e.target.value))}
                      className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] focus-visible:ring-0"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <label className="text-sm font-normal text-black w-72">
                    Gross Operating Income
                  </label>
                  <div className="relative text-sm font-normal text-black w-40">
                    $ 340,848.36
                  </div>
                </div>

                <div className="flex items-center space-x-4 !mb-4">
                  <label className="text-sm font-normal text-black w-72">
                    Net Operating Income
                  </label>
                  <div className="relative text-sm font-normal text-black w-40">
                    $ 187,466.60
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <label className="text-sm font-normal text-black w-72">
                    Minimum DSCR
                  </label>
                  <div className="relative text-sm font-normal text-black w-40">
                   1.2500
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <label className="text-sm font-normal text-black w-72">
                    Maximum LTV
                  </label>
                  <div className="relative text-sm font-normal text-black w-40">
                   75.000%
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <label className="text-sm font-normal text-black w-72">
                    Actual DSCR
                  </label>
                  <div className="relative text-sm font-normal text-black w-40">
                   1.2500
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <label className="text-sm font-normal text-black w-72">
                    Actual LTV
                  </label>
                  <div className="relative text-sm font-normal text-black w-40">
                   74.998%
                  </div>
                </div>
              </div>
            </div>

            <div
              className="bg-white rounded-lg p-3 mb-3"
              style={{
                boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
              }}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between space-x-4 !mb-4">
                  <label className="text-sm font-semibold text-black">
                    Capitalization Rate- Cap Rate
                  </label>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <div className="relative flex items-center gap-1.5">
                          <div className="relative w-40">
                            <SelectInput
                              value={CapRateSelect}
                              onChange={setCapRateSelect}
                              options={[
                                "5.50%",
                                "5.75%",
                                "6.00%",
                                "6.25%",
                                "6.50%",
                                "6.75%",
                                "7.00%",
                                "7.50%",
                                "8.00%",
                                "8.50%",
                              ]}
                              placeholder="Enter or Select"
                            />
                          </div>
                          <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-[270px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold ">
                        <p className="font-normal">
                          Make sure your cap rate is at least close to or ideally above your loan’s interest rate. Choosing a cap rate more than 0.5% lower than your loan's interest rate may lead to negative leverage.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <label className="text-sm font-normal text-black">
                    Down Payment Percentage
                  </label>
                  <div className="relative text-sm font-normal text-black text-right pr-[21px] w-40">
                    27.680%
                  </div>
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <label className="text-sm font-normal text-black">
                    Purchase Price
                  </label>
                  <div className="relative text-sm font-normal text-black text-right pr-[21px] w-40">
                    $ 2,777,282.96
                  </div>
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <label className="text-sm font-normal text-black">
                    Loan Amount
                  </label>
                  <div className="relative text-sm font-normal text-black text-right pr-[21px] w-40">
                    $ 1,977,282.96
                  </div>
                </div>

                <div className="flex items-center justify-between space-x-4 !my-4">
                  <label className="text-sm text-black font-semibold">
                    Loan Interest Rate (Annual)
                  </label>
                  <div className="relative flex items-center gap-1.5 pr-[21px]">
                    <div className="relative w-40 ">
                      <Input
                        type="number"
                        placeholder="Enter %"
                        className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                      />
                    </div>
                  </div>
                </div>

                <div className="!mb-4 flex justify-end pr-[21px]">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Link
                          className="h-30 inline-flex px-3 py-1 items-cente bg-transparentr space-x-2 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))]
                    rounded-md text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-gold text-black hover:bg-gold-dark font-medium"
                          to="https://chat.openai.com/?utm_source=excel&utm_medium=button&utm_campaign=IPS#q=Please%20provide%20the%20lowest%20prevailing%20interest%20rates%20for%20the%20following%20investor-owned%20property%20types%2C%20all%20with%20a%20DSCR%20of%201.25%20and%20max%20LTV%20of%2075%25%3A%20(1)%20multifamily%20Fannie%20Mae%20or%20Freddie%20Mac%20financing%20(under%20%247.5M)%2C%20(2)%20retail%2C%20(3)%20office%2C%20(4)%20industrial%2C%20and%20(5)%20storage."
                        >
                          <span className="text-sm">Get Live AI Interest Rate Estimate</span>
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-[250px] [&_strong]:font-semibold [&_b]:font-semibold ">
                        <p className="text-sm text-center font-normal">
                          Click here for an accurate interest rate for the
                          property type you are interested in
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <label className="text-sm font-normal text-black">
                    Monthly Payment
                  </label>
                  <div className="relative text-sm font-normal text-black text-right pr-[21px] w-40">
                    $ 12,497.77
                  </div>
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <label className="text-sm font-normal text-black">
                    Annual Debt Service
                  </label>
                  <div className="relative text-sm font-normal text-black text-right pr-[21px] w-40">
                    $ 149,973.28
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="bg-white rounded-lg p-3 min-w-0"
            style={{
              boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
            }}
          >
            <h3 className="text-sm font-semibold text-secondary bg-[#e7e6e6] py-2 px-3 rounded mb-2 text-center">
              10-Year Cash Flow & Equity Forecast
            </h3>

            <div className="border rounded-lg overflow-x-auto mb-3">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#e7e6e6]">
                    <TableHead
                      colSpan={5}
                      className="h-8 text-left text-sm px-4 pr-0 py-0.5 text-black"
                    >
                      <div className="flex items-center gap-2.5">
                        <span> Rent Increase Per Year </span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center font-normal gap-1.5">
                                <div className="relative w-40">
                                  <SelectInput
                                    value={CapRateSelect}
                                    onChange={setCapRateSelect}
                                    options={[
                                      "3.00%",
                                      "3.50%",
                                      "4.00%",
                                      "4.50%",
                                      "5.00%",
                                    ]}
                                    placeholder="Enter or Select"
                                  />
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold ">
                              <p className="font-normal">
                                Align rent increases with local inflation, typically 2.5–3.5% per year for conservative projections. Adjust based on your market’s rental trends, using higher rates (e.g., 4–5%) for high-demand areas or lower rates (e.g., 2%) for slower markets
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </TableHead>
                  </TableRow>

                  <TableRow>
                    <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5">
                      Year
                    </TableHead>
                    <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5">
                      Cashflow
                    </TableHead>
                    <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5">
                      ROI
                    </TableHead>
                    <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5">
                      Appreciation
                    </TableHead>
                    <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                      Loan Balance Reduction
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="text-sm px-4 py-2">1</TableCell>
                    <TableCell className="text-sm px-4 py-2"> $ 44,617.05 </TableCell>
                    <TableCell className="text-sm px-4 py-2">5.58%</TableCell>
                    <TableCell className="text-sm px-4 py-2"> $ 2,971,514.73  </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2">  $ 23,580.71  </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="text-sm px-4 py-2">2</TableCell>
                    <TableCell className="text-sm px-4 py-2">$ 37,493.32</TableCell>
                    <TableCell className="text-sm px-4 py-2">4.69%</TableCell>
                    <TableCell className="text-sm px-4 py-2"> $ 2,777,282.96 </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2"> $ 22,100.60 </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="text-sm px-4 py-2">3</TableCell>
                    <TableCell className="text-sm px-4 py-2"> $ 52,006.98 </TableCell>
                    <TableCell className="text-sm px-4 py-2">6.50%</TableCell>
                    <TableCell className="text-sm px-4 py-2">  $ 3,080,560.48  </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2">  $ 25,159.96  </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="text-sm px-4 py-2">4</TableCell>
                    <TableCell className="text-sm px-4 py-2"> $ 59,672.94 </TableCell>
                    <TableCell className="text-sm px-4 py-2">7.46%</TableCell>
                    <TableCell className="text-sm px-4 py-2">  $ 3,193,574.10  </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2">  $ 26,844.97  </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="text-sm px-4 py-2">5</TableCell>
                    <TableCell className="text-sm px-4 py-2"> $ 67,625.11 </TableCell>
                    <TableCell className="text-sm px-4 py-2">8.45%</TableCell>
                    <TableCell className="text-sm px-4 py-2">  $ 3,310,699.02  </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2"> $ 28,642.82  </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="text-sm px-4 py-2">6</TableCell>
                    <TableCell className="text-sm px-4 py-2"> $ 75,874.04 </TableCell>
                    <TableCell className="text-sm px-4 py-2">9.48%</TableCell>
                    <TableCell className="text-sm px-4 py-2">  $ 3,432,083.81  </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2">  $ 30,561.09  </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="text-sm px-4 py-2">7</TableCell>
                    <TableCell className="text-sm px-4 py-2"> $ 84,430.67 </TableCell>
                    <TableCell className="text-sm px-4 py-2">10.55%</TableCell>
                    <TableCell className="text-sm px-4 py-2">  $ 3,557,882.38  </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2">  $ 32,607.82  </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="text-sm px-4 py-2">8</TableCell>
                    <TableCell className="text-sm px-4 py-2"> $ 93,306.34 </TableCell>
                    <TableCell className="text-sm px-4 py-2">11.66%</TableCell>
                    <TableCell className="text-sm px-4 py-2">  $ 3,688,254.17  </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2">  $ 34,791.62  </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="text-sm px-4 py-2">9</TableCell>
                    <TableCell className="text-sm px-4 py-2"> $ 102,512.81 </TableCell>
                    <TableCell className="text-sm px-4 py-2">12.81%</TableCell>
                    <TableCell className="text-sm px-4 py-2">  $ 3,823,364.34  </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2">  $ 37,121.68  </TableCell>
                  </TableRow>

                  <TableRow className="border-b-yellow-200">
                    <TableCell className="text-sm px-4 py-2">10</TableCell>
                    <TableCell className="text-sm px-4 py-2">  $ 112,062.26  </TableCell>
                    <TableCell className="text-sm px-4 py-2">14.01%</TableCell>
                    <TableCell className="text-sm px-4 py-2">   $ 3,963,384.01   </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2">   $ 39,607.79   </TableCell>
                  </TableRow>
                  
                  <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">10 Year Totals</TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                      $729,601.53
                    </TableCell>
                    <TableCell className="text-sm px-4 py-2"></TableCell>
                    <TableCell className="th-8 text-sm py-0.5 px-4 text-black font-medium">
                      $1,186,101.05
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right font-medium">
                      $301,019.06
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="grid [grid-template-columns:3fr_2fr]">
              <div className="border bg-[#f0fdf4] hover:bg-[#f0fdf4] border-green-200 rounded-lg overflow-x-auto mr-3 mb-3">
                <Table>
                  <TableRow className="border-b-0">
                      <TableHead className="h-0 w-28 px-4 py-0"></TableHead>
                      <TableHead className="h-0 w-28 px-4 py-0"></TableHead>
                      <TableHead className="h-0 w-28 px-4 py-0"></TableHead>
                    </TableRow>
                  <TableRow className="border-b-0 bg-[#f0fdf4] hover:bg-[#f0fdf4]">
                    <TableHead colSpan={2} className="h-8 w-28 text-black text-right text-base px-2 py-0.5">
                      Cashflow ROI Over 10 Years
                    </TableHead>
                    <TableHead className="h-8 w-28 text-black text-left text-base px-2 py-0.5 pl-3">
                      91.20%
                    </TableHead>
                  </TableRow>
                </Table>
              </div>

              <div className="border bg-[#f0fdf4] hover:bg-[#f0fdf4] border-green-200 rounded-lg overflow-x-auto mb-3">
                <Table>
                  <TableRow className="border-b-0">
                      <TableHead className="h-0 w-28 px-4 py-0"></TableHead>
                      <TableHead className="h-0 w-28 px-4 py-0"></TableHead>
                    </TableRow>
                  <TableRow className="border-b-0 bg-[#f0fdf4] hover:bg-[#f0fdf4]">
                    <TableHead className="h-8 w-28 text-black text-left text-base px-2 py-0.5">
                      Equity ROI Over 10 Years
                    </TableHead>
                    <TableHead className="h-8 w-28 text-black text-right text-base px-4 py-0.5">
                      <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <div className="relative flex items-center justify-end gap-1.5">
                            <div className="relative">
                              186% 
                            </div>
                            <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[250px] [&_strong]:font-semibold [&_b]:font-semibold ">
                          <p className="text-xs text-center font-normal">
                          These ROI figures represent equity growth from appreciation and loan amortization as a percentage of your initial equity investment. While not immediately accessible, they reflect the long-term compounding effect of owning stabilized income property
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    </TableHead>
                  </TableRow>
                </Table>
              </div>
            </div>

            <div className="grid [grid-template-columns:4fr_1fr]">  
              <div className="border bg-[#f0fdf4] hover:bg-[#f0fdf4] border-green-200 rounded-lg overflow-x-auto mr-3">
                <Table>
                  <TableRow className="border-b-0">
                      <TableHead className="h-0 w-28 px-4 py-0"></TableHead>
                      <TableHead className="h-0 w-28 px-4 py-0"></TableHead>
                      <TableHead className="h-0 w-28 px-4 py-0"></TableHead>
                      <TableHead className="h-0 w-28 px-4 py-0"></TableHead>
                    </TableRow>
                  <TableRow className="border-b-0 bg-[#f0fdf4] hover:bg-[#f0fdf4]">
                    <TableHead colSpan={3} className="h-8 w-28 text-black text-left text-base px-4 py-0.5">
                      Total Equity & Cash Flow Generated Over 10 Years
                    </TableHead>
                    <TableHead className="h-8 w-28 text-black text-left text-base px-2 py-0.5">
                      <span className="pl-2">$ 2,216,721.65 </span>
                    </TableHead>
                  </TableRow>
                </Table>
              </div>

              <div className="border bg-[#f0fdf4] hover:bg-[#f0fdf4] border-green-200 rounded-lg overflow-x-auto">
                <Table>
                  <TableRow className="border-b-0">
                      <TableHead className="h-0 w-28 px-4 py-0"></TableHead>
                    </TableRow>
                  <TableRow className="border-b-0 bg-[#f0fdf4] hover:bg-[#f0fdf4]">
                    <TableHead className="h-8 w-28 text-black text-right text-base px-4 py-0.5">
                    Combined ROI &nbsp; 277.09%
                    </TableHead>
                  </TableRow>
                </Table>
              </div>
            </div>
          </div>

          <div
            className="bg-white rounded-lg p-3 min-w-0 text-sm"
            style={{
              boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
            }}
          >
            <p className="text-sm text-black mb-2"><strong className="font-semibold">Disclosure:</strong></p>
            <p className="text-sm text-black mb-2">This simulation is designed to provide investors with a grounded estimate of income property performance based on a limited set of key assumptions. To ensure accuracy and realism, the purchase price and loan amount are calculated under preset lender-style constraints, including minimum DSCR requirements and maximum LTV ratios, where “V” represents the lesser of the property’s market value or purchase price.</p>
            <p className="text-sm text-black mb-2">Future cash flow projections account for the user’s selected rent increase assumptions as well as modeled expense growth. For clarity and usability, certain parameters are standardized and not user-controlled, including DSCR thresholds, LTV limits, and the operating expense ratio used to derive NOI. The amortization is also set at 30 years. In addition, the market cap rate is strategically pegged to the chosen interest rate, which may not always reflect unique market conditions but provides a simplified baseline for typical income property scenarios.</p>
            <p className="text-sm text-black mb-2">Cash Flow ROI reflects actual spendable income received over 10 years. Equity ROI reflects wealth created through appreciation and loan balance reduction. While not immediately spendable, this equity is still a real return. Investors can choose to unlock it through a refinance or sale, but doing so depends on financing conditions and market timing. Combined ROI simply adds both measures together and should not be confused with pure cash returns.</p>
            <p className="text-sm text-black mb-2">This tool is not intended to replace detailed underwriting or property-specific due diligence. Results are for illustrative purposes only and should be viewed as directional estimates, not guarantees of performance. Investors are strongly encouraged to conduct independent financial analysis and consult qualified professionals before making investment decisions.</p>
          </div>

          <div className="flex items-center justify-between pt-1">
              <div className="flex items-center space-x-2">
                <Link to="/tools">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center space-x-2 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))] hover:bg-[hsl(var(--secondary))]/10"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm">Back to Tools</span>
                  </Button>
                </Link>
              </div>
              <div className="flex items-center space-x-3">
                <Link to="/tools">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center space-x-0 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))] hover:bg-[hsl(var(--secondary))]/10"
                  >
                    <Save className="w-4 h-4" />
                    <span className="text-sm"> Save Scenario</span>
                  </Button>
                </Link>

                <Link to="/tools">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center space-x-0 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))] hover:bg-[hsl(var(--secondary))]/10"
                  >
                    <Download className="w-4 h-4" />
                    <span className="text-sm"> Create PDF</span>
                  </Button>
                </Link>
              </div>
          </div>
        </div>
        
      </div>
    </Layout>
  );
};
export default Calculator;
