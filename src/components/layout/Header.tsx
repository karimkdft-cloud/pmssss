import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Phone, Menu, X, MapPin } from "lucide-react";
import logo from "@/assets/pms-logo.png.asset.json";
import { company } from "@/lib/company";

const links = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQs" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `relative font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-brand-green after:transition-all ${
      isActive ? "text-brand-blue after:w-full" : "text-foreground hover:text-brand-blue after:w-0 hover:after:w-full"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur shadow-sm">
      <div className="bg-brand-blue text-primary-foreground text-xs py-1.5 hidden md:block">
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" />{company.address.join(" ")}</span>
          <span className="font-semibold tracking-wide">{company.tagline}</span>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between h-20">
        <Link to="/" className="animate-logo flex items-center gap-3">
          <img src={logo.url} alt="PMS logo" className="h-12 w-auto" />
          <span className="leading-tight">
            <span className="block font-extrabold text-brand-blue text-sm md:text-base">PROPERTY MANAGEMENT</span>
            <span className="block font-bold text-brand-red text-xs tracking-[0.3em]">SERVICE</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={navClass}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={company.phoneHref} className="hidden md:flex items-center gap-2 bg-brand-green text-primary-foreground px-5 py-2.5 rounded-full hover:-translate-y-0.5 hover:shadow-lg transition-all text-sm font-semibold">
            <Phone className="w-4 h-4" />{company.phoneDisplay}
          </a>
          <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X className="w-6 h-6 text-brand-blue" /> : <Menu className="w-6 h-6 text-brand-blue" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-border bg-background animate-fade-in-up">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end onClick={() => setOpen(false)} className="py-3 px-4 rounded-lg hover:bg-brand-green-soft font-medium">
                {l.label}
              </NavLink>
            ))}
            <a href={company.phoneHref} className="mt-2 flex items-center justify-center gap-2 bg-brand-green text-primary-foreground py-3 rounded-full font-semibold">
              <Phone className="w-4 h-4" />{company.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
