import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Building2, Bell, User, LogOut, ChevronDown, Phone, CreditCard, Menu } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ReactNode } from "react";
import signupBg from "@/assets/signup-bg.jpg";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const userName = "John Investor";

  const isSubscriberRoute = location.pathname.includes("-subscriber");
  const isToolsPage =
    location.pathname === "/tools" ||
    location.pathname === "/tools-subscriber";

  const handleLogout = () => {
    if (isSubscriberRoute) {
      navigate("/login-subscriber");
    } else {
      navigate("/login");
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div
      className={`min-h-screen ${isToolsPage ? "" : "bg-gold/5"} parent-dv`}
      style={
        isToolsPage
          ? {
              backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)), url(${signupBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }
          : {}
      }
    >
      {/* -------------------------------- HEADER -------------------------------- */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
            {/* LOGO */}
            <Link
              to={isSubscriberRoute ? "/properties-subscriber" : "/properties"}
              className="flex items-center space-x-3"
            >
              <img
                src="/lovable-uploads/92d09af7-1afa-463d-ac93-51324f863c18.png"
                alt="Cashflow Properties"
                className="h-12 w-auto"
              />
            </Link>

            {/* ---------------- DESKTOP NAV ---------------- */}
            <nav className="hidden lg:flex space-x-6">
              <Link
                to={isSubscriberRoute ? "/properties-subscriber" : "/properties"}
                className={`py-2 text-sm transition-colors ${
                  isActive(
                    isSubscriberRoute ? "/properties-subscriber" : "/properties"
                  )
                    ? "text-gold font-medium border-b-2 border-gold"
                    : "text-gray-medium hover:text-black"
                }`}
              >
                Properties
              </Link>

              <Link
                to={isSubscriberRoute ? "/tools-subscriber" : "/tools"}
                className={`py-2 text-sm transition-colors ${
                  isActive(
                    isSubscriberRoute ? "/tools-subscriber" : "/tools"
                  )
                    ? "text-gold font-medium border-b-2 border-gold"
                    : "text-gray-medium hover:text-black"
                }`}
              >
                Tools
              </Link>

              <Link
                to={isSubscriberRoute ? "/videos-subscriber" : "/videos"}
                className={`py-2 text-sm transition-colors ${
                  isActive(
                    isSubscriberRoute ? "/videos-subscriber" : "/videos"
                  )
                    ? "text-gold font-medium border-b-2 border-gold"
                    : "text-gray-medium hover:text-black"
                }`}
              >
                Videos
              </Link>

              <Link
                to={isSubscriberRoute ? "/blogs-subscriber" : "/blogs"}
                className={`py-2 text-sm transition-colors ${
                  isActive(
                    isSubscriberRoute ? "/blogs-subscriber" : "/blogs"
                  )
                    ? "text-gold font-medium border-b-2 border-gold"
                    : "text-gray-medium hover:text-black"
                }`}
              >
                Blog
              </Link>
            </nav>
            </div>

            {/* ---------------- DESKTOP ACTIONS ---------------- */}
            <div className="hidden lg:flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-secondary">
                <Phone className="w-4 h-4" />
                <span className="text-sm font-medium">(888) 783-3004</span>
              </div>

              <Link
                to={
                  isSubscriberRoute
                    ? "/notifications-subscriber"
                    : "/notifications"
                }
              >
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
                </Button>
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center space-x-2 text-gray-medium hover:text-gold transition-colors">
                    <span>{userName}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="bg-white z-50">
                  <DropdownMenuItem asChild>
                    <Link
                      to={isSubscriberRoute ? "/profile-subscriber" : "/profile"}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <User className="w-4 h-4" />
                      <span>My Profile</span>
                    </Link>
                  </DropdownMenuItem>

                  {isSubscriberRoute && (
                    <DropdownMenuItem asChild>
                      <Link
                        to="/my-subscription-subscriber"
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>My Subscriptions</span>
                      </Link>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* ---------------- MOBILE / IPAD (Hamburger) ---------------- */}
            <div className="lg:hidden flex items-center space-x-4 ">
              <Link
                to={
                  isSubscriberRoute
                    ? "/notifications-subscriber"
                    : "/notifications"
                }
              >
                <Bell className="w-6 h-6 text-gray-700" />
              </Link>

              <Sheet>
                <SheetTrigger>
                  <Menu className="w-7 h-7 text-gray-700" />
                </SheetTrigger>

                <SheetContent side="right" className="p-6 space-y-6 [&_.sheet-close]:!z-50 [&_.sheet-close]:!top-[3px] [&_.sheet-close>svg]:!w-5 [&_.sheet-close>svg]:!h-5">
                  {/* USER */}
                  <div className="font-semibold text-lg">{userName}</div>

                  {/* NAV LINKS */}
                  <div className="flex flex-col space-y-4 text-base">
                    <Link
                      to={
                        isSubscriberRoute
                          ? "/properties-subscriber"
                          : "/properties"
                      }
                    >
                      Properties
                    </Link>
                    <Link
                      to={
                        isSubscriberRoute
                          ? "/tools-subscriber"
                          : "/tools"
                      }
                    >
                      Tools
                    </Link>
                    <Link
                      to={
                        isSubscriberRoute
                          ? "/videos-subscriber"
                          : "/videos"
                      }
                    >
                      Videos
                    </Link>
                    <Link
                      to={
                        isSubscriberRoute
                          ? "/blogs-subscriber"
                          : "/blogs"
                      }
                    >
                      Blog
                    </Link>
                  </div>

                  {/* PROFILE LINKS */}
                  <div className="pt-4 border-t space-y-4">
                    <Link
                      to={
                        isSubscriberRoute
                          ? "/profile-subscriber"
                          : "/profile"
                      }
                      className="flex items-center space-x-2"
                    >
                      <User className="w-4 h-4" />
                      <span>My Profile</span>
                    </Link>

                    {isSubscriberRoute && (
                      <Link
                        to="/my-subscription-subscriber"
                        className="flex items-center space-x-2"
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>My Subscriptions</span>
                      </Link>
                    )}

                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 text-red-600"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* -------------------------------- MAIN CONTENT -------------------------------- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-[10px]">
        {children}
      </main>
    </div>
  );
};

export default Layout;