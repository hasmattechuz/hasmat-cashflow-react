import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calculator, X } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import multistoryApartment from "@/assets/multistory-apartment.jpg";
const Tools = () => {
  const calculatorTools = [{
    id: 1,
    title: "IPA- Income Property Analyzer",
    description: "Analyze the performance, market value, and cash-out potential of properties you already own.",
    main_description: `
        <h4 class="font-semibold mb-1">What it does</h4>
        <p>Designed for properties you already own, <strong>IPA</strong> gives you a clear snapshot of current
        performance. It breaks down net operating income, cash flow, expenses, and debt service to
        show how your property is functioning today. It also provides a snapshot of market value and
        maximum cash-out availability, using live market rates to make the refinance view accurate and
        achievable. Beyond the snapshot, <strong>IPA</strong> shows how your existing loan structure and day-to-day
        operations translate into cash flow, loan paydown, and long-term equity growth. This helps you
        track efficiency and prepare for refinancing or sale. You can also save scenarios, generate
        professional PDF reports, and print them for easy sharing and presentation.</p>
        <h4 class="font-semibold my-2">For Agents/Brokers</h4>
        <ul>
          <li><strong>Portfolio Review Tool:</strong> Use <strong>IPA</strong> to help your clients analyze their current portfolio and
            uncover strengths, weaknesses, and opportunities. This review naturally serves as a
            gateway to more deals by taking the same financial data into <strong>IPRA</strong> to explore cash-out
            options, and then applying the cash-out in <strong>IPPA</strong> to evaluate live acquisition
            opportunities. What begins as a performance check becomes a pathway to new
            transactions.</li>
          <li><strong>Advisory Edge:</strong> Provide data-driven insight when advising clients on whether to refinance, hold, or sell.</li>
          <li><strong>Client Retention:</strong> Offer ongoing portfolio reviews to build long-term trust and repeat business.</li>
          <li><strong>Professional Deliverables:</strong> Save analysis scenarios, generate branded PDF reports, and print them for client presentations or files.</li>
        </ul>
        <h4 class="font-semibold my-2">For Investors</h4>
        <ul>
          <li><strong>Performance Tracking:</strong> Monitor cash flow, NOI, DSCR, and expenses for each property you own.</li>
          <li><strong>Value and Cash-Out Snapshot:</strong> See an at-a-glance estimate of market value and how much cash you could likely pull on a refinance, based on real achievable rates.</li>
          <li><strong>Refinance Prep:</strong> Review your numbers in advance to anticipate how lenders will evaluate your property.</li>
          <li><strong>Efficiency Check:</strong> Identify areas where expenses are creeping or income is underperforming.</li>
          <li><strong>Exit Strategy Support:</strong> Prepare accurate performance data to evaluate whether to hold, refinance, or sell the property.</li>
          <li><strong>Documentation Ready:</strong> Save scenarios, generate PDFs, and print them to share with partners, advisors, or lenders.</li>
        </ul>
      `
  }, {
    id: 2,
    title: "IPPA- Income Property Purchase Analyzer",
    description: "Underwrite and compare income property acquisitions with true cap rates, lender-aligned loan terms, and 10-year cash flow with equity projections.",
    main_description: `
        <h4 class="font-semibold mb-1">What it does</h4>
        <p>Purpose-built to underwrite and compare property acquisitions, <strong>IPPA</strong> shows you accurate
        numbers based on adjusted price and loan term scenarios. It cuts through misleading broker-
        advertised cap rates by calculating the true cap rate as a lender would. You can plug in a
        realistic 6-month pro forma to see the cap rate and value it produces, revealing whether you’re
        buying over or under market value. By using accurate live market rates and lender-aligned
        criteria, the analysis is grounded in real achievable numbers. This tool also provides an
        accurate projection of the minimum buyer equity (down payment) the lender will require, giving
        you immediate clarity on whether you or your clients have enough capital for the deal. Beyond
        year one, <strong>IPPA</strong> offers a powerful 10-year cash flow growth analysis, with user-adjusted rent
        increases and equity growth from appreciation and loan balance reduction under lender-aligned
        terms. You can also save scenarios, generate professional PDF reports, and print them for
        sharing or presentation.</p>
        <h4 class="font-semibold my-2">For Agents/Brokers</h4>
        <ul>
          <li><strong>Client Education Tool:</strong> Walk buyers through a live analysis so they can see why a deal is or isn’t strong, positioning you as a trusted advisor rather than just a salesperson.</li>
          <li><strong>Side-by-Side Pitching:</strong> Compare multiple acquisitions head-to-head to reveal which deal offers the strongest fundamentals and long-term returns, helping clients choose wisely.</li>
          <li><strong>Capital Readiness Check:</strong> Quickly see whether your clients have enough capital for the deals they’re considering.</li>
          <li><strong>Listing Edge:</strong> Demonstrate to sellers and appraisers that the asking price is justified by income performance, giving credibility in competitive markets.</li>
          <li><strong>Professional Deliverables:</strong> Save analyses, generate branded PDF reports, and print them for polished client presentations.</li>
        </ul>
        <h4 class="font-semibold my-2">For Investors</h4>
        <ul>
          <li><strong>Market-Check Utility:</strong> Instantly test whether a deal meets your required cash-on-cash ROI or cap rate.</li>
          <li><strong>Property Comparison:</strong> Compare multiple acquisitions to see which property offers the strongest returns and long-term growth potential.</li>
          <li><strong>Capital Readiness Check:</strong> See immediately whether you have enough capital to meet lender requirements and move forward with the deal.</li>
          <li><strong>Negotiation Leverage:</strong> Support your offers with professional underwriting that reflects
          how the deal performs under real financing terms and live rates, making your price both
          credible and defensible.</li>
          <li><strong>Documentation Ready:</strong> Save scenarios, generate PDFs, and print them to share with partners, advisors, or lenders.</li>
        </ul>
      `
  }, {
    id: 3,
    title: "IPRA- Income Property Refinance Analyzer",
    description: "Analyze refinance options, cash-out or rate reduction, using live rates to see the impact on cash flow and equity over 10 years.",
    main_description: `
        <h4 class="font-semibold mb-1">What it does</h4>
        <p>Purpose-built to analyze and compare refinance scenarios, <strong>IPRA</strong> shows you how much equity
        you can realistically pull from an income property, or lets you run a refinance with no cash-out at
        all just to lower your interest rate or restructure debt. It uses accurate live market rates, along
        with lender-aligned criteria such as minimum DSCR and maximum LTV, so your analysis is
        based on real achievable numbers. <strong>IPRA</strong> then projects how new loan terms will impact cash
        flow and long-term equity growth. Whether refinancing is optional or required, <strong>IPRA</strong> gives you a
        clear view of how it affects your financial position. You can also save scenarios, generate
        professional PDF reports, and print them for sharing or presentation.</p>
        <h4 class="font-semibold my-2">For Agents/Brokers</h4>
        <ul>
          <li><strong>Client Engagement Tool:</strong> Show property owners different refinance paths, from cash-out to rate reduction, to build trust and open doors to new opportunities.</li>
          <li><strong>Deal Expansion:</strong> Use <strong>IPRA</strong> to calculate cash-out proceeds and see how much buying
          power your refinance creates. Then take that equity into the market and underwrite live
          deals with <strong>IPPA</strong> to evaluate what those funds can achieve over the next 10 years. You
          can also adjust the cash-out amount in <strong>IPRA</strong> to match the equity needs of specific deals,
          giving you a dynamic way to align refinance strategies with acquisition opportunities.</li>
          <li><strong>Portfolio Advisor:</strong> Position yourself as a trusted advisor by helping clients evaluate whether a refinance strengthens or weakens their position.</li>
          <li><strong>Listing Edge:</strong> For potential sellers, compare the benefits of refinancing versus selling. If
          refinancing doesn’t release enough equity, strains cash flow, or current market
          conditions favor a sale, <strong>IPRA</strong> gives clients the clarity to decide with confidence.</li>
          <li><strong>Professional Deliverables:</strong> Save analyses, generate branded PDF reports, and print them for polished client presentations.</li>
        </ul>
        <h4 class="font-semibold my-2">For Investors</h4>
        <ul>
          <li><strong>Cash-Out Flexibility:</strong> Adjust how much equity you want to pull, or run the refinance with no cash-out just to lower your interest rate.</li>
          <li><strong>Post-Refi Cash Flow Check:</strong> See how the new debt service impacts cash flow, and avoid refinances that dilute returns.</li>
          <li><strong>Strategic Scaling:</strong> Use <strong>IPRA</strong> to calculate cash-out proceeds, then plug them into <strong>IPS</strong> or <strong>TGWC</strong> to model long-term reinvestment performance. You can also take your refinance proceeds into live deals with IPPA to underwrite acquisitions and see how your cashed-out equity performs over time.</li>
          <li><strong>Refinance Reality Check:</strong> Test whether refinancing improves your position or simply increases leverage and risk before committing.</li>
          <li><strong>Documentation Ready:</strong> Save scenarios, generate PDFs, and print them to share with partners, advisors, or lenders.</li>
        </ul>
      `
  }, {
    id: 4,
    title: "IPS- Income Property Simulator",
    description: "Model 10-year income property scenarios based on user-controlled variables like investment amount, cap rate, loan interest rate, and rent increases.",
    main_description: `
        <h4 class="font-semibold mb-1">What it does</h4>
        <p><strong>IPS</strong> allows you to model hypothetical income property investments over a 10-year horizon. By
        adjusting four key variables: investment amount, cap rate, loan interest rate, and rent growth,
        <strong>IPS</strong> generates projections of cash flow, equity growth, and loan paydown. It automatically
        applies lender-aligned assumptions such as minimum DSCR, maximum LTV, and NOI at 55% of
        GOI to create realistic financing terms. <strong>IPS</strong> is not about analyzing specific acquisitions, but
        about exploring “what if” scenarios to understand how different investment conditions and
        strategies play out over time. You can also save scenarios, generate professional PDF reports,
        and print them to track your strategies or share them with clients.</p>
        <h4 class="font-semibold my-2">For Agents/Brokers</h4>
        <ul>
          <li><strong>Investor Education:</strong> Use <strong>IPS</strong> to help clients understand how different property types, rates,
          and growth assumptions impact performance over the long run.</li>
          <li><strong>Expectation Setting:</strong> Dial in realistic return scenarios to show clients what they can expect
          from property investing, helping align goals before chasing live deals.</li>
          <li><strong>Conversation Starter:</strong> Open doors with potential investors by illustrating what’s possible over
          10 years with various investment sizes and assumptions.</li>
          <li><strong>Professional Deliverables:</strong> Save modeled scenarios and provide clients with branded PDF
          reports for clarity and credibility.</li>
        </ul>
        <h4 class="font-semibold my-2">For Investors</h4>
        <ul>
          <li><strong>Scenario Testing:</strong> See how different combinations of cap rate, financing, and rent growth
          affect long-term results before you even look at deals.</li>
          <li><strong>Capital Planning:</strong> Model how much to invest and how loan terms or market conditions shape
          your long-term outcomes.</li>
          <li><strong>Strategy Comparison:</strong> Test whether to prioritize lower leverage, higher rent growth, or
          stronger cap rates to align with your investment goals.</li>
          <li><strong>Pathway to Action:</strong> Once comfortable with assumptions, transition into the <strong>IPPA</strong> to analyze
          real properties against the scenarios you’ve tested.</li>
          <li><strong>Documentation Ready:</strong> Save your scenarios, generate PDFs, and print them for
          accountability or to share with partners.</li>
        </ul>
      `
  }, {
    id: 5,
    title: "IPVE- Income Property Value Estimator",
    description: "Estimate property value under current and proforma numbers to reveal true market potential.",
    main_description: `
        <h4 class="font-semibold mb-1">What it does</h4>
        <p><strong>IPVE</strong> lets you estimate the market value of an income property based on both current
        performance and a realistic proforma. By entering income and expense data, you can see what
        the property is worth today, what it could be worth after improvements or lease-up, and whether
        value is being left on the table. For current owners, <strong>IPVE</strong> also projects what a buyer would
        generate in cash flow and equity growth over 10 years at the current market value. This gives
        sellers a unique perspective by showing how attractive their property looks to the market, and
        whether the asking price is justified. You can also save scenarios, generate professional PDF
        reports, and print them for use in presentations or negotiations.</p>
        <h4 class="font-semibold my-2">For Agents/Brokers</h4>
        <ul>
          <li><strong>Listing Prep:</strong> Use <strong>IPVE</strong> to show potential sellers what their property is worth today
          versus what it could be worth with modest improvements. This can help secure listings
          and guide realistic pricing.</li>
          <li><strong>Seller Education:</strong> Demonstrate to clients whether they’d net more from selling now or
          after implementing income or efficiency improvements.</li>
          <li><strong>Negotiation Support:</strong> Arm yourself with numbers that reflect both current and future
          potential value when negotiating offers.</li>
          <li><strong>Buyer Engagement:</strong> Show buyers how upside in the deal translates into valuation growth.</li>
          <li><strong>Professional Deliverables:</strong> Save valuation scenarios, generate branded PDF reports,
          and print them to support your presentations.</li>
        </ul>
        <h4 class="font-semibold my-2">For Investors</h4>
        <ul>
          <li><strong>For Buyers:</strong> Use <strong>IPVE</strong> to compare the asking price against true market value, based on
          the current financials. You can also see if the purchase is a value-add deal by looking at
          the value under a realistic proforma.</li>
          <li><strong>For Current Owners:</strong> Use <strong>IPVE</strong> to compare today’s value with proforma value for clear
          insight into a potential sale. Then with <strong>IPRA</strong>, evaluate refinancing to see which path
          unlocks the most equity. If you choose to sell, the buyer’s 10-year projection reveals how
          the property would be judged at today’s market value, giving you a true buyer’s
          perspective.</li>
          <li><strong>Repositioning Insight:</strong> Test how changes in rent, occupancy, or expenses translate into
          value creation.</li>
          <li><strong>Documentation Ready:</strong> Save scenarios, generate PDFs, and print them for
          accountability or to share with partners and advisors.</li>
        </ul>
      `
  }, {
    id: 6,
    title: "RPMC- Refinance and Purchase Mortgage Calculator",
    description: "Run mortgage calculations for purchases or refinances, with live interest rates, interest-only options, amortization schedules, and PDF-ready reports.",
    main_description: `
        <h4 class="font-semibold mb-1">What it does</h4>
        <p><strong>RPMC</strong> is a versatile mortgage calculator built specifically for income property financing. Unlike
        most calculators, <strong>RPMC</strong> lets you seamlessly switch between purchase and refinance scenarios
        within the same tool. In purchase mode, you can input the buyer equity (down payment) amount
        along with the price to calculate loan terms. Refinance mode focuses solely on loan amount and
        omits buyer equity and price. It also includes a dedicated interest-only input, critical for
        commercial loans that feature interest-only periods. To keep results realistic, <strong>RPMC</strong> uses
        access to live market interest rates, ensuring your analysis is based on achievable financing
        terms. Beyond simple payment estimates, <strong>RPMC</strong> provides a full amortization schedule,
        breaking down principal and interest payments, loan balance reduction, and cumulative interest
        over time. You can also save scenarios, generate professional PDF reports, and print them for
        clients or personal records.</p>
        <h4 class="font-semibold my-2">For Agents/Brokers</h4>
        <ul>
          <li><strong>Client Education:</strong> Show clients exactly how different loan structures impact monthly payments and long-term costs.</li>
          <li><strong>Scenario Comparison:</strong> Quickly switch between purchase and refinance views to guide
          conversations around financing.</li>
          <li><strong>Professional Edge:</strong> Use the amortization schedule and PDF reports to illustrate not just
          the payment, but the bigger financial picture.</li>
        </ul>
        <h4 class="font-semibold my-2">For Investors</h4>
        <ul>
          <li><strong>Financing Clarity:</strong> Run detailed mortgage calculations to understand true costs under different structures.</li>
          <li><strong>Interest-Only Analysis:</strong> Model scenarios with interest-only periods to reflect common commercial loan terms.</li>
          <li><strong>Live-Rate Accuracy:</strong> Base decisions on up-to-date market interest rates rather than generic estimates.</li>
          <li><strong>Long-Term Insight:</strong> Review amortization schedules to see how principal paydown affects equity over time.</li>
          <li><strong>Documentation Ready:</strong> Save scenarios, generate PDFs, and print reports to track financing decisions and share with partners or lenders.</li>
        </ul>
      `
  }, {
    id: 7,
    title: "TGWC- The Game of Wealth Creation",
    description: "Simulate long-term wealth building by reinvesting cash flow and refinance proceeds into new acquisitions.",
    main_description: `
      <h4 class="font-semibold mb-1">What it does</h4>
      <p><strong>TGWC</strong> is both a strategic planning tool and a big-picture educational simulator. It demonstrates
      how wealth grows when you acquire properties over time, reinvesting cash flow and refinance
      proceeds into new deals. By modeling conservative, moderate, or aggressive acquisition
      strategies, <strong>TGWC</strong> shows the compounding effect of disciplined reinvestment. It serves as a
      clear blueprint for creating wealth through real estate, turning the abstract concept of wealth
      building into a numbers-driven, actionable roadmap. You can also save scenarios, generate
      professional PDF reports, and print them to share with clients or keep for your own long-term
      tracking.</p>
      <h4 class="font-semibold my-2">For Agents/Brokers</h4>
      <ul>
        <li><strong>Vision Casting:</strong> Inspire clients by showing how consistent reinvestment creates meaningful long-term wealth.</li>
        <li><strong>Relationship Builder:</strong> Keep clients engaged between transactions by focusing on their bigger financial journey.</li>
        <li><strong>Portfolio Roadmap:</strong> Help clients set and visualize scaling goals, using <strong>TGWC</strong> as a framework for multi-deal planning.</li>
        <li><strong>Professional Deliverables:</strong> Save scenarios and provide clients with branded PDF reports they can reference long after the meeting.</li>
      </ul>
      <h4 class="font-semibold my-2">For Investors</h4>
      <ul>
        <li><strong>Scaling Strategy:</strong> See how reinvesting cash flow and refinance proceeds accelerates wealth creation over time.</li>
        <li><strong>Goal Tracking:</strong> Project how many properties, how much equity, and how much income your chosen path could generate.</li>
        <li><strong>Decision Support:</strong> Compare conservative, moderate, and aggressive strategies to align with your comfort level and goals.</li>
        <li><strong>Motivation &amp; Clarity:</strong> Transform abstract wealth-building targets into a tangible, long-term plan.</li>
        <li><strong>Documentation Ready:</strong> Save your modeled strategies, generate PDFs, and print them for accountability or to share with partners.</li>
      </ul>
    `
  }];
  return <Layout>
      <div className="min-h-screen p-4 py-0 px-0">
        {/* Header */}
        <div className="text-center py-6">
          <h1 className="text-4xl font-bold text-secondary mb-2 max-xl:text-3xl max-md:text-2xl">Innovative Income <br className="md:hidden" /> Property Tools</h1>
          <p className="text-xl max-md:text-sm text-secondary">Analyze, Project, and Strategize</p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-2 gap-4 p-0 max-md:grid-cols-1">
          {calculatorTools.map(tool => <Card key={tool.id} className="border rounded-lg overflow-hidden bg-secondary w-full">
              <CardContent className="grid content-between h-full p-6 max-lg:p-4">
                <div>
                <h3 className="text-lg font-semibold text-white mb-4 max-lg:mb-2 max-lg:leading-[1.4]">
                  {tool.title}
                </h3>
                <p className="text-sm text-gray-200 leading-relaxed text-left pb-4 mb-1">
                  {tool.description}
                </p>
                </div>
                
                <div className="w-full">
                  <Separator className="bg-gray-400 mb-6" />
                  
                  <div className="flex items-center justify-between">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" className="text-gold hover:text-white hover:bg-transparent text-sm p-0 h-auto">
                          View full description
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl pb-0 max-lg:max-w-[calc(100%-30px)]">
                        <DialogHeader>
                          <DialogTitle className="text-xl font-semibold text-black mb-4">
                            {tool.title}
                          </DialogTitle>
                        </DialogHeader>
                         <div className="max-h-[80dvh] pr-2 mb-2 overflow-y-auto">
                          <p className="text-[#171717] leading-relaxed">
                            <div dangerouslySetInnerHTML={{
                          __html: tool.main_description
                        }} className="grid gap-1 text-sm leading-[1.5] [&_h4]:text-lg [&>p]:mb-1 [&_ul>li]:mb-1.5 [&_ul]:pl-[18px] [&_ul]:list-disc [&_strong]:font-semibold"></div>
                          </p>
                          <div className="flex justify-center pt-4">
                            {tool.title === "IPS- Income Property Simulator" ? <Link to="/calculator">
                                <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-10 px-8 max-lg:px-4">
                                  <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                                  Use Tool
                                </Button>
                              </Link> : tool.title === "IPPA- Income Property Purchase Analyzer" ? <Link to="/ippa-analyzer">
                                <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-10 px-8 max-lg:px-4">
                                  <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                                  Use Tool
                                </Button>
                              </Link> : tool.id === 3 ? <Link to="/ipra-analyzer">
                                <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-10 px-8 max-lg:px-4">
                                  <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                                  Use Tool
                                </Button>
                              </Link> : tool.id === 1 ? <Link to="/ipa-analyzer">
                                <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-10 px-8 max-lg:px-4">
                                  <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                                  Use Tool
                                </Button>
                              </Link> : tool.id === 5 ? <Link to="/ipve">
                                <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-10 px-8 max-lg:px-4">
                                  <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                                  Use Tool
                                </Button>
                              </Link> : tool.id === 7 ? <Link to="/tgwc">
                                <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-10 px-8 max-lg:px-4">
                                  <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                                  Use Tool
                                </Button>
                              </Link>: <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-10 px-8 max-lg:px-4">
                                <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                                Use Tool
                              </Button>}
                          </div>
                        </div>
                        </DialogContent>
                      </Dialog>

                    {tool.title === "IPS- Income Property Simulator" ? <Link to="/calculator">
                        <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-9 text-sm px-6 max-lg:px-4">
                          <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                          Use Tool
                        </Button>
                      </Link> : tool.title === "IPPA- Income Property Purchase Analyzer" ? <Link to="/ippa-analyzer">
                        <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-9 text-sm px-6 max-lg:px-4">
                          <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                          Use Tool
                        </Button>
                      </Link> : tool.id === 3 ? <Link to="/ipra-analyzer">
                                <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-10 px-8 max-lg:px-4">
                                  <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                                  Use Tool
                                </Button>
                              </Link> : tool.id === 1 ? <Link to="/ipa-analyzer">
                                <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-10 px-8 max-lg:px-4">
                                  <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                                  Use Tool
                                </Button>
                              </Link> : tool.id === 5 ? <Link to="/ipve">
                                <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-10 px-8 max-lg:px-4">
                                  <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                                  Use Tool
                                </Button>
                              </Link> : tool.id === 7 ? <Link to="/tgwc">
                                <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-10 px-8 max-lg:px-4">
                                  <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                                  Use Tool
                                </Button>
                              </Link> :
                               <Button variant="outline" className="bg-gold text-white hover:bg-gold-dark border-0 h-10 text-sm px-6 max-lg:px-4">
                          <Calculator className="w-5 h-5 mr-2 max-lg:mr-0" />
                        Use Tool
                      </Button>}
                  </div>
                </div>
              </CardContent>
            </Card>)}
       </div>
      </div>
    </Layout>;
};
export default Tools;