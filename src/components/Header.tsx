import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, MapPin, Utensils, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const getDirectionsUrl = () => {
    const path = location.pathname;
    if (path.includes("farmington-hills")) {
      return "https://maps.app.goo.gl/WiyhHDVQFXJL4o9C7";
    }
    if (path.includes("warren")) {
      return "https://maps.app.goo.gl/HYRe16soV35ydkm39";
    }
    return null;
  };

  const directionsUrl = getDirectionsUrl();

  const locations = [
    { name: "Farmington Hills, MI", path: "/locations/farmington-hills" },
    { name: "Warren, MI", path: "/locations/warren" },
  ];

  const menus = [
    { name: "Chester's Chicken Farmington Hills, MI", path: "/chesters-chicken-menu-farmington-hills" },
    { name: "Simon's Bistro Pizza and Lahmajoun Farmington Hills, MI", path: "/simons-bistro-menu-farmington-hills" },
    { name: "Simon Brothers Bagels Farmington Hills", path: "/simon-brothers-bagels-menu-farmington-hills" },
  ];

  const cateringMenus = [
    { name: "Chester's Chicken Catering", path: "/chesters-chicken-menu-farmington-hills#catering" },
    { name: "Simon's Bistro Pizza and Lahmajoun Catering", path: "/simons-bistro-menu-farmington-hills#catering" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="/images/logos/simon-xpress-logo.png" 
              alt="Simon Xpress" 
              className="h-14 w-auto" 
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {/* Locations Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                  <MapPin className="h-4 w-4" />
                  Locations
                  <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 bg-background border border-border shadow-lg">
                {locations.map((loc) => (
                  <DropdownMenuItem key={loc.path} asChild>
                    <Link
                      to={loc.path}
                      className="group flex w-full cursor-pointer items-center gap-3 px-4 py-3"
                    >
                      <MapPin className="h-4 w-4 text-foreground group-hover:text-white transition-colors" />
                      {loc.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Digital Menu Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-foreground ${
                  isActive("/chesters-chicken-menu-farmington-hills") || isActive("/simons-bistro-menu-farmington-hills") || isActive("/simon-brothers-bagels-menu-farmington-hills")
                    ? "text-foreground"  
                    : "text-muted-foreground"
                }`}>
                  <Utensils className="h-4 w-4" />
                  Menu
                  <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-80 bg-background border border-border shadow-lg">
                {menus.map((menu) => (
                  <DropdownMenuItem key={menu.path} asChild>
                    <Link
                      to={menu.path}
                      className="group flex w-full cursor-pointer items-center gap-3 px-4 py-3"
                    >
                      <Utensils className="h-4 w-4 text-foreground group-hover:text-white transition-colors" />
                      {menu.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Catering Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                  <Users className="h-4 w-4" />
                  Catering
                  <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-80 bg-background border border-border shadow-lg">
                {cateringMenus.map((menu) => (
                  <DropdownMenuItem key={menu.path} asChild>
                    <Link
                      to={menu.path}
                      className="group flex w-full cursor-pointer items-center gap-3 px-4 py-3"
                    >
                      <Users className="h-4 w-4 text-foreground group-hover:text-white transition-colors" />
                      {menu.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors hover:text-foreground ${
                isActive("/contact") ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              Contact
            </Link>

            <div className="flex gap-4">
              <Button asChild size="sm" className="bg-primary text-white hover:bg-primary/90">
                <Link to="/order-online">Order Online</Link>
              </Button>
              {directionsUrl && (
                <Button size="sm" variant="outline" className="bg-white/10 hover:bg-white/20 border-primary text-primary hover:text-primary">
                  <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                    Get Directions
                  </a>
                </Button>
              )}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="border-t border-border py-4 md:hidden">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase text-muted-foreground">
                  Locations
                </span>
                {locations.map((loc) => (
                  <Link
                    key={loc.path}
                    to={loc.path}
                    className="flex items-center gap-2 py-2 text-sm font-medium text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <MapPin className="h-4 w-4 text-primary" />
                    {loc.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase text-muted-foreground">
                  Menu
                </span>
                {menus.map((menu) => (
                  <Link
                    key={menu.path}
                    to={menu.path}
                    className="flex items-center gap-2 py-2 text-sm font-medium text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Utensils className="h-4 w-4 text-primary" />
                    {menu.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase text-muted-foreground">
                  Catering
                </span>
                {cateringMenus.map((menu) => (
                  <Link
                    key={menu.path}
                    to={menu.path}
                    className="flex items-center gap-2 py-2 text-sm font-medium text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Users className="h-4 w-4 text-primary" />
                    {menu.name}
                  </Link>
                ))}
              </div>
              <Link
                to="/order-online"
                className="py-2 text-sm font-medium text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Order Online
              </Link>
              <Link
                to="/contact"
                className="py-2 text-sm font-medium text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
