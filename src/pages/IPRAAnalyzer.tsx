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
import { Checkbox } from "@/components/ui/checkbox";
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
  BadgeCheck,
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

const IPRAAnalyzer = () => {
  // Purchase Price Section
  const [purchasePrice, setPurchasePrice] = useState(200000);
  const [criticalCapExRequirements, setCriticalCapExRequirements] =
    useState("");
  const [assessedValueForTax, setAssessedValueForTax] = useState("");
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
      isEditable: false,
    },
    {
      description: "Current Vacancy Allowance- No Less Than 5%",
      monthly: currentGrossIncome * (currentVacancyPercentage / 100),
      percentage: currentVacancyPercentage,
      annual: currentGrossIncome * 12 * (currentVacancyPercentage / 100),
      tooltiptext: `<p><b>Enter no less than 5%,</b> even if the current rate is lower, <b>unless you have strong justification and lender approval.</b></p>`,
      isEditable: true,
    },
    {
      description: "Current Management Fee- Use Industry Standards",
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
      description: "Projected Gross Income for First Year",
      monthly: projectedGrossIncome,
      percentage: "-",
      annual: projectedGrossIncomeYearly,
      hasCheckmark: true,
      isEditable: false,
    },
    {
      description: "Projected Vacancy Allowance",
      monthly: projectedVacancyAllowance,
      percentage: "5.000%",
      annual: projectedVacancyAllowanceYearly,
      tooltiptext: `<p class="mb-0.5"><b>It is recommended to use the current vacancy rate.</b> </p> <p>However, if that rate is <b>unusually high</b> and you’re confident you can improve it, or if it <b>unusually low</b> and you don't believe it, <b>enter the adjusted percentage you believe is achievable.</b></p>`,
      hasCheckmark: true,
      isEditable: false,
    },
    {
      description: "Projected Management Fee",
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
      description: "Bad Debt",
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
    placeholder = "Enter or Select",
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
        <PopoverContent
          className="w-32 p-0 bg-white border border-gray-200 shadow-lg rounded-md z-50"
          align="end"
        >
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
  const [InterestOnlyPeriodYearsSelect, setInterestOnlyPeriodYearsSelect] =
    useState("");
  const [
    MinDebtServiceCoverageRatioSelect,
    setMinimumDebtServiceCoverageRatioSelect,
  ] = useState("");
  const [MinDebtLoanToValueLTVSelect, setMinDebtLoanToValueLTVSelect] =
    useState("");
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
                IPRA- Income Property Refinance Analyzer
              </h1>
            </div>
            <div
              className="bg-white rounded-lg p-3"
              style={{
                boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
              }}
            >
              <h2 className="text-sm font-semibold text-black mb-1">
                Will this deal pencil out?
              </h2>
              <p className="text-sm text-gray-600">
                Quickly evaluate any potential purchase. Analyze cash flow, cap
                rate, and DSCR, and see if the deal truly makes sense.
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
                IPRA - Main tutorial video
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

          <div
            className="bg-white rounded-lg p-3 mb-3"
            style={{
              boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.06)",
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.5fr] gap-6 mb-0">
              {/* Left Column - Inputs */}
              <div className="space-y-1">
                <div className="flex items-center space-x-4">
                  <label className="text-sm font-medium text-black w-72">
                    Estimated Lender Value
                  </label>
                  <div className="relative text-sm w-40">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <div className="relative flex items-center gap-1.5">
                            <span>$ 3,994,381.69</span>
                            <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[340px] text-xs leading-[1.5] [&_strong]:font-semibold [&_b]:font-semibold ">
                          <p className="font-normal mb-1">
                            <b> This value may differ from Actual Market Value</b> <br />
In a <b>refinance</b>, lenders calculate value from the property’s <b>current NOI</b>, using the <b>owner’s actual property taxes and insurance</b> together with standardized underwriting. In a <b>market valuation for a sale</b>, lenders assume <b>reassessed property taxes and updated insurance </b>based on the buyer’s purchase, which can lower NOI and <b>result in a different value estimate.</b>
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>

                {/* Critical CapEx Requirements */}
                <div className="flex items-center space-x-4">
                  <label className="text-sm font-medium text-black whitespace-nowrap w-72">
                    Critical CapEx Requirements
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
                                  e.target.value
                                )
                              }
                              className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                            />
                          </div>
                          <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-[400px] text-xs leading-[1.5] [&_strong]:font-semibold [&_b]:font-semibold ">
                        <p className="font-normal mb-1">
                          <b>
                            Critical CapEx Requirements and Their Effect on Cash-Out
                          </b>
                        </p>
                        <p className="font-normal">
                         Only enter an amount if the expense is <b>urgent, unavoidable, clearly needed, and expected within the next 12 months.</b> In such cases, the lender’s appraiser may assign a <b>"cost to cure."</b> The lender may respond by <b>holding back funds</b> from the cash-out proceeds until the repairs are <b>completed and verified.</b> If there is <b>no cash-out</b>, the lender may <b>increase the loan amount</b>, subject to <b>LTV and DSCR limits</b>, to fund an <b>escrow holdback</b>. Alternatively, the lender may <b>require that the repairs be completed prior to closing.</b>
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>

                <div className="flex items-center space-x-4">
                  <label className="text-sm font-medium text-black whitespace-nowrap w-72">
                    Estimated Max Cash-Out Proceeds
                  </label>
                  <div className="flex space-x-1">
                    <span className="text-sm">$ 1,024,083.59</span>
                  </div>
                </div>
              </div>

              {/* Right Column - Calculated Values */}
              <div className="space-y-1 pt-6">
                <div className="flex items-center space-x-4">
                  <label className="text-sm font-medium text-black whitespace-nowrap w-72">
                    Amount of Existing Debt to Be Paid Off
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
                                  e.target.value
                                )
                              }
                              className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                            />
                          </div>
                          <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-[230px] text-xs leading-[1.5] [&_strong]:font-semibold [&_b]:font-semibold ">
                        <p className="font-normal">
                          Include the total of all liens to be paid off, including any applicable prepayment penalties.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>

                <div className="flex items-center space-x-4 bg-yellow-100 px-2 py-1 rounded">
                  <label className="text-sm font-medium text-black whitespace-nowrap w-72">
                    Actual Cash-Out Amount Chosen
                  </label>
                  <div className="flex space-x-1">
                    <span className="text-sm font-medium">
                      {" "}
                      $ 1,024,162.61{" "}
                    </span>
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
            <div className="grid grid-cols-2 gap-2">
              {/* Blue Info Box */}
              <div className="bg-gradient-to-r from-blue-100 to-blue-200 p-2 px-3 rounded mb-2">
                <p className="text-sm text-black flex gap-2">
                  Items in blue are what the bank will use for underwriting.
                </p>
              </div>

              {/* Check Mark Info Box */}
              <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 p-2 px-3 rounded mb-2 flex items-start space-x-2">
                <p className="text-sm text-black flex items-start gap-2">
                  <div className="w-3 h-3 bg-black text-white inline-flex items-center justify-center text-[10px] pt-[1px] relative top-1">
                    ✓
                  </div>
                  <span className="flex-1">
                    Items with a check mark are the owner's current financials
                    and are used in the 10 year financial outlook.
                  </span>
                </p>
              </div>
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

                  <TableRow>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                      Market Cap Rate (Used to Estimate Value)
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
                        to="https://chat.openai.com/#q=I%20want%20to%20estimate%20the%20market%20cap%20rate%20for%20valuing%20my%20income%20property.%20What%20specific%20details%20about%20my%20property%20do%20you%20need%20to%20provide%20an%20accurate%20cap%20rate%20range%3F%20Remember%2C%20I%20do%20not%20need%20a%20valuation%20%E2%80%94%20I%20only%20need%20an%20accurate%20cap%20rate%20range.">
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
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                     Assessed Value for Property Tax Purposes
                    </TableCell>
                    <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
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
                                      e.target.value
                                    )
                                  }
                                  className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                                />
                              </div>
                              <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                            </div>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-[370px] text-xs leading-[1.5] [&_strong]:font-semibold [&_b]:font-semibold ">
                            <p className="font-normal">
                             <b> Accuracy matters</b> <br />
                              Enter the property’s <b>current assessed value</b> as shown on the <b> most recent tax bill.</b> This figure is <b>essential</b> for accurately estimating the <b>effective property tax rate,</b> which directly impacts the <b> projected appreciation model</b>.
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="mb-4">
              <h3 className="text-sm font-semibold text-secondary mb-2 bg-[#e7e6e6] py-2 px-3 rounded">
                Financials- Section 1
              </h3>

              <div className="mb-2">
                <h3 className="text-sm font-semibold text-black">
                 For Bank Underwriting Per Bank Guidelines
                </h3>
              </div>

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
                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                          Current Gross Income
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <div>
                                  $ 35,310.00	
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-xs [&_strong]:font-semibold [&_b]:font-semibold ">
                              <p><b>Enter income details in Financials- Section 2.</b> Once completed, the value will display here for quick reference.</p>
                            </TooltipContent>
                          </Tooltip>
                      </TooltipProvider>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"></TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right"> $ 423,720.00  </TableCell>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">Underwritten Vacancy Allowance - Per Bank Guidelines</div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> $ 1,728.00 </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]">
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
                            <TooltipContent className="max-w-[270px] text-xs [&_strong]:font-semibold [&_b]:font-semibold ">
                              <p><b> View the tutorial video titled "Vacancy Allowance" above.
                                Enter no less than 5%,</b> even if the current rate is lower, <b>unless you have strong justification and lender approval.</b>
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                    </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right">  $ 20,736.00   </TableCell>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">Underwritten Management Fee - Per Bank Guidelines</div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]">  $ 3,177.90  </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]">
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
                            <TooltipContent className="max-w-[270px] text-xs [&_strong]:font-semibold [&_b]:font-semibold ">
                              <p className="mb-1"><b>Use the following industry standards for management fees.</b> <br />
                              <b>Self-management or below-market fees</b> are rarely accepted by lenders or buyers as reliable benchmarks.</p>
                              <p className="mb-1"><b>5–15 units: 6%</b></p> 
                              <p className="mb-1"><b>16–50 units (no onsite staff): 8–9%</b> </p>
                              <p><b>50+ units: 4% if landlord pays onsite staff; otherwise, use 6–8%.</b> </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right">  $ 20,736.00   </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              {/* Buyer's Operational Plan Title */}
              <div className="mb-2 mt-4">
                <h3 className="text-sm font-semibold text-black">
                  Owner's Current Operations
                </h3>
              </div>

              <div className="border rounded-lg overflow-hidden ">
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
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                         Current Vacancy Allowance
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]">  $ 3,177.90  </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]">
                        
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
                            <TooltipContent className="max-w-[270px] text-xs [&_strong]:font-semibold [&_b]:font-semibold [&_p]:mb-1">
                              <p><b>View the tutorial video titled "Vacancy Allowance" above.</b></p>
                              <p> Enter your actual vacancy rate. There are no minimums required here.</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right">  $ 20,736.00   </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                         Current Management fee
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]">  $ 3,177.90  </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]">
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
                            <TooltipContent className="max-w-[270px] text-xs [&_strong]:font-semibold [&_b]:font-semibold [&_p]:mb-0">
                              <p> Enter your actual management fee.There are no minimums required here.</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right">  $ 20,736.00   </TableCell>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                         Bad Debt
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]">   $ 172.80   </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]">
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
                            <TooltipContent className="max-w-[270px] text-xs [&_strong]:font-semibold [&_b]:font-semibold [&_p]:mb-0">
                              <p> Represents your property’s actual bad debt as a percentage of scheduled base rent, reflecting rental income that was uncollected based on historical performance under your management.</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right">  $ 20,736.00   </TableCell>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                         Current Property Taxes
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]">    $ 2,854.07     </TableCell>
                      <TableCell valign="top" className="h-8 text-sm px-4 py-2 w-[180px] align-top [&_b]:font-semibold">
                        <TooltipProvider >
                            <Tooltip open={true}>
                              <TooltipTrigger>
                                <b>2.143228%</b>
                              </TooltipTrigger>
                              <TooltipContent side="bottom" align="center" className="max-w-[190px] [&_strong]:font-semibold [&_b]:font-semibold bg-yellow-100 rounded border-0 shadow-none ml-8">
                                <p className="text-sm font-normal">
                                  Effective Property Tax Rate (based on your inputs for assessed value and you current property tax amount.
                                </p>
                                <TooltipArrow className="fill-yellow-200 w-4 h-2" />
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right"> 
                      <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex items-center gap-1.5">
                                <div className="relative flex-1">
                                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                                    $
                                  </span>
                                  <Input
                                    type="text"
                                    value={""}
                                    onChange={(e) => {
                                      const val = e.target.value.replace("%","");
                                    }}
                                    className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                                    placeholder="Enter"
                                  />
                                </div>
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-xs [&_strong]:font-semibold [&_b]:font-semibold text-left ">
                              <p><b>Accuracy matters</b></p>
                              <p>Enter the property's <b>current annual tax amount</b> as listed on the <b>most recent tax bill.</b> This figure is <b>crucial</b> for accurately estimating the <b>effective property tax rate,</b> which directly influences the <b> projected appreciation model.</b></p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                         Current Insurance
                        </div>
                      </TableCell>

                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        <div className="relative flex-1 max-w-[calc(100%_-_21px)]">
                          <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                            $
                          </span>
                          <Input
                            type="text"
                            value={""}
                            onChange={(e) => {
                              const val = e.target.value.replace("%","");
                            }}
                            className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                            placeholder="Enter"
                          />
                        </div>
                      </TableCell>
                       <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        </TableCell>

                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right"> 
                         $ 28,992.00 
                      </TableCell>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                         Current Maintenance
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        <div className="relative flex-1 max-w-[calc(100%_-_21px)]">
                          <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                            $
                          </span>
                          <Input
                            type="text"
                            value={""}
                            onChange={(e) => {
                              const val = e.target.value.replace("%","");
                            }}
                            className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                            placeholder="Enter"
                          />
                        </div>
                      </TableCell>
                       <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right"> 
                          $ 38,400.00 
                      </TableCell>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                         Current Water & Trash
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        <div className="relative flex-1 max-w-[calc(100%_-_21px)]">
                          <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                            $
                          </span>
                          <Input
                            type="text"
                            value={""}
                            onChange={(e) => {
                              const val = e.target.value.replace("%","");
                            }}
                            className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                            readOnly
                            placeholder="Enter"
                          />
                        </div>
                      </TableCell>
                       <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right"> 
                          $ -   
                      </TableCell>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                        Current Electricity
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        <div className="relative flex-1 max-w-[calc(100%_-_21px)]">
                          <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                            $
                          </span>
                          <Input
                            type="text"
                            value={""}
                            onChange={(e) => {
                              const val = e.target.value.replace("%","");
                            }}
                            className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                            readOnly
                            placeholder="Enter"
                          />
                        </div>
                      </TableCell>
                       <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right"> 
                          $ -   
                      </TableCell>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                         Current Landscaping
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        <div className="relative flex-1 max-w-[calc(100%_-_21px)]">
                          <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                            $
                          </span>
                          <Input
                            type="text"
                            value={""}
                            onChange={(e) => {
                              const val = e.target.value.replace("%","");
                            }}
                            className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                            readOnly
                            placeholder="Enter"
                          />
                        </div>
                      </TableCell>
                       <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right"> 
                          $ -   
                      </TableCell>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                         Current Misc. Deductions- Such as Rent Concesssions
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        <div className="relative flex-1 max-w-[calc(100%_-_21px)]">
                          <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                            $
                          </span>
                          <Input
                            type="text"
                            value={""}
                            onChange={(e) => {
                              const val = e.target.value.replace("%","");
                            }}
                            className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                            readOnly
                            placeholder="Enter"
                          />
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right"> 
                          $ -   
                      </TableCell>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm px-4 py- py-0.5 w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                         Other Current Expenses
                        </div>
                      </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="relative flex-1 max-w-[calc(100%_-_21px)]">
                                <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 text-left">
                                  $
                                </span>
                                <Input
                                  type="text"
                                  value={""}
                                  className="h-auto border-[hsl(var(--gold))] bg-white md:text-sm text-sm py-1 pl-[20px] pr-7 focus-visible:ring-0"
                                  readOnly
                                  placeholder="Enter"
                                />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-xs [&_strong]:font-semibold [&_b]:font-semibold text-left ">
                              <p>Enter any applicable items not listed above. If there are multiple items, combine them and input the total here.</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                       <TableCell className="h-8 text-sm px-4 py-0.5 w-[180px]"> 
                        </TableCell>
                      <TableCell className="h-8 text-sm px-4 py-0.5 text-right"> 
                          $ -   
                      </TableCell>
                    </TableRow>

                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Bank Required Reserves */}
            <div className="mb-3">
              <div className="mb-2 mt-4">
                <h3 className="text-sm font-semibold text-black">
                  Bank Required Reserves
                </h3>
              </div>

              <div className="border rounded-lg overflow-x-auto">
                <Table>
                  <TableBody>
                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">
                            ✓
                          </div>
                          Replacement Reserves
                        </div>
                      </TableCell>

                      <TableCell className="h-8 text-sm py-0.5 px-4 w-[100px]">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <span className="text-black flex items-center gap-1.5">
                                $ {replacementReserves.toLocaleString()}
                                <InfoIcon className="w-[15px] h-[15px] text-blue-500 hover:text-blue-700 relative pointer-events-none" />
                              </span>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[270px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold ">
                              <p className="font-normal">
                               Replacement reserves are included to reflect real, ongoing capital needs such as roof, HVAC, and appliance replacements. While not always incurred annually, these costs are inevitable over time and must be planned for to ensure accurate long-term projections.
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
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
                              <p className="font-normal mb-0.5">
                                <b>Replacement Reserves</b> <br />
                               <b> Typically required by lenders at $250–$300 per unit per year. Adjust based on property age and condition.</b> These funds are set aside for <b>major future repairs and replacements, essential for preserving asset value and preventing deferred maintenance.</b>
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

            {/* Totals Section */}
            <div className="mb-3">
              <div className="mb-2 mt-4">
                <h3 className="text-sm font-semibold text-black">Totals</h3>
              </div>

              <div className="border rounded-lg overflow-x-auto mb-2">
                <Table>
                  <TableBody>
                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black w-1/2">
                        <div className="flex items-center [&_b]:font-semibold">
                          <b>Underwritten Expenses & Deductions</b>
                        </div>
                      </TableCell>

                      <TableCell className="h-8 text-sm py-0.5 px-4 w-[100px]">
                        $ 13,673.77 
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-right w-[140px]">
                        <span className="text-black"> $ 164,085.19 </span>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

               <div className="border rounded-lg overflow-x-auto mb-2">
                <Table>
                  <TableBody>
                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">
                            ✓
                          </div>
                          Current Projected Expenses & Deductions
                        </div>
                      </TableCell>

                      <TableCell className="h-8 text-sm py-0.5 px-4 w-[100px]">
                         $ 13,673.77 
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-right w-[140px]">
                        <span className="text-black"> $ 164,085.19  </span>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="border rounded-lg overflow-x-auto mb-2">
                <Table>
                  <TableBody>
                    <TableRow className="bg-blue-50">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black w-1/2">
                        <div className="flex items-center [&_b]:font-semibold">
                          <b> Underwritten Net Operating Income</b>
                        </div>
                      </TableCell>

                      <TableCell className="h-8 text-sm py-0.5 px-4 w-[100px]">
                        <b> $ 21,636.23 </b>
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-right w-[140px]">
                        <span className="text-black"> <b> $ 259,634.81</b> </span>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="border rounded-lg overflow-x-auto mb-2">
                <Table>
                  <TableBody>
                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black w-1/2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">
                            ✓
                          </div>
                          Current Net Operating Income
                        </div>
                      </TableCell>

                      <TableCell className="h-8 text-sm py-0.5 px-4 w-[100px]">
                         $ 21,636.23 
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-right w-[140px]">
                        <span className="text-black"> $ 259,634.81  </span>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-gray-100 px-4 py-2 rounded">
                  <div className="flex justify-between items-center">
                    <span className="text-black text-sm font-medium">Underwritten Expenses & Deductions</span>
                    <span className="text-black font-bold">$ {(underwrittenExpensesDeductions * 12).toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="bg-gray-100 px-4 py-2 rounded">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                      <span className="text-black text-sm font-medium">Buyer Projected Expenses & Deductions</span>
                    </div>
                    <span className="text-black font-bold">$ {(buyerProjectedExpensesDeductions * 12).toLocaleString()}</span>
                  </div>
                </div>
              </div> */}
            </div>

            {/* Net Operating Income Section */}
            {/* <div className="mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-gray-100 px-4 py-2 rounded">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-black text-sm font-medium">Underwritten Net Operating Income</span>
                    <span className="text-black font-bold">$ {underwrittenNetOperatingIncome.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-black text-sm font-medium">Underwritten Cap Rate</span>
                    <span className="text-black font-bold">{underwrittenCapRate.toFixed(4)}%</span>
                  </div>
                </div>
                
                <div className="bg-gray-100 px-4 py-2 rounded">
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                      <span className="text-black text-sm font-medium">Buyer Projected Net Operating Income</span>
                    </div>
                    <span className="text-black font-bold">$ {buyerProjectedNetOperatingIncome.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-black text-white flex items-center justify-center text-[10px] pt-0.5 mr-2">✓</div>
                      <span className="text-black text-sm font-medium">Buyer Projected Capitalization Rate</span>
                    </div>
                    <span className="text-black font-bold">{buyerProjectedCapRate.toFixed(4)}%</span>
                  </div>
                </div>
              </div>
            </div> */}

            {/* Actual Monthly Base Rents Table */}
            <div className="mb-3">
              <div className="mb-2 mt-4">
                <h3 className="text-sm font-semibold text-secondary mb-2 bg-[#e7e6e6] py-2 px-3 rounded">
                  Financials- Section 2
                </h3>
                <div className="bg-yellow-100 px-4 py-2 rounded mb-2">
                  <h4 className="text-black text-sm font-semibold mb-1">
                  The Following Section
                  </h4>
                  <p className="text-sm [&_b]:font-semibold text-black">
                    Enter the <b> current scheduled monthly rents for every unit. For vacant units, use the market rents. Do not reduce</b> this amount <b>for vacancy</b>, concessions, or bad debt, those adjustments are made separately in the expenses and deductions section above.
                  </p>
                </div>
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


            {/* Buyer's 10-Year Investment Outlook */}
            <div className="mb-3">
              <h3 className="text-sm font-semibold text-secondary mb-2 bg-[#e7e6e6] py-2 px-3 rounded">
                10-Year Investment Outlook – After Refinance
              </h3>

              {/*  */}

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
                        Loan to Value- LTV
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        <div className="relative w-40">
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
                              <TooltipContent side="right" align="center" className="max-w-[400px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold bg-yellow-100 rounded border-0 shadow-none">
                                <p className="text-sm font-normal">
                                  Manually input the <b> Loan-to-Value (LTV)</b> to adjust your <b>loan amount, not to exceed</b> the <b> maximum allowable LTV displayed below.</b> You can <b>adjust the value up or down</b> using the control.
                                </p>
                                <TooltipArrow className="fill-yellow-200 w-4 h-2" />
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </TableCell>
                      <TableCell rowSpan={2} colSpan={3} className="h-8 text-sm py-0.5 px-4 text-black"></TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                       Max Loan to Value- LTV
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        68.56%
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
                        Loan Points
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
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Closing Cost
                      </TableCell>
                      <TableCell colSpan={2} className="h-8 text-sm py-0.5 px-4 text-black text-right">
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
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm py-0.5 px-4 text-black"
                      ></TableCell>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm font-semibold py-0.5 px-4 text-black"
                      >
                         Total Cost of Refinance
                      </TableCell>
                      <TableCell className="h-8 text-sm font-semibold py-0.5 px-4 text-black text-right">
                         $ 47,385.48 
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
                        Loan Amount
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right">
                        $ 2,738,548.09 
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
                          Actual Cash-Out Amount
                      </TableCell>
                      <TableCell className="h-8 text-sm font-semibold py-0.5 px-4 text-black text-right">
                         $ 1,024,162.61 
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
                        Interest Rate- Annual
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
                                to="https://chat.openai.com/?utm_source=excel&utm_medium=button&utm_campaign=refinance#q=Please%20provide%20the%20prevailing%20interest%20rate%20for%20financing%20a%20property%20based%20on%20a%20DSCR%20of%201.25%20and%20a%20maximum%20LTV%20of%2075%25.%20Before%20giving%20me%20the%20rate%2C%20ask%20only%20the%20following%20about%20the%20property%3A%20its%20type%20%5Bmultifamily%2C%20retail%2C%20office%2C%20industrial%2C%20storage%2C%20etc.%5D%2C%20the%20number%20of%20units%20or%20general%20size%2C%20the%20loan%20amount%20range%2C%20and%20the%20city%20where%20the%20property%20is%20located.%20If%20%E2%80%94%20and%20only%20if%20%E2%80%94%20I%20specify%20that%20the%20property%20is%20multifamily%2C%20please%20provide%20only%20the%20lowest%20available%20agency%20interest%20rate%20ranges."
                              >
                                <span className="text-sm">
                                  Get Live AI Interest Rate Estimate
                                </span>
                              </Link>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[300px] [&_strong]:font-semibold [&_b]:font-semibold ">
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

              <div className="border rounded-lg overflow-x-auto mb-2">
                <Table>
                  <TableBody>
                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Underwritten Net Operating Income
                      </TableCell>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm py-0.5 px-4 text-black"
                      ></TableCell>
                      <TableCell
                        colSpan={2}
                        className="h-8 text-sm py-0.5 px-4 text-black text-right"
                      >
                        {" "}
                        $1,67,986.00{" "}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              {/*  */}
            </div>

            <div className="mb-10">
              <div className="border rounded-lg overflow-x-auto mb-3">
                <Table className="w-full border-collapse">
                  <TableHeader>
                    <TableRow className="bg-[#e7e6e6]">
                      <TableHead className="h-8 text-left text-sm px-4 py-0.5 text-black">
                        DSCR & LTV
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
                        Debt Service Coverage Ratio (Current)
                      </TableCell>
                      <TooltipProvider>
                            <Tooltip open={true}>
                              <TooltipTrigger>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <div className="flex gap-2 w-[140px]">
                            <div className="relative font-semibold">1.2500</div>
                          </div>
                        </TableCell>
                      </TooltipTrigger>
                       <TooltipContent side="right" align="start" sideOffset={10} className="max-w-[480px] text-sm leading-5 [&_strong]:font-semibold [&_b]:font-semibold bg-yellow-100 rounded border-0 shadow-none text-left [&_p]:text-sm [&_p]:mb-1 -mt-8">
                                <p>
                                <b> Debt Service Coverage Ratio (DSCR) Alert</b>
                                </p>
                                <p>
                                  The DSCR measures a property’s <b> annual Net Operating Income (NOI)</b> relative to its <b> annual debt service</b> (12 months of mortgage payments). Most lenders require this ratio to be at least <b>1.25</b>. If your lender specifies a different minimum, enter that value.
                                </p>
                                <p>If the DSCR is highlighted in red, it means the ratio is below the required threshold. To correct this, you may need to <b> reduce the proposed loan amount, contribute additional equity</b>, or explore alternative loan terms.</p>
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
                       Bank-Adjusted Guidelines:
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                        Minimum Debt Service Coverage Ratio
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right">
                        <TooltipProvider>
                          <Tooltip>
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
                    <TableHead className="h-8 text-left text-sm px-4 py-0.5 text-black">
                     Projected Yearly Cash Flow (Pro Forma)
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

            <div className="mb-3 flex gap-1.5 max-w-[calc(100%_-_300px)]">
              <div className="bg-yellow-100 px-3 py-2 rounded relative mr-2">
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
                  <b> Is your property in one of the following states:</b> Texas, New Mexico, Alaska, Kansas, Louisiana, Mississippi, Missouri, Montana, Idaho, North Dakota, Utah, or Wyoming? <b>Check the box if it is.</b>
                </p>
              </div>

              <div className="checkbox-dv">
                <Checkbox
                className="mt-1.5"
              />
              </div>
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
                              Same market cap rate used for lender’s estimated refinance value.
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
                          {/* <Link
                            className="h-30 inline-flex px-3 py-1 items-cente bg-transparentr space-x-2 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))] rounded-md text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-gold text-black hover:bg-gold-dark font-medium"
                            to={
                              "https://chat.openai.com/#q=I%20want%20to%20estimate%20the%20market%20cap%20rate%20for%20valuing%20my%20income%20property.%20What%20specific%20details%20about%20my%20property%20do%20you%20need%20to%20provide%20an%20accurate%20cap%20rate%20range%3F%20Remember%2C%20I%20do%20not%20need%20a%20valuation%20%E2%80%94%20I%20only%20need%20an%20accurate%20cap%20rate%20range."
                            }
                          >
                            <span className="text-sm">
                              Get AI Market Cap Rate Estimate
                            </span>
                          </Link> */}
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
                          The <b>estimated market value</b> is <b> lower than the lender’s refinance value</b> because one reflects a <b>sale</b>  and the other a  <b>refinance</b>. <b> Future year values</b> are calculated using the <b> annual rent increase percentages</b> from the cash flow section above.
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

            <div className="min-h-8 border transition-colors rounded-lg p-3 mb-3 [&_p]:mb-2 [&_p]:text-sm [&_p]:text-black last:[&_p]:mb-0">
              <p><strong className="font-semibold">Disclosure:</strong></p>
              <p>This financial analysis is generated from user-defined inputs, with the option of AI-driven guidance for loan interest rates and market cap rates. All other assumptions, such as loan terms, refinance costs, property income, and operating expenses, are entered directly by the user. The only preset assumptions within this tool are the annual expense increases, which run in the background to provide consistent and realistic post-refinance cash flow results.</p>
              <p>While every effort has been made to ensure accuracy and clarity, all projections remain estimates and should not be interpreted as guarantees of future performance. Market conditions can vary, and actual results may differ materially. For example, interest rates may change, property values may shift, or lender underwriting standards may differ from those assumed. Projected refinance proceeds and loan terms are based on user-selected inputs and should not be relied upon as an assurance of financing. The market cap rate used to estimate property value is a user-selected variable, which may be guided by current market data but is not a fixed or assured measure. Property appreciation may not follow a straight path over time, but it is included here as a benchmark to help assess post-refinance potential and compare different refinance scenarios.</p>
              <p>This tool is designed to support investment analysis by providing consistent, transparent calculations, but the outcomes depend entirely on the assumptions entered by the user.</p>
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

export default IPRAAnalyzer;
