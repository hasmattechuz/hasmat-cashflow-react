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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Info,
  InfoIcon,
  Printer,
  Save,
} from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { useState, useRef } from "react";

import PropertyImg1 from "@/assets/property1.jpg";
import PropertyImg2 from "@/assets/property2.jpg";
import PropertyImg3 from "@/assets/property3.jpg";
import PropertyImg4 from "@/assets/property4.jpg";
import PropertyImg5 from "@/assets/property5.jpg";
import PropertyImg6 from "@/assets/property6.jpg";
import { Textarea } from "@/components/ui/textarea";
import { TooltipArrow } from "@radix-ui/react-tooltip";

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

const IPVE = () => {
  // Purchase Price Section
  const [purchasePrice, setPurchasePrice] = useState(200000);
  const [criticalCapExRequirements, setCriticalCapExRequirements] =
    useState(0);
  const [assessedValueForTax, setAssessedValueForTax] = useState(0);
  const [assessedValuePercentage, setAssessedValuePercentage] = useState(80);

  // Current Operational Amounts
  const [currentGrossIncome, setCurrentGrossIncome] = useState(27050);
  const [currentVacancyAllowance, setCurrentVacancyAllowance] = useState(1315);
  const [currentVacancyPercentage, setCurrentVacancyPercentage] = useState(5.0);
  const [currentManagementFee, setCurrentManagementFee] = useState(2434.5);
  const [currentManagementPercentage, setCurrentManagementPercentage] =
    useState(9.0);
  const [currentBadDebt, setCurrentBadDebt] = useState(131.5);
  const [currentBadDebtPercentage, setCurrentBadDebtPercentage] = useState(0.5);

  // Buyer's Operational Plan
  const [projectedGrossIncome, setProjectedGrossIncome] = useState(29550);
  const [projectedVacancyAllowance, setProjectedVacancyAllowance] =
    useState(1440);
  const [projectedManagementFee, setProjectedManagementFee] = useState(2659.5);
  const [projectedBadDebt, setProjectedBadDebt] = useState(144);

  // Expenses Expected to Change
  const [projectedPropertyTaxes, setProjectedPropertyTaxes] = useState(3429.17);
  const [projectedInsurance, setProjectedInsurance] = useState(2416);

  // Expenses That Usually Remain Constant
  const [currentMaintenance, setCurrentMaintenance] = useState(3200);
  const [currentWaterTrash, setCurrentWaterTrash] = useState(0);
  const [currentElectricity, setCurrentElectricity] = useState(0);
  const [currentLandscaping, setCurrentLandscaping] = useState(0);
  const [currentMiscExpenses, setCurrentMiscExpenses] = useState(0);
  const [otherCurrentExpenses, setOtherCurrentExpenses] = useState(0);

  // Bank Required Reserves
  const [replacementReserves, setReplacementReserves] = useState(125);

  // Rent table data
  const [baseRents, setBaseRents] = useState([
    { suiteApt: "", description: "", baseRent: 26300, ancillaryIncome: 750 },
  ]);

  // Projected rents data
  const [projectedRents, setProjectedRents] = useState([
    {
      suiteApt: "",
      description: "",
      pricePerSqFt: 0,
      squareFeet: 0,
      perSquareFeet: 0,
      totalRent: 28800,
    },
  ]);

  // Loan Details
  const [downPaymentPercent, setDownPaymentPercent] = useState(28.79);
  
  // DSCR data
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

  const [highlightRow, setHighlightRow] = useState(false);

  // Calculations
  const increaseInValue = (Number(purchasePrice) / 100) * 19.1;
  const projectedValuePercent = 80.0;

  // Current yearly calculations
  const currentGrossIncomeYearly = currentGrossIncome * 12;
  const currentVacancyAllowanceYearly = currentVacancyAllowance * 12;
  const currentManagementFeeYearly = currentManagementFee * 12;
  const currentBadDebtYearly = currentBadDebt * 12;

  // Projected yearly calculations
  const projectedGrossIncomeYearly = projectedGrossIncome * 12;
  const projectedVacancyAllowanceYearly = projectedVacancyAllowance * 12;
  const projectedManagementFeeYearly = projectedManagementFee * 12;
  const projectedBadDebtYearly = projectedBadDebt * 12;

  // Projected yearly expenses
  const projectedPropertyTaxesYearly = projectedPropertyTaxes * 12;
  const projectedInsuranceYearly = projectedInsurance * 12;

  // Constant expenses yearly
  const currentMaintenanceYearly = currentMaintenance * 12;
  const replacementReservesYearly = replacementReserves * 12;

  // Total calculations
  const underwrittenExpensesDeductions =
    (currentVacancyAllowanceYearly +
      currentManagementFeeYearly +
      currentBadDebtYearly +
      projectedPropertyTaxesYearly +
      projectedInsuranceYearly +
      currentMaintenanceYearly +
      replacementReservesYearly) /
    12;
  const buyerProjectedExpensesDeductions =
    (projectedVacancyAllowanceYearly +
      projectedManagementFeeYearly +
      projectedBadDebtYearly +
      projectedPropertyTaxesYearly +
      projectedInsuranceYearly +
      currentMaintenanceYearly +
      replacementReservesYearly) /
    12;

  const underwrittenNetOperatingIncome =
    currentGrossIncome - underwrittenExpensesDeductions;
  const buyerProjectedNetOperatingIncome =
    projectedGrossIncome - buyerProjectedExpensesDeductions;

  const underwrittenCapRate =
    ((underwrittenNetOperatingIncome * 12) / Number(purchasePrice)) * 100;
  const buyerProjectedCapRate =
    ((buyerProjectedNetOperatingIncome * 12) / Number(purchasePrice)) * 100;

  // Rent totals
  const totalBaseRent = baseRents.reduce((sum, rent) => sum + rent.baseRent, 0);
  const totalAncillaryIncome = baseRents.reduce(
    (sum, rent) => sum + rent.ancillaryIncome,
    0
  );
  const totalActualGrossIncome = totalBaseRent + totalAncillaryIncome;

  const totalProjectedRent = projectedRents.reduce(
    (sum, rent) => sum + rent.totalRent,
    0
  );
  const totalProjectedAncillaryIncome = 750; // Fixed as per image
  const totalProjectedGrossIncome =
    totalProjectedRent + totalProjectedAncillaryIncome;

  // Loan calculations
  const downPaymentAmount = (Number(purchasePrice) * downPaymentPercent) / 100;
  const closingCost = 58000;
  const loanPoints = (Number(purchasePrice) * 1.0) / 100;
  const totalInvestment = downPaymentAmount + closingCost + loanPoints;

  const loanAmount = Number(purchasePrice) - downPaymentAmount;
  const loanToValue = (loanAmount / Number(purchasePrice)) * 100;
  const monthlyPayment = 11198.64; // This would be calculated based on loan terms

  const underwrittenNetOperatingIncomeYearly =
    underwrittenNetOperatingIncome * 12;

  // DSCR calculation
  const actualDSCR = 1.25;

  // Cash flow projections
  const cashFlowROI = 7660050.4;
  const actualCashFlow = 4.39;

  // Current Operational Amounts data
  const operationalAmounts = [
    {
      description: "Current Gross Income",
      monthly: currentGrossIncome,
      percentage: "-",
      annual: currentGrossIncomeYearly,
      tooltiptext: `<p>Enter income details in Financials- Section 2. Once completed, the values will display here for quick reference.</p>`,
      isEditable: false,
    },
    {
      description: "Current Vacancy Allowance - Per Bank Guidelines",
      monthly: currentGrossIncome * (currentVacancyPercentage / 100),
      percentage: currentVacancyPercentage,
      annual: currentGrossIncome * 12 * (currentVacancyPercentage / 100),
      tooltiptext: `<p><b>View the tutorial video titled "Vacancy Allowance" above. <br> Enter no less than 5%,</b> even if the current rate is lower,
      <b>unless you have strong justification and lender approval.</b> </p>`,
      isEditable: true,
    },
    {
      description: "Current Management Fee- Per Bank Guidelines",
      monthly: currentGrossIncome * (currentManagementPercentage / 100),
      percentage: currentManagementPercentage,
      annual: currentGrossIncome * 12 * (currentManagementPercentage / 100),
      tooltiptext: `<p><b>Use the following industry standards for management fees.</b></p>
      <p class="mb-0.5"><b>Self-management or below-market fees</b> are rarely accepted by lenders or buyers as reliable benchmarks. </p>
      <p class="mb-0.5"><b>5–15 units: 6%</b> </p>
      <p class="mb-0.5"><b>16–50 units (no onsite staff): 8–9%</b> </p>
      <p class="mb-0.5"><b>50+ units: 4% if landlord pays onsite staff; otherwise, use 6–8%.</b></p>`,
      isEditable: true,
    },
    {
      description: "Bad Debt",
      monthly: currentGrossIncome * (currentBadDebtPercentage / 100),
      percentage: currentBadDebtPercentage,
      annual: currentGrossIncome * 12 * (currentBadDebtPercentage / 100),
      tooltiptext: `<p><b>Enter the seller’s reported bad debt as a percentage of scheduled base rent.</b> This reflects <b>rental income that was uncollected</b> under their management.</p>`,
      isEditable: true,
    },
  ];

  const updateOperationalAmount = (
    index: number,
    field: string,
    value: number
  ) => {
    if (index === 1 && field === "percentage") {
      setCurrentVacancyPercentage(value);
    } else if (index === 2 && field === "percentage") {
      setCurrentManagementPercentage(value);
    } else if (index === 3 && field === "percentage") {
      setCurrentBadDebtPercentage(value);
    }
  };

  // Buyer's Operational Plan data
  const buyerOperationalPlan = [
    {
      description: "Vacancy Allowance - Per Bank Guidelines",
      monthly: projectedVacancyAllowance,
      percentage: "5.000%",
      annual: projectedVacancyAllowanceYearly,
      tooltiptext: `<p class="mb-0.5"> <b>View the tutorial video titled "Vacancy Allowance" above.</b></p>
      <p class="mb-0.5"> It is recommended to <b>use the current vacancy rate.</b> However, if that rate is <b>unusually high</b>
      and you’re confident you can improve it, or if it <b>unusually low</b> and you don't believe it, <b>enter the adjusted percentage you believe is achievable.</b> </p>`,
      hasCheckmark: true,
      isEditable: false,
    },
    {
      description: "Management Fee - Per Bank Guidelines",
      monthly: projectedManagementFee,
      percentage: "9.000%",
      annual: projectedManagementFeeYearly,
      tooltiptext: `<p class="mb-0.5"><b>5–15 units: 6% </b></p>
      <p class="mb-0.5"><b>16–50 units (no onsite staff): 8–9%</b> </p>
      <p class="mb-0.5"><b>50+ units: 4%, if landlord pays onsite staff.</b> </p>
      <p class="mb-0.5"><b>If not, use 6–8% to account for added management involvement.</b>
      </p>`,
      hasCheckmark: true,
      isEditable: false,
    },
    {
      description: "Property Taxes - Per Bank Guidelines",
      monthly: projectedBadDebt,
      percentage: "0.500%",
      annual: projectedBadDebtYearly,
      tooltiptext: `<p>What percentage of bad debt do you expect under your ownership? Enter that percentage here.</p>`,
      hasCheckmark: true,
      isEditable: false,
    },
  ];

  // Add separate state for each rating input
  const [rating1, setRating1] = useState("");
  const [rating2, setRating2] = useState("");
  const [rating3, setRating3] = useState("");
  const [rating4, setRating4] = useState("");
  const [rating5, setRating5] = useState("");
  const [rating6, setRating6] = useState("");
  const [rating7, setRating7] = useState("");
  const [rating8, setRating8] = useState("");
  const [rating9, setRating9] = useState("");
  const ratingOptions = ["0", "1", "2", "3", "3.5", "4", "4.5", "5"];

  // Rating Input Component that allows both typing and selection
  const RatingInput = ({ 
    value, 
    onChange, 
    placeholder = "Enter or Select" 
  }: { 
    value: string; 
    onChange: (value: string) => void; 
    placeholder?: string; 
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
            className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 pr-8 focus-visible:ring-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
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
        <PopoverContent className="w-32 p-0 bg-white border border-gray-200 shadow-lg rounded-md z-50" align="end">
          <div className="max-h-48 overflow-auto">
            {ratingOptions.map((option) => (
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

  const PercentageInput = ({
    value,
    onChange,
    step = 1,
    min = 0,
    max = 100,
    readOnly = false,
    onActiveChange, // optional callback for focus/blur
  }: {
    value: number;
    onChange: (val: number) => void;
    step?: number;
    min?: number;
    max?: number;
    readOnly?: boolean;
    onActiveChange?: (active: boolean) => void;
  }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (readOnly) return;
      const val = e.target.value.replace("%", "");
      onChange(Number(val));
    };

    return (
      <div className="relative flex items-center w-40 border border-[hsl(var(--gold))] rounded-md overflow-hidden">
        <input
          type="text"
          value={value ? `${value}%` : ""}
          onChange={handleChange}
          onFocus={() => onActiveChange?.(true)} // focus in
          onBlur={() => onActiveChange?.(false)} // focus out
          readOnly={readOnly}
          placeholder="Enter or Select %"
          className="placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 flex-1 bg-white text-sm py-1 w-full rounded-md px-2 focus:outline-none pr-6"
        />
        <div className="absolute right-1 text-black flex flex-col">
          <button
            type="button"
            onClick={() =>
              value + step <= max && onChange(Number((value + step).toFixed(2)))
            }
            className="p-0 text-xs group leading-none hover:text-[hsl(var(--gold))]"
          >
            <svg
              className="w-2.5 h-2.5"
              width="7"
              height="5"
              viewBox="0 0 7 5"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M0 4.5H7L3.5 0L0 4.5Z" fill="currentColor" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() =>
              value - step >= min && onChange(Number((value - step).toFixed(2)))
            }
            className="p-0 text-xs leading-none hover:text-[hsl(var(--gold))]"
          >
            <svg
              className="w-2.5 h-2.5"
              width="7"
              height="5"
              viewBox="0 0 7 5"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M0 0H7L3.5 4.5L0 0Z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>
    );
  };

  const [LoanTermYearsSelect, setLoanTermYearsSelect] = useState("");
  const [InterestOnlyPeriodYearsSelect, setInterestOnlyPeriodYearsSelect] = useState("");
  const [MinDebtServiceCoverageRatioSelect, setMinimumDebtServiceCoverageRatioSelect] = useState("");
  const [MinDebtLoanToValueLTVSelect, setMinDebtLoanToValueLTVSelect] = useState("");
  const [YearsSelect, setYearsSelect] = useState("");

  return (
    <Layout>
      <div className="min-h-screen p-6 py-0 px-0 [&_b]:font-semibold">
        <div className="space-y-3">
          {/* Back Button */}
          <div className="flex items-center justify-between mb-3">
            <Link to="/tools">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-2 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))] hover:bg-[hsl(var(--secondary))]/10"
              >
                <ArrowLeft className="w-3 h-3" />
                <span className="text-sm">Back to Tools</span>
              </Button>
            </Link>

            <Link to="/tools">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-0 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))] hover:bg-[hsl(var(--secondary))]/10"
              >
                <Save className="w-4 h-4" />
                <span className="text-sm">View Saved Scenarios</span>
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
                IPVE- Income Property Value Estimator
              </h1>
            </div>
            <div
              className="bg-white rounded-lg p-3"
              style={{
                boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
              }}
            >
              <h2 className="text-sm font-semibold text-black mb-1">
                What is this property really worth?
              </h2>
              <p className="text-sm text-gray-600">
                Quickly estimate the true value of any income-producing property. Analyze income, expenses, cap rates, and projected returns to determine an accurate and reliable property valuation.
              </p>
            </div>
          </div>

          {/* Video Training Section */}
          <div className="grid grid-cols-[auto_1fr] gap-4 mb-3">
            {/* Main Video */}
            <div
              className="bg-white rounded-lg p-3"
              style={{
                boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
              }}
            >
              <h2 className="text-sm font-semibold text-black mb-2">
                IPVE - Main tutorial video
              </h2>
              <div className="w-48 h-32 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  src={PropertyImg1}
                  alt="property"
                />
                <div className="absolute cursor-pointer w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <div className="w-0 h-0 border-l-[6px] border-l-gray-600 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent ml-0.5"></div>
                </div>
              </div>
            </div>

            {/* Training Videos */}
            <div
              className="bg-white rounded-lg p-3 min-w-0"
              style={{
                boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
              }}
            >
              {/* <h2 className="text-sm font-semibold text-black mb-4">
                Tutorial Videos
              </h2> */}
              <div className="relative min-w-0">
                {/* Left Arrow */}
                <button
                  onClick={() => scrollTrainingVideos("left")}
                  className="absolute left-0 mt-[10px] top-1/2 z-10 p-1 bg-white rounded-full shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
                  style={{
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <ChevronLeft className="w-3 h-3 text-gray-600" />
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
                  {[
                    {
                      title: "NOI/GOI",
                      image: PropertyImg2,
                      alt: "NOI/GOI Tutorial",
                    },
                    {
                      title: "Rent Increase",
                      image: PropertyImg3,
                      alt: "Rent increased Tutorial",
                    },
                    {
                      title: "Cap rate",
                      image: PropertyImg4,
                      alt: "Cap rate Tutorial",
                    },
                    {
                      title: "Interest rates",
                      image: PropertyImg5,
                      alt: "Interest rates Tutorial",
                    },
                    {
                      title: "NOI/GOI",
                      image: PropertyImg6,
                      alt: "NOI/GOI Tutorial",
                    },
                  ].map((item, index) => (
                    <div key={index}>
                      <h5 className="text-sm font-semibold text-black text-center mb-2">
                        {item.title}
                      </h5>
                      <div className="w-48 h-32 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden relative">
                        <img
                          className="w-full h-full object-cover"
                          src={item.image}
                          alt={item.alt}
                        />
                        <div className="absolute cursor-pointer w-8 h-8 bg-white rounded-full flex items-center justify-center">
                          <div className="w-0 h-0 border-l-[6px] border-l-gray-600 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent ml-0.5" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right Arrow */}
                <button
                  onClick={() => scrollTrainingVideos("right")}
                  className="absolute right-0 mt-[10px] top-1/2 z-10 p-1 bg-white rounded-full shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
                  style={{
                    transform: "translate(50%, -50%)",
                  }}
                >
                  <ChevronRight className="w-3 h-3 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
          
            <div className="border border-t-0 rounded-lg overflow-x-auto mb-3">
              <Table className="w-full border-collapse bg-white">
                <TableHeader className="invisible border-0 bg-transparent">
                  <TableRow className="bg-transparent border-0 invisible">
                    <TableHead className="h-0 text-black px-4 py-0 border-0"></TableHead>
                    <TableHead className="h-0 text-black px-4 py-0 border-0 w-[180px]"></TableHead>
                    <TableHead className="h-0 text-black px-4 py-0 border-0 w-[360px]"></TableHead>
                    <TableHead className="h-0 text-black px-4 py-0 border-0 w-[180px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      Market Cap Rate for Value
                    </TableCell>
                    <TableCell colSpan={3} className="h-8 text-sm py-0.5 px-4 text-black">
                      <div className="flex gap-2">
                        <div className="relative max-w-[160px]">
                          <Input
                            type="text"
                            placeholder="Enter %"
                            value={``}
                            className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                          />
                        </div>
                        <Link className="h-30 inline-flex px-3 py-1 items-cente bg-transparentr space-x-2 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))] rounded-md text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-gold text-black hover:bg-gold-dark font-medium" 
                        to="https://chatgpt.com/#q=I%20want%20to%20estimate%20the%20market%20cap%20rate%20for%20valuing%20my%20income%20property.%20What%20specific%20details%20about%20my%20property%20do%20you%20need%20to%20provide%20an%20accurate%20cap%20rate%20range%3F%20Remember%2C%20I%20do%20not%20need%20a%20valuation%20%E2%80%94%20I%20only%20need%20an%20accurate%20cap%20rate%20range.">
                          <span className="text-sm">
                            Get AI Market Cap Rate Estimate
                          </span>
                        </Link>
                      </div>
                    </TableCell>
                    <TableCell
                      colSpan={2}
                      className="h-8 text-sm py-0.5 px-4 text-black"
                    >
                      
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black bg-yellow-100 align-top">
                      Estimated Market Value
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black bg-yellow-100 align-top">
                      <TooltipProvider>
                        <Tooltip open={true}>
                          <TooltipTrigger>
                            <div className="relative flex items-center gap-0">
                              <div className="relative w-40">
                                <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                                  $
                                </span>
                                <Input
                                  type="number"
                                  placeholder="Enter"
                                  value={criticalCapExRequirements}                                 
                                  className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                                />
                              </div>
                              <InfoIcon className="w-[0px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none invisible" />
                            </div>
                          </TooltipTrigger>
                          <TooltipContent side="right" align="start" sideOffset={20} className="max-w-[500px] [&_strong]:font-semibold [&_b]:font-semibold bg-yellow-100 rounded border-1 border-yellow-500 shadow-none">
                            <p className="font-normal">
                              The estimated values won't be accurate until you finish inputting the complete and accurate financials below.
                            </p>
                            <TooltipArrow className="fill-yellow-200 w-4 h-2" />
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </TableCell>

                    <TableCell colSpan={3} className="pb-10">

                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
  
            <div
              className="bg-white rounded-lg p-3 mb-3"
              style={{
                boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-[100%] gap-6 mb-0">
                {/* Left Column - Inputs */}
                <div className="space-y-1">
                  {/* Critical CapEx Requirements */}
                  <div className="flex items-center space-x-4 w-full">
                    <label className="text-sm font-medium text-black whitespace-nowrap w-[calc(50%-205px)]">
                     Critical CapEx Needed (Next 12 Months Only)
                    </label>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <div className="relative flex items-center gap-1.5">
                            <div className="relative w-40">
                              <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                                $
                              </span>
                              <Input
                                type="number"
                                placeholder="Enter"
                                value={criticalCapExRequirements}
                                onChange={(e) =>
                                  setCriticalCapExRequirements(
                                    Number(e.target.value)
                                  )
                                }
                                className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                              />
                            </div>
                            <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[370px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold ">
                          <p><b>May Affect the Estimated Market Value</b></p>
                          <p>Only enter an amount if the expense is urgent, unavoidable, clearly needed, and expected within the next 12 months. Entering a value here will adjust the property’s estimated market value. <b> The market cap rate assumes a stabilized property, free from major deferred maintenance.</b> Consider completing the necessary repairs to prevent this item from impacting your property’s value.</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>

                  {/* Assessed Value for Property Tax Purposes */}
                  <div className="flex items-center space-x-4">
                    <label className="text-sm font-medium text-black whitespace-nowrap w-[calc(50%-205px)]">
                      Assessed Value for Property Tax Purposes
                    </label>
                    <div className="flex space-x-1">
                      <div className="relative w-40">
                        <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                          $
                        </span>
                        <Input
                          type="number"
                          placeholder="Enter"
                          value={assessedValueForTax}
                          onChange={(e) =>
                            setAssessedValueForTax(Number(e.target.value))
                          }
                          className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] focus-visible:ring-0"
                        />
                      </div>
                      <div className="relative w-40 flex">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <PercentageInput
                                  value={assessedValuePercentage}
                                  onChange={setAssessedValuePercentage}
                                  step={0.5}
                                />
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[650px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold z-[51]">
                              <p>
                                <strong>List of Non-Disclosure States:</strong>
                              </p>
                              <p className="font-normal mb-1">
                                Texas, Alaska, Idaho, Kansas, Louisiana,
                                Mississippi, Missouri, Montana, New Mexico, North
                                Dakota, Utah, and Wyoming.
                              </p>
                              <p className="mb-1">
                                <strong>Note:</strong> <br /> These are <b>non-disclosure states</b>, meaning real estate sales prices are not reported to the county assessor. As a result, banks typically estimate the assessed value for property tax purposes at approximately <b> 80%</b> of the projected sales price to account for potential reassessment. Unless the property is already assessed at more than 80% of the purchase price, in which case the current assessment will be used.
                              </p>
                              <p className="mb-1">
                                If your property is located <b> in a non-disclosure state, we recommend setting this field to 80% </b>(of the estimated market value) to approximate the future property tax liability from a buyer’s perspective. <b> After doing this, look at the field titled "Assessed Value for Property Tax Purposes", If your current assessed value is already higher than this: adjust this ratio "up" to at least match your current assessed value.</b>
                              </p>
                              <p className="mb-1">
                                Ownership changes typically trigger reassessment, meaning the buyer will not inherit your current assessed value. Instead, they will likely use the bank’s estimation method when evaluating the property’s tax burden.
                              </p>
                              <p className="mb-1">
                                <b>For all other states,</b> where sales prices are publicly disclosed, you may assume the assessed value will equal the full sales price, so <b>set this at 100%</b>
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <TooltipProvider>
                          
                        <Tooltip open={true}>
                          <TooltipTrigger>
                            <div className="relative flex items-center gap-0">
                             <InfoIcon className="w-[0px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none invisible" />
                            </div>
                          </TooltipTrigger>
                          <TooltipContent side="right" align="end" sideOffset={10} className="max-w-[400px] [&_strong]:font-semibold [&_b]:font-semibold bg-yellow-100 rounded border-1 border-yellow-500 shadow-none -mb-2">
                            <p className="font-normal">
                              Hover over this field for detailed input guidance. Use <b> 80% of the sales price in non-disclosure states,</b> and <b> 100%</b> in all other states.
                            </p>
                            <TooltipArrow className="fill-yellow-200 w-4 h-2" />
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          

          {/* Main Content */}
          <div
            className="bg-white rounded-lg p-3"
            style={{
              boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
            }}
          >
            
            {/* Financials Section 1 */}
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-secondary mb-2 bg-[#e7e6e6] py-2 px-3 rounded">
                Financials- Section 1
              </h3>

              {/* Current Operational Amounts Table */}
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="h-8 text-black text-left text-sm px-4 py-1 w-1/2">
                        &nbsp;
                      </TableHead>
                      <TableHead className="h-8 text-black text-left text-sm px-4 py-1 w-[140px]">
                        Monthly
                      </TableHead>
                      <TableHead className="h-8 text-black text-left text-sm px-4 py-1 w-[100px]"></TableHead>
                      <TableHead className="h-8 text-black text-right text-sm px-4 py-1 w-[140px]">
                        Yearly
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                      <TableRow>
                        <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                         Current Gross Income
                        </TableCell>
                        <TableCell className="h-8 text-sm px-4 py- py-0.5 w-[140px]">
                          $ 33,260.00 
                        </TableCell>
                        <TableCell className="h-8 text-sm px-4 py- py-0.5 w-[100px]">
                         
                        </TableCell>
                        <TableCell className="h-8 text-right text-sm px-4 py- py-0.5 w-[140px]">
                          $ 399,120.00 
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                         Potential- Gross Income
                        </TableCell>
                        <TableCell className="h-8 text-sm px-4 py- py-0.5 w-[140px]">
                          $ 35,060.00 
                        </TableCell>
                        <TableCell className="h-8 text-sm px-4 py- py-0.5 w-[100px]">
                         
                        </TableCell>
                        <TableCell className="h-8 text-right text-sm px-4 py- py-0.5 w-[140px]">
                           $ 420,720.00 
                        </TableCell>
                      </TableRow>                   
                  </TableBody>
                </Table>
              </div>

              <div className="mb-2 mt-4">
                <h3 className="text-sm font-semibold text-black">
                  Projected Expenses & Deductions - Per Bank Guidelines
                </h3>
              </div>

              {/* Buyer's Operational Plan Table */}
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-1/2">
                        &nbsp;
                      </TableHead>
                      <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-[140px]">
                        Monthly
                      </TableHead>
                      <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-[100px]"></TableHead>
                      <TableHead className="h-8 text-black text-right text-sm px-4 py-0.5 w-[140px]">
                        Annual
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        Vacancy Allowance - Per Bank Guidelines
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-[140px]">
                        $ 1,638.00 
                      </TableCell>
                      <TableCell className="h-8 text-sm px-2 py- py-0.5 w-[100px]">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <div className="relative w-24">
                                  <Input
                                    type="text"
                                    step="0.001"
                                    value={""}
                                    onChange={(e) => {
                                      const val = e.target.value.replace(
                                        "%",
                                        ""
                                      );
                                    }}
                                    className="flex w-full rounded-md px-3 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                                    readOnly
                                    placeholder="Enter %"
                                  />
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-xs [&_strong]:font-semibold [&_b]:font-semibold [&_p]:mb-1 z-[51]">
                              <p><b>View the tutorial video titled "Vacancy Allowance" above.</b></p>
                              <p><b>For accurate results, use figures acceptable to lenders.</b></p>
                              <p><b>Vacancy:</b></p>
                              <p>Use the greater of 5% or the actual vacancy rate, whichever is higher.</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                      <TableCell className="h-8 text-right text-sm px-4 py- py-1 w-[140px]">
                        $ 19,656.00 
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        Management Fee - Per Bank Guidelines
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-[140px]">
                         $ 2,993.40 
                      </TableCell>
                      <TableCell className="h-8 text-sm px-2 py- py-0.5 w-[100px]">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <div className="relative w-24">
                                  <Input
                                    type="text"
                                    step="0.001"
                                    value={""}
                                    onChange={(e) => {
                                      const val = e.target.value.replace(
                                        "%",
                                        ""
                                      );
                                    }}
                                    className="flex w-full rounded-md px-3 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                                    readOnly
                                    placeholder="Enter %"
                                  />
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-xs [&_strong]:font-semibold [&_b]:font-semibold z-[51]">
                              <p className="mb-1"><b>Use the following bank guidelines for management fees.</b> <br />
                              Self-management or below-market fees are rarely accepted by lenders or buyers as reliable benchmarks.</p>
                              <p className="mb-1"><b>5–15 units: 6%</b></p> 
                              <p className="mb-1"><b>16–50 units (no onsite staff): 8–9%</b> </p>
                              <p><b>50+ units: 4% if landlord pays onsite staff; otherwise, use 6–8% to account for the added managment involvement.</b> </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                      <TableCell className="h-8 text-right text-sm px-4 py- py-1 w-[140px]">
                         $ 35,920.80 
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        Property Taxes - Per Bank Guidelines
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-[140px]">
                        $
                        {projectedPropertyTaxes.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </TableCell>
                      <TableCell className="h-8 text-sm px-2 py- py-0.5 w-[100px]">
                        <div className="flex gap-2">
                          <TooltipProvider>
                            <Tooltip open={true}>
                              <TooltipTrigger>
                                <div className="relative flex items-center gap-1.5">
                                  <div className="relative w-24">
                                    <Input
                                      type="text"
                                      step="0.001"
                                      value={``}
                                      placeholder="Enter %"
                                      className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                                      readOnly
                                    />
                                  </div>
                                  <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none invisible" />
                                </div>
                              </TooltipTrigger>
                              <TooltipContent side="bottom" className="max-w-[250px] [&_strong]:font-semibold [&_b]:font-semibold bg-yellow-100 rounded border-0 shadow-none">
                                <p className="text-sm font-normal">
                                 The tax rate is listed in the county appraisal district's website or contact the local tax assessor’s office.
                                </p>
                                <TooltipArrow className="fill-yellow-200 w-4 h-2" />
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-right text-sm px-4 py- py-0.5 w-[140px]">
                         $ 55,282.39 
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        Insurance - Per Bank Guidelines
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-[140px]">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <div className="relative w-24">
                                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                                    $
                                  </span>
                                  <Input
                                    type="number"
                                    placeholder="Enter"
                                    value={""}
                                    onChange={(e) =>
                                      setCriticalCapExRequirements(
                                        Number(e.target.value)
                                      )
                                    }
                                    className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                                  />
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold ">
                              <p className="font-normal">
                                The buyer won’t receive your current rate. <b> Enter a realistic estimate</b>—banks will require a live quote during underwriting. Since obtaining one may be impractical, it’s recommended you <b>pad your actual insurance premium by 10% to 20%.</b>
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                      <TableCell className="text-sm px-4 py- py-1 w-[100px]">
                        <span>-</span>
                      </TableCell>
                      <TableCell className="h-8 text-right text-sm px-4 py- py-0.5 w-[140px]">
                        $ 31,891.20 
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Expenses That Usually Remain Constant */}
            <div className="mb-3 mt-11">
              <div className="mb-2 mt-4">
                <h3 className="text-sm font-semibold text-black mb-0.5">
                  Expenses & Deductions
                </h3>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableBody>
                    <TableRow>
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">
                          Bad Debt
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[140px]">    $ 163.80  </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[100px]">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <div className="relative w-24">
                                  <Input
                                    type="text"
                                    value={""}
                                    onChange={(e) => {
                                      const val = e.target.value.replace("%","");
                                    }}
                                    className="flex w-full rounded-md px-3 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                                    placeholder="Enter %"
                                  />
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent side="bottom" className="max-w-[270px] text-xs [&_strong]:font-semibold [&_b]:font-semibold [&_p]:mb-0">
                              <p> Represents your property’s actual bad debt as a percentage of scheduled base rent, reflecting rental income that was uncollected based on historical performance under your management.</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                      <TableCell className="h-8 text-right text-sm px-4 py- py-0.5 w-[140px]"> $ 1,965.60 </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-left w-1/2">
                        Current Maintenance
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 w-[140px]">
                        <div className="relative w-24">
                          <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                            $
                          </span>
                          <Input
                            type="number"
                            placeholder="Enter"
                            value={""}
                            onChange={(e) =>
                              setCurrentMaintenance(Number(e.target.value))
                            }
                            className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-[20px] focus-visible:ring-0"
                            readOnly
                          />
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[100px]"></TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-right w-[140px]">
                        <span className="text-black">
                           $ 9,000.00 
                        </span>
                      </TableCell>
                    </TableRow>
                    {[
                      {
                        label: "Current Water & Trash",
                        value: currentWaterTrash,
                        setter: setCurrentWaterTrash,
                      },
                      {
                        label: "Current Electricity",
                        value: currentElectricity,
                        setter: setCurrentElectricity,
                      },
                      {
                        label: "Current Landscaping",
                        value: currentLandscaping,
                        setter: setCurrentLandscaping,
                      },
                      {
                        label:
                          "Current Misc. Deductions, e. g. Rent Concessions",
                        value: currentMiscExpenses,
                        setter: setCurrentMiscExpenses,
                      },
                    ].map((expense, index) => (
                      <TableRow key={index}>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black w-1/2">
                          {expense.label}
                        </TableCell>
                        <TableCell className="py-0.5 px-4 w-[140px]">
                          <div className="relative w-24">
                            <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                              $
                            </span>
                            <Input
                              type="number"
                              placeholder="Enter"
                              value={""}
                              onChange={(e) =>
                                setCurrentMaintenance(Number(e.target.value))
                              }
                              className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-[20px] focus-visible:ring-0"
                              readOnly
                            />
                          </div>
                        </TableCell>
                        <TableCell className="h-8 text-sm px-4 py-0.5 w-[100px]"></TableCell>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-right w-[140px]">
                          <span className="text-black">
                            $ {(expense.value * 12).toLocaleString()}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-left w-1/2">
                        Current Other Expenses
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 w-[140px]">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <div className="relative w-24">
                                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                                    $
                                  </span>
                                  <Input
                                    type="number"
                                    placeholder="Enter"
                                    value={""}
                                    onChange={(e) =>
                                      setCriticalCapExRequirements(
                                        Number(e.target.value)
                                      )
                                    }
                                    className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                                  />
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold ">
                              <p className="font-normal">
                                Enter any applicable items not listed above. If there are multiple items, combine them and input the total here.
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[100px]"></TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-right w-[140px]">
                        <span className="text-black">$ -</span>
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black  w-1/2">
                        Replacement Reserves
                      </TableCell>

                      <TableCell className="h-8 text-sm py-0.5 px-4 w-[140px]">
                        $ 666.67 
                      </TableCell>

                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[100px]"></TableCell>

                      <TableCell className="h-8 text-sm py-0.5 px-4 text-right w-[140px]">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <div className="relative w-24">
                                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                                    $
                                  </span>
                                  <Input
                                    type="number"
                                    placeholder="Enter"
                                    value={""}
                                    onChange={(e) =>
                                      setReplacementReserves(
                                        Number(e.target.value)
                                      )
                                    }
                                    className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                                  />
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-xs text-left leading-[1.5] [&_strong]:font-semibold [&_b]:font-semibold">
                              <p><b>Replacement Reserves:</b></p>
                              <p>Typically required by agency lenders at <b> $250–$300 per unit per year.</b> Adjust based on property age and condition. These funds are set aside for major future repairs and replacements—essential for preserving asset value and preventing deferred maintenance.</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-left w-1/2">
                        <b>Total Expenses & Deductions</b>
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 w-[140px]">
                         $ 15,795.33 
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[100px]"></TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-right w-[140px]">
                         $ 189,543.99 
                      </TableCell>
                    </TableRow>

                  </TableBody>
                </Table>
              </div>
            </div>

            
            {/* Totals Section */}
            <div className="mb-3">
              <div className="border rounded-lg overflow-x-auto mb-2">
                <Table>
                  <TableBody>
                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black w-1/2">
                        <div className="flex items-center font-semibold">
                          Net Operating Income - Underwritten
                        </div>
                      </TableCell>

                      <TableCell className="h-8 text-sm py-0.5 px-4 w-[140px] font-semibold">
                       $ 17,464.67 
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 w-[100px] font-semibold">
                        
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-right w-[140px]">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <div className="font-semibold">
                                  $ 209,576.01
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-xs [&_strong]:font-semibold [&_b]:font-semibold text-left">
                              <p>This NOI is calculated using bank guideline minimums for projected expenses and deductions.</p>
                            </TooltipContent>
                          </Tooltip>
                      </TooltipProvider>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="border rounded-lg overflow-x-auto max-w-[735px] bg-yellow-100">
                <Table>
                  <TableBody>
                    <TableRow className="border-none">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        <b> Estimated Potential Value </b>
                      </TableCell>

                      <TableCell className="h-8 text-sm py-0.5 px-4 w-[160px]">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <div className="font-semibold">
                                   $ 3,449,066.05 
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[370px] text-xs [&_strong]:font-semibold [&_b]:font-semibold text-left">
                              <p>This <b>estimated potential value is based on the rent increase entered in the Pro Forma section.</b> It illustrates <b> how much value could be gained by achieving that increase</b> before listing the property. This approach is <b> often recommended in a seller’s market.</b> However, in a <b>soft market</b>, buyers tend to focus on properties with immediate and verifiable upside potential, so in that case, it may pay to <b> leave a little meat on the bone. If no rent increase is entered in the Pro Forma section, this value will match the Market Value above.</b></p>
                            </TooltipContent>
                          </Tooltip>
                      </TooltipProvider>
                      </TableCell>
                    </TableRow>

                    <TableRow className="font-semibold">
                      <TableCell colSpan={2} className="h-8 text-sm py-0.5 px-4 text-black">
                        Based on Achievable Immediate Rent Increase Below
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>

            <div className="mb-3">
              <div className="mb-2 mt-4">
                <div className="bg-yellow-100 px-4 py-2 rounded mb-2">
                  <h4 className="text-black text-sm font-semibold mb-1">
                  The Following Section
                  </h4>
                  <p className="text-sm [&_b]:font-semibold text-black">
                    Enter the <b> current scheduled monthly rents for every unit. For vacant units, use the market rents. Do not reduce</b> this amount <b>for vacancy</b>, concessions, or bad debt, those adjustments are made separately in the expenses and deductions section above.
                  </p>
                </div>
                <h3 className="text-sm font-semibold text-secondary mb-2 bg-[#e7e6e6] py-2 px-3 rounded">
                  Financials- Section 2
                </h3>
                <h3 className="text-sm font-semibold text-black">
                 Current Income Breakdown (Monthly)
                </h3>                
              </div>

              <div className="border rounded-lg overflow-x-auto">
                <Table className="w-full border-collapse">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5">
                        Description
                      </TableHead>
                      <TableHead className="h-8 text-black text-center text-sm px-4 py-0.5 w-[180px]">
                        Base Rent (Monthly)
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {baseRents.map((rent, index) => (
                      <TableRow key={index}>
                        <TableCell className="p-1">
                          <Input
                            type="text"
                            placeholder="Enter"
                            value={""}
                            onChange={(e) => {
                              const newRents = [...baseRents];
                              newRents[index].description = e.target.value;
                              setBaseRents(newRents);
                            }}
                            className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                          />
                        </TableCell>
                        <TableCell className="p-1">
                          <div className="relative flex-1 ">
                                    {/* max-w-[calc(100%_-_21px)] */}
                                    <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                                      $
                                    </span>
                                    <Input
                                      type="number"
                                      placeholder="Enter"
                                      value={""}
                                      onChange={(e) => {
                                        const newRents = [...baseRents];
                                        newRents[index].baseRent = Number(
                                          e.target.value
                                        );
                                        setBaseRents(newRents);
                                      }}
                                      className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-[20px] focus-visible:ring-0"
                                    />
                                  </div>
                        </TableCell>
                      </TableRow>
                    ))}

                    {/* Add empty rows for additional entries */}
                    {Array.from({ length: 7 }, (_, index) => (
                      <TableRow key={index + baseRents.length}>
                        <TableCell className="p-1">
                          <Input
                            placeholder="Enter"
                            className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                          />
                        </TableCell>
                        <TableCell className="p-1">
                          <div className="relative">
                            <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                              $
                            </span>
                            <Input
                              placeholder="Enter"
                              className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-[20px] focus-visible:ring-0"
                            />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}

                    {/* Totals Row */}
                    <TableRow className="bg-white">
                      <TableCell className="h-8 py-0.5 px-1 text-right text-black text-sm font-semibold">
                        Total Base Rent
                      </TableCell>
                      <TableCell className="h-8 py-0.5 px-1 text-center text-black text-sm font-semibold">
                        $ {totalBaseRent.toLocaleString()}
                      </TableCell>
                    </TableRow>
                    <TableRow className="bg-white">
                      <TableCell className="h-8 py-0.5 px-1 text-right text-black text-sm font-semibold">
                        <div className="inline-flex items-center gap-1 text-right">
                          <div className="bg-yellow-100 px-3 py-1 rounded relative mr-2">
                            <svg
                              className="w-7 h-7 top-0 -right-4 text-yellow-200 absolute"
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
                            <p className="text-sm font-normal">
                              <b className="font-semibold"> Examples:</b> late
                              fees, parking, pest control, laundry, utilities,
                              etc.
                            </p>
                          </div>
                          Ancillary Income
                        </div>
                      </TableCell>
                      <TableCell className="h-8 py-0.5 px-1 text-center text-black text-sm font-semibold ">
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left font-normal">
                            $
                          </span>
                          <Input
                            placeholder="Enter"
                            className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-[20px] font-normal focus-visible:ring-0"
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="bg-white">
                      <TableCell className="h-8 py-0.5 px-1 text-right text-black text-sm font-semibold">
                        Total Actual Gross Income
                      </TableCell>
                      <TableCell className="h-8 py-0.5 px-1 text-center text-black text-sm font-semibold">
                        $ {totalActualGrossIncome.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>

           
            {/* Potential Rents Section */}
            <div className="mb-3">
              <div className="bg-yellow-100 px-4 py-2 rounded mb-2">
                <h4 className="text-black text-sm font-semibold mb-1">
                  The Following Section
                </h4>
                <p className="text-sm [&_b]:font-semibold text-black mb-1">
                  <b>Properties are often rented below market value.</b> Enter{" "}
                  <b>projected market rents for all units, only</b> if current rents are
                  <b> below market </b> and the <b>increases</b> can reasonably be <b>achieved</b> within the{" "}
                  <b>
                    next six months in the property's current condition. If not, simply re-enter the amounts from the current income section above. Do not reduce
                  </b>{" "}
                  this amount for
                  <b> vacancy,</b> concessions, or bad debt - those adjustments are made separately in the expenses and deductions section above.
                </p>
                 <p className="text-sm [&_b]:font-semibold text-black">This section is used to calculate both the <b> estimated potential value</b> and the <b> buyer’s 10-year investment outlook.</b></p>
              </div>

              <div className="mb-2 mt-4">
                <h3 className="text-sm font-semibold text-black">
                          Year 1 - Pro Forma | Potential Rents (Monthly){" "}
                        </h3>
              </div>

              <div className="border rounded-lg overflow-x-auto">
                <Table className="w-full border-collapse">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5">
                        Description
                      </TableHead>
                      <TableHead className="h-8 text-black text-center text-sm px-4 py-0.5 w-[180px]">
                        Base Rent (Monthly)
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {projectedRents.map((rent, index) => (
                      <TableRow key={index}>
                        <TableCell className="p-1">
                          <Input
                            type="text"
                            placeholder="Enter"
                            value={""}
                            onChange={(e) => {
                              const newRents = [...projectedRents];
                              newRents[index].suiteApt = e.target.value;
                              setProjectedRents(newRents);
                            }}
                            className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                          />
                        </TableCell>
                        <TableCell className="p-1">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger>
                                <div className="relative flex items-center gap-1.5">
                                  <div className="relative flex-1">
                                    <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                                      $
                                    </span>
                                    <Input
                                      type="number"
                                      placeholder="Enter"
                                      value={""}
                                      onChange={(e) => {
                                        const newRents = [...baseRents];
                                        newRents[index].baseRent = Number(
                                          e.target.value
                                        );
                                        setBaseRents(newRents);
                                      }}
                                      className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-[20px] focus-visible:ring-0"
                                    />
                                  </div>
                                  {/* <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" /> */}
                                </div>
                              </TooltipTrigger>
                              <TooltipContent className="max-w-[270px] text-xs text-left leading-5 [&_strong]:font-semibold [&_b]:font-semibold ">
                                <p className="font-normal">
                                  Enter the full base rent, based on the
                                  projection for all units or spaces. Do not
                                  apply any reductions such as vacancy, bad
                                  debt, or concessions here—those are accounted
                                  for in the expenses and deductions sections.
                                </p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </TableCell>
                      </TableRow>
                    ))}

                    {/* Add empty rows for additional entries */}
                    {Array.from({ length: 7 }, (_, index) => (
                      <TableRow key={index + baseRents.length}>
                        <TableCell className="p-1">
                          <Input
                            placeholder="Enter"
                            className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                          />
                        </TableCell>
                        <TableCell className="p-1">
                          <div className="relative">
                            <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                              $
                            </span>
                            <Input
                              placeholder="Enter"
                              className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-[20px] focus-visible:ring-0"
                            />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}

                    {/* Totals Row */}
                    <TableRow className="bg-white">
                      <TableCell className="h-8 py-0.5 px-1 text-right text-black text-sm font-semibold">
                        Total Base Rent
                      </TableCell>
                      <TableCell className="h-8 py-0.5 px-1 text-center text-black text-sm font-semibold">
                        $ {totalProjectedRent.toLocaleString()}
                      </TableCell>
                    </TableRow>
                    <TableRow className="bg-white">
                      <TableCell className="h-8 py-0.5 px-1 text-right text-black text-sm font-semibold align-middle">
                        <div className="inline-flex items-center gap-1 text-right">
                          <div className="bg-yellow-100 px-3 py-1 rounded relative mr-2">
                            <svg
                              className="w-7 h-7 top-0 -right-4 text-yellow-200 absolute"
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
                            <p className="text-sm font-normal">
                              <b className="font-semibold"> Examples:</b> late
                              fees, parking, pest control, laundry, utilities,
                              etc.
                            </p>
                          </div>
                          Ancillary Income
                        </div>
                      </TableCell>
                      <TableCell className="h-8 py-0.5 px-1 text-center text-black text-sm font-normal ">
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                            $
                          </span>
                          <Input
                            placeholder="Enter"
                            className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-[20px] font-normal focus-visible:ring-0"
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="bg-white">
                      <TableCell className="h-8 py-0.5 px-1 text-right text-black text-sm font-semibold">
                        Total Projected Gross Income
                      </TableCell>
                      <TableCell className="h-8 py-0.5 px-1 text-center text-black text-sm font-semibold">
                        $ {totalProjectedGrossIncome.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Buyer's 10-Year Investment Outlook */}
            <div className="mb-3">
              <h3 className="text-sm font-semibold text-secondary bg-[#e7e6e6] py-2 px-3 rounded mb-2 mt-4">
                Buyer’s 10-Year Investment Outlook – Based on Estimated Market Value and Pro Forma
              </h3>

              <div className="border rounded-lg overflow-x-auto mb-3">
                <Table className="w-full border-collapse">
                  <TableHeader>
                    <TableRow className="bg-[#e7e6e6]">
                      <TableHead className="h-8 text-left text-sm px-4 py-0.5 text-black">
                        Estimated Loan Details
                      </TableHead>
                      <TableHead className="h-8 text-black px-4 py-0.5 w-[180px]"></TableHead>
                      <TableHead className="h-8 text-black px-4 py-0.5 w-[180px]"></TableHead>
                      <TableHead className="h-8 text-black px-4 py-0.5 w-[180px]"></TableHead>
                      <TableHead className="h-8 text-black px-4 py-0.5 w-[180px]"></TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Buyer Equity (Down Payment) Percentage
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        <div className="relative w-40 flex gap-2">
                          <TooltipProvider>
                            <Tooltip open={true}>
                              <TooltipTrigger>
                                <div className="relative flex items-center gap-1.5">
                                  <PercentageInput
                                    value={assessedValuePercentage}
                                    onChange={setAssessedValuePercentage}
                                    step={0.5}
                                    onActiveChange={setHighlightRow}
                                  />
                                  
                                </div>
                              </TooltipTrigger>
                              <TooltipContent className="max-w-[480px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold bg-yellow-100 rounded border-0 shadow-none">
                                <p className="text-sm text-center font-normal">
                                  Set to no less then the minimum down payment below it.
                                </p>
                                <TooltipArrow className="fill-yellow-200 w-4 h-2" />
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>

                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger>
                              <InfoIcon className="w-[15px] h-[15px] min-w-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </TooltipTrigger>
                              <TooltipContent className="max-w-[300px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold">
                                <p>Most lenders require at least 25% down for commercial properties. A lower down payment such as 20% may be possible if your lender allows it. Confirm their specific requirements.</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </TableCell>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm py-0.5 px-4 text-black"
                      >
                        Buyer Equity (Down Payment) Amount
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right">
                        $ 6,90,960.00{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        <div className={highlightRow ? "font-semibold" : ""}>
                          Minimun Down Payment to Meet DSCR
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        <div className={highlightRow ? "font-semibold" : ""}>
                          28.79%
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Closing Cost
                      </TableCell>
                      <TableCell colSpan={2} className="h-8 text-sm py-0.5 px-4 text-black">
                        <div className="flex justify-end gap-1">
                          <div className="relative">
                            <Input
                              type="text"
                              placeholder="Enter %"
                              value={``}
                              className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                            />
                          </div>
                          <div className="relative">
                            <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                              $
                            </span>
                            <Input
                              type="number"
                              placeholder="Enter"
                              value={""}
                              className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-[20px] focus-visible:ring-0"
                            />
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Loan Points Percentage
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        <div className="relative">
                          <Input
                            type="text"
                            placeholder="Enter %"
                            value={``}
                            className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                          />
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                       Loan Points Amount
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right">
                        $ 17,090.40{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm py-0.5 px-4 text-black"
                      ></TableCell>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm py-0.5 px-4 text-black"
                      >
                        Critical CapEx Requirements
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right">
                        $ -{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm py-0.5 px-4 text-black"
                      ></TableCell>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm font-semibold py-0.5 px-4 text-black"
                      >
                        Total Investment
                      </TableCell>
                      <TableCell className="h-8 text-sm font-semibold py-0.5 px-4 text-black text-right">
                        $ 7,66,050.40{" "}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="border border-t-0 rounded-lg overflow-x-auto mb-3">
                <Table className="w-full border-collapse">
                  <TableHeader className="invisible border-0 bg-transparent">
                    <TableRow className="bg-transparent border-0 invisible">
                      <TableHead className="h-0 text-black px-4 py-0 border-0"></TableHead>
                      <TableHead className="h-0 text-black px-4 py-0 border-0 w-[180px]"></TableHead>
                      <TableHead className="h-0 text-black px-4 py-0 border-0 w-[360px]"></TableHead>
                      <TableHead className="h-0 text-black px-4 py-0 border-0 w-[180px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {/* <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Loan to Value- LTV
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        71.21%
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Loan Amount
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right">
                        {" "}
                        $ 17,09,040.00{" "}
                      </TableCell>
                    </TableRow> */}

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Loan Term in Years
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        <div className="relative">
                          <SelectInput
                            value={LoanTermYearsSelect}
                            onChange={setLoanTermYearsSelect}
                            options={["15", "20", "25", "30"]}
                            placeholder="Enter or Select"
                          />
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Initial Monthly Payment
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right">
                        {" "}
                        $ 11,198.64{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Interest Rate - Annual
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        <div className="relative">
                          {/* <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                            %
                          </span> */}
                          <Input
                            type="text"
                            placeholder="Enter %"
                            value={``}
                            className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                          />
                        </div>
                      </TableCell>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm py-0.5 px-4 text-black"
                      >
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Link
                                className="h-30 inline-flex px-3 py-1 items-cente bg-transparentr space-x-2 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))]
                                rounded-md text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-gold text-black hover:bg-gold-dark font-medium"
                                to="https://chatgpt.com/?utm_source=excel&utm_medium=button&utm_campaign=refinance&model=auto"
                              >
                                <span className="text-sm">
                                  Get Live AI Interest Rate Estimate
                                </span>
                              </Link>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[250px] [&_strong]:font-semibold [&_b]:font-semibold ">
                              <p className="text-sm text-center font-normal">
                                Click here for an accurate interest rate
                                tailored to this property.
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Loan Start Date
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        <div className="relative">
                          <Input
                            type="date"
                            className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                          />
                        </div>
                      </TableCell>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm py-0.5 px-4 text-black"
                      ></TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Interest Only Period in Years
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        <div className="relative">
                          <SelectInput
                            value={InterestOnlyPeriodYearsSelect}
                            onChange={setInterestOnlyPeriodYearsSelect}
                            options={["0", "1", "2", "3", "4", "5"]}
                            placeholder="Enter or Select"
                          />
                        </div>
                      </TableCell>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm py-0.5 px-4 text-black"
                      ></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="border rounded-lg overflow-x-auto mb-3">
                <Table>
                  <TableBody>
                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Net Operating Income - Underwritten 
                      </TableCell>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm py-0.5 px-4 text-black"
                      ></TableCell>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm py-0.5 px-4 text-black text-right"
                      >
                         $ 209,576.01 
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="border rounded-lg overflow-x-auto mb-3 max-w-[52%]">
                <Table className="w-full border-collapse">
                  <TableHeader>
                    <TableRow className="bg-[#e7e6e6]">
                      <TableHead className="h-8 text-left text-sm px-4 py-0.5 text-black">
                        Loan-to-Value (LTV)
                      </TableHead>
                      <TableHead className="h-8 text-black px-4 py-0.5 w-[180px]"></TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Loan Amount
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        $ 2,210,543.31 
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Market Value - Same as Purchase Price
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                         $ 3,224,246.36 
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                       Loan to Value (LTV)
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                    68.56%
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>

            <div className="mb-3">
              <div className="border rounded-lg overflow-x-auto mb-3">
                <Table className="w-full border-collapse">
                  <TableHeader>
                    <TableRow className="bg-[#e7e6e6]">
                      <TableHead className="h-8 text-left text-sm px-4 py-0.5 text-black">
                        DSCR
                      </TableHead>
                      <TableHead className="h-8 px-4 py-0.5 text-black w-[190px]"></TableHead>
                      <TableHead
                        colSpan={3}
                        className="h-8 px-4 py-0.5 text-black"
                      ></TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-semibold">
                        Actual Debt Service Coverage Ratio
                      </TableCell>
                      <TooltipProvider>
                        <Tooltip open={true}>
                          <TooltipTrigger>
                            <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                              <div className="flex gap-2 w-[140px]">
                                <div className="relative font-semibold">
                                  1.2500
                                </div>
                              </div>
                            </TableCell>
                          </TooltipTrigger>
                          <TooltipContent
                            side="right"
                            align="start"
                            sideOffset={10}
                            className="max-w-[480px] text-sm leading-5 [&_strong]:font-semibold [&_b]:font-semibold bg-yellow-100 rounded border-0 shadow-none text-left [&_p]:text-sm [&_p]:mb-1 -mt-6"
                          >
                            <p className="text-sm text-left font-semibold mb-1">
                            "If this number is red you must adjust the buyer equity"
                          </p>
                          <p className="text-sm text-left font-normal [&_b]:font-semibold mb-1">
                            The Actual Debt Service Coverage Ratio (DSCR) measures a property's actual annual Net Operating Income (NOI) relative to its annual debt service (the total of 12 months of mortgage payments). Most banks require this ratio to be no lower than 1.25. If the DSCR falls below this threshold, you will need to increase the down payment.
                          </p>
                            <TooltipArrow className="fill-yellow-200 w-4 h-2" />
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <TableCell
                        colSpan={3}
                        rowSpan={4}
                        className="h-8 w-96 text-sm py-0.5 px-1 text-black"
                      >
                        {" "}
                        
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="h-8 text-sm py-0.5 px-4 text-black font-semibold"
                      >
                        Bank Approved Exceptions
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                       Minimum Debt Service Coverage Ratio
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right">
                        <TooltipProvider>
                          <Tooltip >
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <div className="relative flex-1">
                                  <SelectInput
                                    value={MinDebtServiceCoverageRatioSelect}
                                    onChange={
                                      setMinimumDebtServiceCoverageRatioSelect
                                    }
                                    options={["1.20", "1.25", "1.30", "1.35"]}
                                    placeholder="Enter or Select"
                                  />
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-left text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold ">
                              <p className="font-normal">
                                Most lenders require a minimum DSCR of 1.25. Adjust only if your lender requests an adjustment.
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                       Maximum Loan to Value- LTV
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <div className="relative flex-1">
                                  <SelectInput
                                    value={MinDebtLoanToValueLTVSelect}
                                    onChange={setMinDebtLoanToValueLTVSelect}
                                    options={["75%", "80%"]}
                                    placeholder="Enter or Select"
                                  />
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-left text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold ">
                              <p className="font-normal">
                               Most lenders require a maximum LTV of 75%. Adjust only if your lender requests an adjustment.
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>

            <div className="border rounded-lg overflow-x-auto mb-3">
              <Table className="w-full border-collapse">
                <TableHeader>
                  <TableRow className="bg-[#e7e6e6]">
                    <TableHead
                      colSpan={2}
                      className="h-8 text-left text-sm px-4 py-0.5 text-black"
                    >
                      Cash Flow Return on Total Investment 
                    </TableHead>
                    <TableHead className="h-8 px-4 py-0.5 w-[180px]"></TableHead>
                    <TableHead className="h-8 px-4 py-0.5 w-[180px]"></TableHead>
                    <TableHead className="h-8 px-4 py-0.5 w-[180px]"></TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  <TableRow>
                    <TableCell className="h-8 w-[240px] text-sm py-0.5 px-4 text-black font-semibold">
                      (Cash-on-Cash ROI)
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-semibold">
                       $ 1,068,050.95 
                    </TableCell>
                    <TableCell
                      colSpan={3}
                      className="h-8 text-sm py-0.5 px-4 text-black"
                    ></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-semibold">
                       Actual 
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-semibold">
                     3.92%
                    </TableCell>
                    <TableCell
                      colSpan={3}
                      className="h-8 text-sm py-0.5 px-4 text-black"
                    ></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="h-8 text-sm py-2 px-4 text-black"
                    >
                      <div>
                        <div className="flex justify-between text-right mb-2">
                          <span className="font-semibold">Projected</span>
                        </div>
                        <div className="grid items-center gap-2">
                          <ul className="flex gap-2.5 justify-between [&_b]:font-semibold [&_li]:relative [&_li]:before:absolute [&_li:first-child]:before:hidden [&_li]:before:top-[1px] [&_li]:before:-left-2.5 [&_li]:before:border-l [&_li]:before:border-l-[#ddd] [&_li]:before:h-[16px] [&_li]:before:w-[1px] [&_li]:before:flex">
                            <li>
                              <p className="text-sm">
                                Year 1: <b>5.65%</b>
                              </p>
                            </li>
                            <li>
                              <p className="text-sm">
                                Year 2: <b>6.29%</b>
                              </p>
                            </li>
                            <li>
                              <p className="text-sm">
                                Year 3: <b>6.95%</b>
                              </p>
                            </li>
                            <li>
                              <p className="text-sm">
                                Year 4: <b>7.63%</b>
                              </p>
                            </li>
                            <li>
                              <p className="text-sm">
                                Year 5: <b>8.32%</b>
                              </p>
                            </li>
                            <li>
                              <p className="text-sm">
                                Year 6: <b>9.04%</b>
                              </p>
                            </li>
                            <li>
                              <p className="text-sm">
                                Year 7: <b>9.78%</b>
                              </p>
                            </li>
                            <li>
                              <p className="text-sm">
                                Year 8: <b>10.54%</b>
                              </p>
                            </li>
                            <li>
                              <p className="text-sm">
                                Year 9: <b>11.33%</b>
                              </p>
                            </li>
                            <li>
                              <p className="text-sm">
                                Year 10: <b>12.13%</b>
                              </p>
                            </li>
                          </ul>

                          <div className="min-w-[110px]">
                            <div className="py-1 px-2 bg-[#f0fdf4] hover:bg-[#f0fdf4] border border-green-200 rounded-lg">
                              <p className="text-black text-sm">
                                Total ROI Over 10 Years <b>87.66%</b>{" "}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>

                </TableBody>
              </Table>
            </div>

            <div className="bg-yellow-100 px-4 py-2 rounded mb-2">
              <p className="text-sm font-semibold">
                Important: The following information is intended for reference purposes only. Cashflow Property Club is not a licensed tax advisor. Please consult a Certified Public Accountant (CPA) for specific tax guidance.
              </p>
            </div>

            <div className="bg-yellow-100 px-4 py-2 rounded mb-2">
              <p className="text-sm">
                This depreciation estimate assumes a land value allocation of 20% and an improvement value of 80% of the total property value. Actual allocations should be confirmed by a qualified appraiser or cost segregation specialist, as they may vary based on location, property type, and market conditions.
              </p>
            </div>

            <div className="border rounded-lg overflow-x-auto mb-3">
              <Table className="w-full border-collapse">
                <TableHeader>
                  <TableRow className="bg-[#e7e6e6]">
                    <TableHead className="h-8 text-left text-sm px-4 py-0.5 text-black">
                      Projected First Year Write Off
                    </TableHead>
                    <TableHead className="h-8 px-4 py-0.5 w-[180px]"></TableHead>
                    <TableHead className="h-8 px-4 py-0.5 w-[180px]"></TableHead>
                    <TableHead className="h-8 px-4 py-0.5 w-[180px]"></TableHead>
                    <TableHead className="h-8 px-4 py-0.5 w-[180px]"></TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      Depreciation (Approximately)
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $ 69,818.18
                    </TableCell>
                    <TableCell
                      colSpan={3}
                      rowSpan={4}
                      className="h-8 text-sm py-0.5 px-4 text-black"
                    >
                      <div className="flex gap-2">
                        <div className="relative flex items-center gap-2 max-w-[190px]">
                          {/* <Input
                            type="text"
                            placeholder="Enter or Select"
                            value={""}
                            className="h-auto border-[hsl(var(--gold))] md:text-sm w-[140px] text-sm py-1 pl-2 focus-visible:ring-0"
                          /> */}
                          <SelectInput
                            value={YearsSelect}
                            onChange={setYearsSelect}
                            options={["27.5", "39"]}
                            placeholder="Enter or Select"
                          />
                          years
                        </div>
                      </div>

                      <div className="bg-yellow-100 px-4 py-2 rounded relative mt-2.5">
                        <svg
                          className="w-6 h-6 -top-3.5 left-2 text-yellow-200 absolute"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M4 9H11L7.5 4.5L4 9Z"
                            fill="currentColor"
                          ></path>
                        </svg>
                        <p className="text-sm font-semibold mb-0.5">
                          Tax depreciation
                        </p>
                        <p className="text-sm font-normal mb-0.5">
                          Choose from the following two categories: <br /> Residential
                          income real property -{" "}
                          <b className="font-semibold">write 27.5 years</b>
                        </p>
                        <p className="text-sm font-normal">
                          Commercial real property -{" "}
                          <b className="font-semibold">write 39 years</b>
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      Interest Paid (First Year)
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $ 1,16,515.16{" "}
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-semibold">
                      Total Write Off
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-semibold">
                      {" "}
                      $ 1,86,333.34{" "}
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      Net Operating Income (First Year Pro Forma)
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      {" "}
                      $ 1,93,636.00{" "}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="border rounded-lg overflow-x-auto mb-3">
              <Table className="w-full border-collapse">
                <TableHeader>
                  <TableRow className="bg-[#e7e6e6]">
                    <TableHead className="h-8 text-left text-sm px-4 py-0.5 text-black">
                      Projected Yearly Cash Flow Based on Pro Forma Section
                    </TableHead>
                    <TableHead
                      colSpan={4}
                      className="h-8 px-4 py-0.5 w-[180px]"
                    ></TableHead>
                  </TableRow>
                  <TableRow>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5">
                      Cumulative Amounts
                    </TableHead>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-[180px]">
                      Year
                    </TableHead>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-[180px]">
                      Yearly
                    </TableHead>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-[180px]">
                      Monthly
                    </TableHead>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-[220px]">
                      Rent Increases
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $ 59,252.30
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      1
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $ 59,252.30
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $ 4,937.69
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $ 1,24,095.52
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      2
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $ 64,843.22
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $ 5,403.60
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                          <div className="relative flex items-center gap-1.5">
                            <div>
                            <RatingInput
                              value={rating1}
                              onChange={setRating1}
                              placeholder="Enter or Select"
                            />
                            </div>
                            <InfoIcon className="w-[15px] h-[15px] min-w-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                          </div>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-[300px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold">
                            <p>
                             <b> Align rent increases with local inflation,</b> typically <b> 2.5–3.5% per year for conservative</b> projections. Adjust based on your market’s rental trends, using higher rates <b>(e.g., 4–5%) for high-demand areas</b> or lower rates <b>(e.g., 2%) for slower markets</b>
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,94,697.38
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      3
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $70,601.87
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $5,883.49
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      <div className="relative pr-5">
                        {/* <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">%</span> */}
                        <RatingInput
                          value={rating9}
                          onChange={setRating9}
                          placeholder="Enter or Select"
                        />
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $2,71,230.66
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      4
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $76,533.27
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $6,377.77
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      <div className="relative pr-5">
                        {/* <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">%</span> */}
                        <RatingInput
                          value={rating2}
                          onChange={setRating2}
                          placeholder="Enter or Select"
                        />
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $3,53,873.28
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      5
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $82,642.62
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $6,886.89
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      <div className="relative pr-5">
                        {/* <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">%</span> */}
                        <RatingInput
                          value={rating3}
                          onChange={setRating3}
                          placeholder="Enter or Select"
                        />
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $4,42,808.53
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      6
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $88,935.25
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $7,411.27
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      <div className="relative pr-5">
                        {/* <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">%</span> */}
                        <RatingInput
                          value={rating4}
                          onChange={setRating4}
                          placeholder="Enter or Select"
                        />
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $5,38,225.19
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      7
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $95,416.66
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $7,951.39
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      <div className="relative pr-5">
                        {/* <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">%</span> */}
                        <RatingInput
                          value={rating5}
                          onChange={setRating5}
                          placeholder="Enter or Select"
                        />
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $6,40,317.71
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      8
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,02,092.51
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $8,507.71
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                     <div className="relative pr-5">
                        {/* <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">%</span> */}
                        <RatingInput
                          value={rating6}
                          onChange={setRating6}
                          placeholder="Enter or Select"
                        />
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $7,49,286.34
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      9
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,08,968.64
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $9,080.72
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                     <div className="relative pr-5">
                        {/* <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">%</span> */}
                        <RatingInput
                          value={rating7}
                          onChange={setRating7}
                          placeholder="Enter or Select"
                        />
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow className="border-b-yellow-200">
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $8,65,337.39
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      10
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,16,051.05
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $9,670.92
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                     <div className="relative pr-5">
                        {/* <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">%</span> */}
                        <RatingInput
                          value={rating8}
                          onChange={setRating8}
                          placeholder="Enter or Select"
                        />
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow className="border bg-[#fffaf0] hover:bg-[#fffaf0]">
                    <TableCell
                      colSpan={2}
                      className="h-8 text-sm py-0.5 px-4 text-gray-600 text-right font-medium"
                    >
                      Projected Cash Flow Earned (10 Years)
                    </TableCell>
                    <TableCell
                      colSpan={3}
                      className="h-8 text-sm py-0.5 px-4 text-black font-semibold"
                    >
                      $8,65,337.39
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="border rounded-lg overflow-x-auto mb-3">
              <Table className="w-full border-collapse">
                <TableHeader>
                  <TableRow className="bg-[#e7e6e6]">
                    <TableHead
                      colSpan={3}
                      className="h-8 text-left text-sm px-4 py-0.5 text-black"
                    >
                      Equity Built Through Loan Balance Reduction
                    </TableHead>
                    <TableHead
                      colSpan={2}
                      className="h-8 px-4 py-0.5 w-[180px]"
                    ></TableHead>
                  </TableRow>
                  <TableRow>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5">
                      Cumulative Amounts
                    </TableHead>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-[180px]">
                      Year
                    </TableHead>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-[180px]">
                      Yearly
                    </TableHead>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-[180px]">
                      Average Monthly
                    </TableHead>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-[180px]"></TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $17,868.54
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      1
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $17,868.54
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,489.05
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $37,000.25
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      2
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $19,131.71
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,594.31
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $57,484.42
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      3
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $20,484.17
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,707.01
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $79,416.66
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      4
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $21,932.24
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,827.69
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,02,899.33
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      5
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $23,482.67
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,956.89
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,28,042.04
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      6
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $25,142.71
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $2,095.23
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,54,962.14
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      7
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $26,920.10
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $2,243.34
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,83,785.28
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      8
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $28,823.14
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $2,401.93
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $2,14,645.99
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      9
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $30,860.71
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $2,571.73
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                  </TableRow>

                  <TableRow className="border-b-yellow-200">
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $2,47,688.30
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      10
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $33,042.31
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $2,753.53
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                  </TableRow>

                  <TableRow className="border bg-[#fffaf0] hover:bg-[#fffaf0]">
                    <TableCell
                      colSpan={2}
                      className="h-8 text-sm py-0.5 px-4 text-gray-600 text-right font-medium"
                    >
                      Equity Gained From Loan Principal Reduction (10 years)
                    </TableCell>
                    <TableCell
                      colSpan={3}
                      className="h-8 text-sm py-0.5 px-4 text-black font-semibold"
                    >
                      $2,47,688.30
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="border rounded-lg overflow-x-auto max-w-[calc(100%_-_300px)] mb-3">
              <Table className="w-full border-collapse">
                <TableHeader>
                  <TableRow className="bg-[#e7e6e6]">
                    <TableHead
                      colSpan={4}
                      className="h-8 text-left text-sm px-4 py-0.5 text-black"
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
                              Same as market cap rate at the top- for future valuation
                            </p>
                          </div>
                          <div className="relative w-24">
                            {/* <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">%</span> */}
                            <Input
                              type="text"
                              placeholder="Enter %"
                              value={``}
                              className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                            />
                          </div>
                        </div>
                      </div>
                    </TableHead>
                  </TableRow>
                  <TableRow>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5"></TableHead>
                    <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5">
                      Year
                    </TableHead>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-[180px]">
                      Value
                    </TableHead>
                    <TableHead className="h-8 text-black text-left text-sm px-4 py-0.5 w-[180px]">
                      Increase
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  <TableRow>
                    <TableCell
                      rowSpan={4}
                      className="h-8 text-sm py-0.5 px-1 text-black align-top"
                    >
                      <div className="bg-yellow-100 px-3 py-2 rounded relative">
                        <svg
                          className="w-7 h-7 top-0 -right-4 text-yellow-200 absolute"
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
                        <p className="text-sm text-left font-normal">
                          The first-year value reflects the income in the pro forma section. Values for subsequent years are based on the annual rent increase percentages specified in the yearly cash flow section above.
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      1
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $28,58,160.84
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $4,58,160.84
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      2
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $29,41,249.90
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $83,089.06
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      3
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $30,26,831.63
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $85,581.73
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      4
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $31,14,980.81
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $88,149.18
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      5
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $32,05,774.47
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $90,793.66
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      6
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $32,99,291.94
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $93,517.47
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      7
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $33,95,614.94
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $96,322.99
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      8
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $34,94,827.62
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $99,212.68
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      9
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $35,97,016.68
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,02,189.06
                    </TableCell>
                  </TableRow>

                  <TableRow className="border-b-yellow-200">
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      10
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $37,02,271.42
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      $1,05,254.74
                    </TableCell>
                  </TableRow>

                  <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                    <TableCell
                      colSpan={3}
                      className="h-8 text-sm py-0.5 px-4 text-gray-600 text-right font-medium"
                    >
                      Equity Gained From Appreciation Increase (10 Years)
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-semibold">
                      $13,02,271.42
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="min-h-8 flex items-center justify-end border transition-colors data-[state=selected]:bg-muted bg-[#f0fdf4] hover:bg-[#f0fdf4] border-green-200 rounded-lg overflow-x-auto max-w-[calc(100%_-_300px)] mb-3">
              <span className="text-base py-0.5 px-4 text-gray-600 text-right font-medium">
                Equity Growth: Appreciation + Principal Reduction (10 Years)
              </span>
              <span className="min-w-[180px] text-base py-0.5 px-4 text-black font-semibold">
                $15,49,959.72
              </span>
            </div>

            <div className="min-h-8 flex items-center justify-end border transition-colors data-[state=selected]:bg-muted bg-[#f0fdf4] hover:bg-[#f0fdf4] border-green-200 rounded-lg overflow-x-auto max-w-[calc(100%_-_300px)] mb-3">
              <span className="text-base py-0.5 px-4 text-gray-600 text-right font-medium">
                Total Projected Returns: Equity + Cash Flow (10 Years)
              </span>
              <span className="min-w-[180px] text-base py-0.5 px-4 text-black font-semibold">
                $24,15,297.11
              </span>
            </div>

            <div className="min-h-8 border transition-colors rounded-lg p-3 mb-3">
              <p className="text-sm text-black mb-2">
                <strong className="font-semibold">Disclosure:</strong>
              </p>
              <p className="text-sm text-black mb-2">
                This valuation is generated using the income approach to estimate market value, based on user-entered income and expense data, an AI-guided market capitalization rate, and expense benchmarks aligned with bank underwriting guidelines. The analysis also includes an optional 10-year financial outlook that models how a typical buyer would perform with the property, using bank-aligned loan parameters and an AI-provided interest rate. This feature offers valuable context by illustrating how much equity a buyer would likely invest and the financial benefits they could expect to achieve over time, helping the seller view the property’s value from a buyer’s perspective.

              </p>
              <p className="text-sm text-black mb-2">
               While every effort has been made to ensure accuracy and consistency, all values and projections are estimates and should not be interpreted as appraisals or guarantees of market value or future performance. Actual property values may vary depending on market conditions, financing terms, or specific property characteristics that may affect income stability, risk perception, or lender treatment. The AI-guided cap rate and interest rate are derived from general market data, but certain property-specific factors could alter these dynamics.

              </p>
              <p className="text-sm text-black mb-2">
               This tool is intended to assist in estimating the value of your property and to provide context for how its financial dynamics influence both current and potential property value. The results depend entirely on the assumptions and information provided by the user.
              </p>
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
      </div>
    </Layout>
  );
};

export default IPVE;
