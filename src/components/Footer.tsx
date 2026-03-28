import { Link } from "react-router-dom";
import { MapPin, Phone, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="/images/logos/simon-xpress-logo.png" 
                alt="Simon Xpress" 
                className="h-10 w-auto" 
              />
            </Link>
            <p className="text-sm text-muted-foreground">
              Your neighborhood convenience store with premium food options. Quality fuel, fresh food, friendly service.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/locations/farmington-hills" className="text-sm text-muted-foreground hover:text-foreground">
                  Digital Menu
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Farmington Hills */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">
              <Link to="/locations/farmington-hills" className="hover:text-primary">Farmington Hills</Link>
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>27745 Orchard Lake Rd<br />Farmington Hills, MI 48334</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span>Open 24 Hours</span>
              </li>
            </ul>
          </div>

          {/* Warren */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">
              <Link to="/locations/warren" className="hover:text-primary">Warren</Link>
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>31025 Ryan Rd<br />Warren, MI 48092</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span>Open 24 Hours</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Simon Xpress. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
