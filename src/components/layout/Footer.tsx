import { Link } from "react-router-dom";
import { Phone, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/pms-logo.png.asset.json";
import { company } from "@/lib/company";

const Footer = () => (
  <footer className="bg-brand-blue text-primary-foreground">
    <div className="container mx-auto px-4 md:px-8 py-16 grid md:grid-cols-3 gap-12">
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="bg-background rounded-xl p-2"><img src={logo.url} alt="PMS logo" className="h-12 w-auto" /></span>
          <span className="font-extrabold leading-tight">Property Management<br />Service</span>
        </div>
        <p className="text-primary-foreground/75 text-sm leading-relaxed">{company.promise}.</p>
      </div>
      <div>
        <h3 className="font-semibold mb-4 text-xs uppercase tracking-widest text-brand-green-light">Contact</h3>
        <div className="space-y-3 text-sm">
          <p className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" />{company.address.join(" ")}</p>
          <a href={company.phoneHref} className="flex gap-2 hover:text-brand-green-light transition-colors"><Phone className="w-4 h-4" />{company.phoneDisplay}</a>
          <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="flex gap-2 hover:text-brand-green-light transition-colors"><MessageCircle className="w-4 h-4" />WhatsApp us</a>
        </div>
      </div>
      <div>
        <h3 className="font-semibold mb-4 text-xs uppercase tracking-widest text-brand-green-light">Menu</h3>
        <div className="grid grid-cols-2 gap-2 text-sm text-primary-foreground/80">
          <Link to="/" className="hover:text-primary-foreground">Home</Link>
          <Link to="/about-us" className="hover:text-primary-foreground">About Us</Link>
          <Link to="/services" className="hover:text-primary-foreground">Services</Link>
          <Link to="/contact" className="hover:text-primary-foreground">Contact</Link>
          <Link to="/faq" className="hover:text-primary-foreground">FAQs</Link>
        </div>
      </div>
    </div>
    <div className="border-t border-primary-foreground/15 py-5 text-center text-xs text-primary-foreground/60">
      © {new Date().getFullYear()} Property Management Service (PMS). All rights reserved.
    </div>
  </footer>
);

export default Footer;
