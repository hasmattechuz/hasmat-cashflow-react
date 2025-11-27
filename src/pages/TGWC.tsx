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
  Building,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Download,
  House,
  Info,
  InfoIcon,
  Printer,
  Save,
} from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { useState, useRef } from "react";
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

const TGWC = () => {
  // Purchase Price Section
  const [purchasePrice, setPurchasePrice] = useState(200000);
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

  const [selectOption1, setSelectOption1] = useState("");
  const [selectOption2, setSelectOption2] = useState("");
  

  return (
    <Layout>
      <div className="min-h-screen p-6 py-0 px-0 [&_b]:font-semibold text-sm">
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

          <div
            className="bg-gradient-to-r from-blue-300 via-blue-200 to-blue-100
                      rounded-2xl border-b-4 border-blue-400
                      shadow-[0px_10px_25px_rgba(0,0,0,0.06)]
                      grid grid-cols-[1.2fr_0.8fr] gap-1 overflow-hidden"
          >
            <div className="px-4 pt-8 pb-0">
              <img
                src="/src/assets/banner.png"
                className="w-full max-h-[320px] object-contain drop-shadow-lg"
              />
            </div>

            <div className="flex items-center justify-center text-center">
              <h1 className="text-4xl leading-tight uppercase font-bold text-blue-800">
                Let's Play The Game <br /> Of Wealth Creation
              </h1>
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 shadow-[0px_10px_25px_rgba(0,0,0,0.06)]">
            <div className="text-sm [&_b]:font-semibold text-black [&_p]:mb-2 last:[&_p]:mb-0 [&_h4]:mb-2 [&_h4]:font-semibold">
              <h4>
                A comprehensive 28-year income property investment simulation
                demonstrating the long-term impact of disciplined refinancing,
                reinvestment, and compounding growth.
              </h4>
              <p>
                The Game of Wealth Creation was developed with exceptional care
                and precision. Every calculation in this simulation reflects
                real-world financial modeling, from expense escalations tied to
                gross operating income, to static annual increases, to refinance
                scenarios constrained by actual banking standards such as
                maximum LTV and minimum DSCR. No shortcuts were taken. Countless
                hours were spent engineering this experience to ensure that
                every assumption, every formula, and every flow mirrors the
                complexity and discipline of real income property investing.
              </p>
              <p>
                For continuity, transitions between refinances and acquisitions
                are modeled without downtime, allowing you to experience an
                uninterrupted strategic pathway. The seven-year refinance cycle
                is an arbitrary benchmark chosen for demonstration purposes. In
                real scenarios, the timing of each refinance would depend on
                market conditions, loan performance, and individual strategy.
              </p>
              <p>
                Although it is unrealistic to expect identical loan terms and
                cap rates over a 21-year span, this simulation is designed to
                illustrate how powerful long-term wealth creation can be when
                equity growth and refinancing are strategically reinvested. It
                helps users visualize a compounding strategy that is difficult
                to fully grasp without numerical modeling.
              </p>
              <p>
                While the numbers are simulated, the mechanics and the lessons
                are real.
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-lg p-0 shadow-[0px_10px_25px_rgba(0,0,0,0.06)]">
            <h3 className="text-sm font-semibold text-black bg-yellow-100 py-2 px-3 text-center rounded-lg italic">
              This game will sharpen your financial instincts. Practice here.
              Replicate in real life. Play responsibly, my friend!
            </h3>

            <div className="p-3">
              <p className="text-center mb-3">
                <b>Prep for Takeoff: Set Your Investment Parameters</b>
              </p>

              <div className="flex justify-center">
                <div className="border border-t-0 rounded-lg overflow-x-auto w-8/12">
                  <Table className="w-full border-collapse [&_b:]:font-semibold ">
                    <TableHeader className="invisible border-0 bg-transparent">
                      <TableRow className="bg-transparent border-0 invisible">
                        <TableHead className="h-0 text-black px-4 py-0 border-0"></TableHead>
                        <TableHead className="h-0 text-black px-4 py-0 border-0 w-[200px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <b>Your Opening Move: How Much Will You Invest?</b>
                        </TableCell>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <div className="relative pr-[21px]">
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
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <b>What Return Do You Demand? Set the Cap Rate</b>
                        </TableCell>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <div className="relative flex items-center gap-1.5">
                            <SelectInput
                              value={selectOption1}
                              onChange={setSelectOption1}
                              options={[
                                "5.50%",
                                "5.75%",
                                "6%",
                                "6.25%",
                                "6.50%",
                                "6.75%",
                                "7%",
                                "7.50%",
                                "8%",
                                "8.50%",
                              ]}
                              placeholder="Enter or Select"
                            />
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger>
                                  <InfoIcon className="w-[15px] h-[15px] min-w-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                                </TooltipTrigger>
                                <TooltipContent className="max-w-[300px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold">
                                  <p>
                                    Make sure your{" "}
                                    <b>
                                      {" "}
                                      cap rate is at least close to or ideally
                                      above your loan’s interest rate.
                                    </b>{" "}
                                    Choosing a cap rate more than 0.5% below
                                    your loan’s interest rate may result in
                                    negative leverage.
                                  </p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <b>
                            What Interest Rate Will You Pay on Your Real Estate
                            Loans?
                          </b>
                        </TableCell>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <div className="relative flex pr-[21px]">
                            <Input
                              type="text"
                              placeholder="Enter %"
                              value={``}
                              className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                            />
                            <TooltipProvider>
                              <Tooltip open={true}>
                                <TooltipTrigger>
                                  <InfoIcon className="w-[0px] h-[15px] text-blue-500 hover:text-blue-700 pointer-events-none invisible" />
                                </TooltipTrigger>
                                <TooltipContent
                                  side="right"
                                  align="center"
                                  sideOffset={41}
                                  className="max-w-[260px] [&_strong]:font-semibold [&_b]:font-semibold [&_p]:text-sm"
                                >
                                  <p className="font-normal text-center">
                                    <Link
                                      to="chat.openai.com/?utm_source=excel&utm_medium=button&utm_campaign=IPS#q=Please%20provide%20the%20lowest%20prevailing%20interest%20rates%20for%20the%20following%20investor-owned%20property%20types%2C%20all%20with%20a%20DSCR%20of%201.25%20and%20max%20LTV%20of%2075%25%3A%20(1)%20multifamily%20Fannie%20Mae%20or%20Freddie%20Mac%20financing%20(under%20%247.5M)%2C%20(2)%20retail%2C%20(3)%20office%2C%20(4)%20industrial%2C%20and%20(5)%20storage."
                                      className="text-sm transition-colors text-[hsl(var(--secondary))] hover:text-[hsl(var(--gold))] font-medium underline"
                                    >
                                      Click here
                                    </Link>{" "}
                                    <br /> for an AI-driven interest rate
                                    tailored to your property type
                                  </p>
                                  <TooltipArrow className="fill-black/10 w-4 h-2" />
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <b>How Much Will You Raise Rents Each Year?</b>
                        </TableCell>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <div className="relative flex items-center gap-1.5">
                            <SelectInput
                              value={selectOption2}
                              onChange={setSelectOption2}
                              options={["3%", "3.50%", "4%", "4.50%", "5%"]}
                              placeholder="Enter or Select"
                            />

                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger>
                                  <InfoIcon className="w-[15px] h-[15px] min-w-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                                </TooltipTrigger>
                                <TooltipContent className="max-w-[300px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold">
                                  <p>
                                    <b>
                                      Align rent increases with local inflation,
                                    </b>{" "}
                                    typically{" "}
                                    <b>2.5–3.5% per year for conservative</b>{" "}
                                    projections. Adjust based on your market’s
                                    rental trends, using higher rates{" "}
                                    <b>(e.g., 4–5%) for high-demand areas</b> or
                                    lower rates{" "}
                                    <b>(e.g., 2%) for slower markets</b>
                                  </p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <b>
                            Interest Rate Earned on Cashflow Held Before Next
                            Investment
                          </b>
                        </TableCell>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <div className="relative">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger>
                                  <div className="relative flex items-center gap-1.5">
                                    <Input
                                      type="text"
                                      placeholder="Enter %"
                                      value={``}
                                      className="h-auto border-[hsl(var(--gold))] md:text-sm text-sm py-1 pl-2 focus-visible:ring-0"
                                    />
                                    <InfoIcon className="w-[15px] h-[15px] min-w-[15px] text-blue-500 hover:text-blue-700 pointer-events-none" />
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent className="max-w-[340px] text-xs leading-5 [&_strong]:font-semibold [&_b]:font-semibold [&_p]:mb-1">
                                  <p>
                                    <b>
                                      Enter the estimated annual return you
                                      expect to earn on your property’s cash
                                      flow while it remains uninvested.
                                    </b>{" "}
                                    This represents short-term, low-risk income
                                    from funds temporarily held before the next
                                    acquisition or reinvestment.
                                  </p>
                                  <p>
                                    <b>Examples:</b> <br />
                                    <b>
                                      High-yield savings accounts, money market
                                      funds, short-term Treasury bills, or bank
                                      certificates of deposit (CDs).
                                    </b>
                                  </p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <b>
                            Fuel Your Wealth: How Much Cashflow Will You
                            Reinvest?{" "}
                          </b>
                        </TableCell>
                        <TableCell className="h-8 text-sm py-0.5 px-4 text-black">
                          <div className="relative flex items-center pr-[21px]">
                            <SelectInput
                              value={selectOption1}
                              onChange={setSelectOption1}
                              options={[
                                "0%",
                                "10%",
                                "20%",
                                "30%",
                                "40%",
                                "50%",
                                "60%",
                                "70%",
                                "80%",
                                "90%",
                                "100%",
                              ]}
                              placeholder="Enter or Select"
                            />
                          </div>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-0 shadow-[0px_10px_25px_rgba(0,0,0,0.06)]">
            <h3 className="text-sm font-semibold text-black bg-yellow-100 py-2 px-3 text-center rounded-lg italic">
              Player, Year 1 Begins – Your journey to wealth starts now. Acquire
              your first property and let the cash flow begin!
            </h3>

            <div className="flex justify-center p-3">
              <div className="border rounded-lg overflow-x-auto w-8/12">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead
                        colSpan={4}
                        className="text-left text-sm px-4 py-0.5 text-black bg-green-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <b> Purchase Property 1 </b>
                        </div>
                      </TableHead>
                      <TableHead className="text-sm px-4 text-right py-1 text-black">
                        <div className="flex flex-col justify-center text-center gap-0.5">
                          <Building className="mx-auto w-6 h-6" />
                          <b className="text-xs"> Acquisition </b>
                        </div>
                      </TableHead>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Amount Invested
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 800,000.00
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Purchase Price
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 2,777,282.96
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Loan Amount
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 1,977,282.96
                      </TableHead>
                    </TableRow>

                    <TableRow>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Year
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Cashflow
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Appreciation
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Loan Balance Reduction
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5 align-bottom">
                        Interest Earned <br /> on Cashflow
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">1</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 44,617.05{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 2,971,514.73{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 23,580.71
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">2</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 37,493.32
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 2,777,282.96
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 22,100.60{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,499.73{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">3</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 52,006.98{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,080,560.48
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 25,159.96{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,724.69{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">4</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 59,672.94{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,193,574.10
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 26,844.97{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,956.40{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">5</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 67,625.11{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,310,699.02
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 28,642.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,195.06{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">6</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 75,874.04{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,432,083.81
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 30,561.09{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,440.88{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">7</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 84,430.67{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,557,882.38
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 32,607.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,694.08{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        Totals{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 386,642.77
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 645,227.27{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 189,497.96
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right font-medium">
                        $ 12,510.85
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-0 shadow-[0px_10px_25px_rgba(0,0,0,0.06)]">
            <h3 className="text-sm font-semibold text-black bg-yellow-100 py-2 px-3 text-center rounded-lg italic">
              Game On, Player – Year 8 Begins! Refinance Property 1 and grow
              your empire with Property 2!
            </h3>

            <div className="flex justify-center flex-col gap-3 p-3">
              <div className="border rounded-lg mx-auto overflow-x-auto w-8/12">
                <Table>
                  <TableHeader>
                    <TableRow className="">
                      <TableHead
                        colSpan={4}
                        className="text-left text-sm px-4 py-0.5 text-black bg-blue-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <b> Property 1- First Refinance & Keep </b>
                        </div>
                      </TableHead>
                      <TableHead className="text-sm px-3 text-right py-1 text-black">
                        <div className="flex flex-col justify-center text-center gap-0.5">
                          <CircleDollarSign className="mx-auto w-5 h-5" />
                          <b className="text-xs"> Cash-Out Refinance </b>
                        </div>
                      </TableHead>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Amount of Cashflow + Interest to Reinvest
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 199,576.81
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Cash-Out from Refinance
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 595,387.46
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Total to Reinvest
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 794,964.27
                      </TableHead>
                    </TableRow>

                    <TableRow>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Year
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Cashflow
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Appreciation
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Loan Balance Reduction
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5 align-bottom">
                        Interest Earned <br /> on Cashflow
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">1</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 44,617.05{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 2,971,514.73{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 23,580.71
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">2</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 37,493.32
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 2,777,282.96
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 22,100.60{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,499.73{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">3</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 52,006.98{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,080,560.48
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 25,159.96{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,724.69{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">4</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 59,672.94{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,193,574.10
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 26,844.97{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,956.40{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">5</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 67,625.11{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,310,699.02
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 28,642.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,195.06{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">6</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 75,874.04{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,432,083.81
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 30,561.09{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,440.88{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">7</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 84,430.67{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,557,882.38
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 32,607.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,694.08{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        Totals{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 386,642.77
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 645,227.27{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 189,497.96
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right font-medium">
                        $ 12,510.85
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="border rounded-lg mx-auto overflow-x-auto w-8/12">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead
                        colSpan={4}
                        className="text-left text-sm px-4 py-0.5 text-black bg-green-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <b>Purchase Property 2 </b>
                        </div>
                      </TableHead>
                      <TableHead className="text-sm px-4 text-right py-1 text-black">
                        <div className="flex flex-col justify-center text-center gap-0.5">
                          <Building className="mx-auto w-6 h-6" />
                          <b className="text-xs"> Acquisition </b>
                        </div>
                      </TableHead>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Amount Invested
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 794,964.27
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Purchase Price
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 2,759,800.90
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Loan Amount
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 1,964,836.63
                      </TableHead>
                    </TableRow>

                    <TableRow>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Year
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Cashflow
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Appreciation
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Loan Balance Reduction
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5 align-bottom">
                        Interest Earned <br /> on Cashflow
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">1</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 44,617.05{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 2,971,514.73{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 23,580.71
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">2</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 37,493.32
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 2,777,282.96
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 22,100.60{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,499.73{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">3</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 52,006.98{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,080,560.48
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 25,159.96{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,724.69{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">4</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 59,672.94{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,193,574.10
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 26,844.97{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,956.40{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">5</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 67,625.11{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,310,699.02
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 28,642.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,195.06{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">6</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 75,874.04{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,432,083.81
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 30,561.09{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,440.88{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">7</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 84,430.67{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,557,882.38
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 32,607.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,694.08{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        Totals{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 386,642.77
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 645,227.27{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 189,497.96
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right font-medium">
                        $ 12,510.85
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-0 shadow-[0px_10px_25px_rgba(0,0,0,0.06)]">
            <h3 className="text-sm font-semibold text-black bg-yellow-100 py-2 px-3 text-center rounded-lg italic">
              Player, it’s Year 15 – You’re playing like a pro. Refinance
              Properties 1 & 2 again and unlock Property 3!
            </h3>

            <div className="flex justify-center flex-col gap-3 p-3">
              <div className="border rounded-lg mx-auto overflow-x-auto w-8/12">
                <Table>
                  <TableHeader>
                    <TableRow className="">
                      <TableHead
                        colSpan={4}
                        className="text-left text-sm px-4 py-0.5 text-black bg-blue-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <b> Property 1- Second Refinance & Keep </b>
                        </div>
                      </TableHead>
                      <TableHead className="text-sm px-3 text-right py-1 text-black">
                        <div className="flex flex-col justify-center text-center gap-0.5">
                          <CircleDollarSign className="mx-auto w-5 h-5" />
                          <b className="text-xs"> Cash-Out Refinance </b>
                        </div>
                      </TableHead>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Amount of Cashflow + Interest to Reinvest
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 278,924.89
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Cash-Out from Refinance
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 900,150.23
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Total to Reinvest
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 1,179,075.12
                      </TableHead>
                    </TableRow>

                    <TableRow>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Year
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Cashflow
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Appreciation
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Loan Balance Reduction
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5 align-bottom">
                        Interest Earned <br /> on Cashflow
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">1</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 44,617.05{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 2,971,514.73{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 23,580.71
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">2</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 37,493.32
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 2,777,282.96
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 22,100.60{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,499.73{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">3</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 52,006.98{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,080,560.48
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 25,159.96{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,724.69{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">4</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 59,672.94{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,193,574.10
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 26,844.97{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,956.40{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">5</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 67,625.11{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,310,699.02
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 28,642.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,195.06{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">6</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 75,874.04{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,432,083.81
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 30,561.09{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,440.88{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">7</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 84,430.67{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,557,882.38
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 32,607.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,694.08{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        Totals{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 386,642.77
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 645,227.27{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 189,497.96
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right font-medium">
                        $ 12,510.85
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="border rounded-lg mx-auto overflow-x-auto w-8/12">
                <Table>
                  <TableHeader>
                    <TableRow className="">
                      <TableHead
                        colSpan={4}
                        className="text-left text-sm px-4 py-0.5 text-black bg-blue-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <b> Property 2- First Refinance & Keep </b>
                        </div>
                      </TableHead>
                      <TableHead className="text-sm px-3 text-right py-1 text-black">
                        <div className="flex flex-col justify-center text-center gap-0.5">
                          <CircleDollarSign className="mx-auto w-5 h-5" />
                          <b className="text-xs"> Cash-Out Refinance </b>
                        </div>
                      </TableHead>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Amount of Cashflow + Interest to Reinvest
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 198,320.54
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Cash-Out from Refinance
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 591,639.70
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Total to Reinvest
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 789,960.24
                      </TableHead>
                    </TableRow>

                    <TableRow>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Year
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Cashflow
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Appreciation
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Loan Balance Reduction
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5 align-bottom">
                        Interest Earned <br /> on Cashflow
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">1</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 44,617.05{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 2,971,514.73{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 23,580.71
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">2</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 37,493.32
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 2,777,282.96
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 22,100.60{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,499.73{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">3</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 52,006.98{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,080,560.48
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 25,159.96{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,724.69{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">4</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 59,672.94{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,193,574.10
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 26,844.97{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,956.40{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">5</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 67,625.11{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,310,699.02
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 28,642.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,195.06{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">6</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 75,874.04{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,432,083.81
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 30,561.09{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,440.88{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">7</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 84,430.67{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,557,882.38
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 32,607.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,694.08{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        Totals{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 386,642.77
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 645,227.27{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 189,497.96
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right font-medium">
                        $ 12,510.85
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="border rounded-lg mx-auto overflow-x-auto w-8/12">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead
                        colSpan={4}
                        className="text-left text-sm px-4 py-0.5 text-black bg-green-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <b>Purchase Property 3 </b>
                        </div>
                      </TableHead>
                      <TableHead className="text-sm px-4 text-right py-1 text-black">
                        <div className="flex flex-col justify-center text-center gap-0.5">
                          <Building className="mx-auto w-6 h-6" />
                          <b className="text-xs"> Acquisition </b>
                        </div>
                      </TableHead>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Amount Invested
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 1,969,035.36
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Purchase Price
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 6,835,710.44
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Loan Amount
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 4,866,675.08
                      </TableHead>
                    </TableRow>

                    <TableRow>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Year
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Cashflow
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Appreciation
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Loan Balance Reduction
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5 align-bottom">
                        Interest Earned <br /> on Cashflow
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">1</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 44,617.05{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 2,971,514.73{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 23,580.71
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">2</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 37,493.32
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 2,777,282.96
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 22,100.60{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,499.73{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">3</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 52,006.98{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,080,560.48
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 25,159.96{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,724.69{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">4</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 59,672.94{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,193,574.10
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 26,844.97{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,956.40{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">5</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 67,625.11{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,310,699.02
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 28,642.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,195.06{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">6</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 75,874.04{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,432,083.81
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 30,561.09{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,440.88{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">7</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 84,430.67{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,557,882.38
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 32,607.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,694.08{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        Totals{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 386,642.77
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 645,227.27{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 189,497.96
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right font-medium">
                        $ 12,510.85
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-0 shadow-[0px_10px_25px_rgba(0,0,0,0.06)]">
            <h3 className="text-sm font-semibold text-black bg-yellow-100 py-2 px-3 text-center rounded-lg italic">
              Final Phase Unlocked – Welcome to Year 22: Player, you will now
              refinance all 3 properties to acquire your 4th. The portfolio
              expands!
            </h3>

            <div className="flex justify-center flex-col gap-3 p-3">
              <div className="border rounded-lg mx-auto overflow-x-auto w-8/12">
                <Table>
                  <TableHeader>
                    <TableRow className="">
                      <TableHead
                        colSpan={4}
                        className="text-left text-sm px-4 py-0.5 text-black bg-blue-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <b> Property 1- Third Refinance & Keep </b>
                        </div>
                      </TableHead>
                      <TableHead className="text-sm px-3 text-right py-1 text-black">
                        <div className="flex flex-col justify-center text-center gap-0.5">
                          <CircleDollarSign className="mx-auto w-5 h-5" />
                          <b className="text-xs"> Cash-Out Refinance </b>
                        </div>
                      </TableHead>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Amount of Cashflow + Interest to Reinvest
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 353,345.29
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Cash-Out from Refinance
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 1,138,156.73
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Total to Reinvest
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 1,491,502.02
                      </TableHead>
                    </TableRow>

                    <TableRow>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Year
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Cashflow
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Appreciation
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Loan Balance Reduction
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5 align-bottom">
                        Interest Earned <br /> on Cashflow
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">1</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 44,617.05{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 2,971,514.73{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 23,580.71
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">2</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 37,493.32
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 2,777,282.96
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 22,100.60{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,499.73{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">3</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 52,006.98{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,080,560.48
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 25,159.96{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,724.69{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">4</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 59,672.94{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,193,574.10
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 26,844.97{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,956.40{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">5</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 67,625.11{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,310,699.02
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 28,642.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,195.06{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">6</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 75,874.04{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,432,083.81
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 30,561.09{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,440.88{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">7</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 84,430.67{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,557,882.38
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 32,607.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,694.08{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        Totals{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 386,642.77
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 645,227.27{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 189,497.96
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right font-medium">
                        $ 12,510.85
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="border rounded-lg mx-auto overflow-x-auto w-8/12">
                <Table>
                  <TableHeader>
                    <TableRow className="">
                      <TableHead
                        colSpan={4}
                        className="text-left text-sm px-4 py-0.5 text-black bg-blue-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <b> Property 2- Second Refinance & Keep </b>
                        </div>
                      </TableHead>
                      <TableHead className="text-sm px-3 text-right py-1 text-black">
                        <div className="flex flex-col justify-center text-center gap-0.5">
                          <CircleDollarSign className="mx-auto w-5 h-5" />
                          <b className="text-xs"> Cash-Out Refinance </b>
                        </div>
                      </TableHead>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Amount of Cashflow + Interest to Reinvest
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 277,169.16
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Cash-Out from Refinance
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 894,484.09
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Total to Reinvest
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 1,171,653.24
                      </TableHead>
                    </TableRow>

                    <TableRow>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Year
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Cashflow
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Appreciation
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Loan Balance Reduction
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5 align-bottom">
                        Interest Earned <br /> on Cashflow
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">1</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 44,617.05{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 2,971,514.73{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 23,580.71
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">2</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 37,493.32
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 2,777,282.96
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 22,100.60{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,499.73{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">3</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 52,006.98{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,080,560.48
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 25,159.96{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,724.69{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">4</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 59,672.94{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,193,574.10
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 26,844.97{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,956.40{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">5</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 67,625.11{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,310,699.02
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 28,642.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,195.06{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">6</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 75,874.04{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,432,083.81
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 30,561.09{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,440.88{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">7</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 84,430.67{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,557,882.38
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 32,607.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,694.08{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        Totals{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 386,642.77
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 645,227.27{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 189,497.96
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right font-medium">
                        $ 12,510.85
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="border rounded-lg mx-auto overflow-x-auto w-8/12">
                <Table>
                  <TableHeader>
                    <TableRow className="">
                      <TableHead
                        colSpan={4}
                        className="text-left text-sm px-4 py-0.5 text-black bg-blue-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <b> Property 3- First Refinance & Keep </b>
                        </div>
                      </TableHead>
                      <TableHead className="text-sm px-3 text-right py-1 text-black">
                        <div className="flex flex-col justify-center text-center gap-0.5">
                          <CircleDollarSign className="mx-auto w-5 h-5" />
                          <b className="text-xs"> Cash-Out Refinance </b>
                        </div>
                      </TableHead>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Amount of Cashflow + Interest to Reinvest
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 491,217.24
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Cash-Out from Refinance
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 1,465,423.71
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Total to Reinvest
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 1,956,640.95
                      </TableHead>
                    </TableRow>

                    <TableRow>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Year
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Cashflow
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Appreciation
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Loan Balance Reduction
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5 align-bottom">
                        Interest Earned <br /> on Cashflow
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">1</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 44,617.05{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 2,971,514.73{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 23,580.71
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">2</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 37,493.32
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 2,777,282.96
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 22,100.60{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,499.73{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">3</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 52,006.98{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,080,560.48
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 25,159.96{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,724.69{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">4</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 59,672.94{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,193,574.10
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 26,844.97{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,956.40{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">5</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 67,625.11{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,310,699.02
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 28,642.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,195.06{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">6</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 75,874.04{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,432,083.81
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 30,561.09{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,440.88{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">7</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 84,430.67{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,557,882.38
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 32,607.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,694.08{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        Totals{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 386,642.77
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 645,227.27{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 189,497.96
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right font-medium">
                        $ 12,510.85
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="border rounded-lg mx-auto overflow-x-auto w-8/12">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead
                        colSpan={4}
                        className="text-left text-sm px-4 py-0.5 text-black bg-green-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <b>Purchase Property 4</b>
                        </div>
                      </TableHead>
                      <TableHead className="text-sm px-4 text-right py-1 text-black">
                        <div className="flex flex-col justify-center text-center gap-0.5">
                          <Building className="mx-auto w-6 h-6" />
                          <b className="text-xs"> Acquisition </b>
                        </div>
                      </TableHead>
                    </TableRow>

                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Amount Invested
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 4,619,796.21
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Purchase Price
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 16,038,101.62
                      </TableHead>
                    </TableRow>
                    <TableRow className="bg-blue-50">
                      <TableHead
                        colSpan={4}
                        className="h-8 w-28 text-black text-left text-sm px-4 py-0.5"
                      >
                        Loan Amount
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5">
                        $ 11,418,305.40
                      </TableHead>
                    </TableRow>

                    <TableRow>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Year
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Cashflow
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Appreciation
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-left text-sm px-4 py-0.5 align-bottom">
                        Loan Balance Reduction
                      </TableHead>
                      <TableHead className="h-8 w-28 text-black text-right text-sm px-4 py-0.5 align-bottom">
                        Interest Earned <br /> on Cashflow
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">1</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 44,617.05{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 2,971,514.73{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 23,580.71
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">2</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 37,493.32
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 2,777,282.96
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 22,100.60{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,499.73{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">3</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 52,006.98{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,080,560.48
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 25,159.96{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,724.69{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">4</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 59,672.94{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,193,574.10
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 26,844.97{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 1,956.40{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">5</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 67,625.11{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,310,699.02
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 28,642.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,195.06{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">6</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 75,874.04{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,432,083.81
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 30,561.09{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,440.88{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell className="text-sm px-4 py-2">7</TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 84,430.67{" "}
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        $ 3,557,882.38
                      </TableCell>
                      <TableCell className="text-sm px-4 py-2">
                        {" "}
                        $ 32,607.82{" "}
                      </TableCell>
                      <TableCell className="text-right text-sm px-4 py-2">
                        {" "}
                        $ 2,694.08{" "}
                      </TableCell>
                    </TableRow>

                    <TableRow className=" bg-[#fffaf0] hover:bg-[#fffaf0]">
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        Totals{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 386,642.77
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 645,227.27{" "}
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black font-medium">
                        $ 189,497.96
                      </TableCell>
                      <TableCell className="h-8 text-sm py-0.5 px-4 text-black text-right font-medium">
                        $ 12,510.85
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 shadow-[0px_10px_25px_rgba(0,0,0,0.06)]">
            <div className="border rounded-lg mx-auto overflow-x-auto w-full">
              <Table>
                <TableBody>
                  <TableRow className="border-none">
                    <TableCell className="text-sm px-4 py-2">
                      <div className="flex items-center gap-3 w-full">
                        <span className="whitespace-nowrap font-medium">
                          At the start of year 22, you're generating annual cashflow of
                        </span>

                        <input
                          type="text"
                          className="flex-grow bg-transparent border-0 border-b-2 border-dotted border-gray-400 px-1 focus:outline-none font-semibold text-sm"
                          placeholder=""
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2 w-[180px]"><b>$ 466,935.79 </b></TableCell>
                  </TableRow>

                  <TableRow className="border-none">
                    <TableCell className="text-sm px-4 py-2">
                      <div className="flex items-center gap-3 w-full">
                        <span className="whitespace-nowrap font-medium">
                          You will be commanding a portfolio of four properties worth
                        </span>

                        <input
                          type="text"
                          className="flex-grow bg-transparent border-0 border-b-2 border-dotted border-gray-400 px-1 focus:outline-none font-semibold text-sm"
                          placeholder=""
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2 w-[180px]"><b>$ 466,935.79 </b></TableCell>
                  </TableRow>

                  <TableRow className="border-none">
                    <TableCell className="text-sm px-4 py-2">
                      <div className="flex items-center gap-3 w-full">
                        <span className="whitespace-nowrap font-medium">
                          You now hold equity across your entire portfolio in the amount of
                        </span>

                        <input
                          type="text"
                          className="flex-grow bg-transparent border-0 border-b-2 border-dotted border-gray-400 px-1 focus:outline-none font-semibold text-sm"
                          placeholder=""
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2 w-[180px]"><b>$ 466,935.79 </b></TableCell>
                  </TableRow>

                  <TableRow className="border-none">
                    <TableCell className="text-sm px-4 py-2">
                      <div className="flex items-center gap-3 w-full">
                        <span className="whitespace-nowrap font-medium">
                          You will be building equity at an accelerated pace per year to the tune of
                        </span>

                        <input
                          type="text"
                          className="flex-grow bg-transparent border-0 border-b-2 border-dotted border-gray-400 px-1 focus:outline-none font-semibold text-sm"
                          placeholder=""
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2 w-[180px]"><b>$ 466,935.79 </b></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="border rounded-lg mx-auto overflow-x-auto w-full mt-2">
              <Table>
                <TableBody>
                  <TableRow className="border-none">
                    <TableCell className="text-sm px-4 py-2">
                      <div className="flex items-center gap-3 w-full">
                        <span className="whitespace-nowrap font-medium">
                          At the start of year 28, you’re generating annual cashflow of
                        </span>

                        <input
                          type="text"
                          className="flex-grow bg-transparent border-0 border-b-2 border-dotted border-gray-400 px-1 focus:outline-none font-semibold text-sm"
                          placeholder=""
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2 w-[180px]"><b>$ 466,935.79 </b></TableCell>
                  </TableRow>

                  <TableRow className="border-none">
                    <TableCell className="text-sm px-4 py-2">
                      <div className="flex items-center gap-3 w-full">
                        <span className="whitespace-nowrap font-medium">
                          You will be commanding a portfolio of four properties worth
                        </span>

                        <input
                          type="text"
                          className="flex-grow bg-transparent border-0 border-b-2 border-dotted border-gray-400 px-1 focus:outline-none font-semibold text-sm"
                          placeholder=""
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2 w-[180px]"><b>$ 466,935.79 </b></TableCell>
                  </TableRow>

                  <TableRow className="border-none">
                    <TableCell className="text-sm px-4 py-2">
                      <div className="flex items-center gap-3 w-full">
                        <span className="whitespace-nowrap font-medium">
                          You now hold equity across your entire portfolio in the amount of
                        </span>

                        <input
                          type="text"
                          className="flex-grow bg-transparent border-0 border-b-2 border-dotted border-gray-400 px-1 focus:outline-none font-semibold text-sm"
                          placeholder=""
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-sm px-4 py-2 w-[180px]"><b>$ 466,935.79 </b></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>

          <div className="bg-white rounded-lg p-0 shadow-[0px_10px_25px_rgba(0,0,0,0.06)]">
            <h3 className="text-sm font-semibold text-black bg-yellow-100 py-2 px-3 text-center rounded-lg italic">
              And now, you can keep “refi-stacking,” the choice is yours. Your
              next levels are already in sight. <br />
              You’ve completed The Game of Wealth Creation. The moves were
              simulated, but the lessons are real. Now go play the real game and
              win.
            </h3>
          </div>

          <div className="bg-white rounded-lg p-3 shadow-[0px_10px_25px_rgba(0,0,0,0.06)]">
            <div className="flex items-center justify-between">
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

export default TGWC;
