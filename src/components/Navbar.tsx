import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const BOOKING_URL = "https://getsquire.com/booking/book/prohibition-proper-nashville";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-accent/20">
      <div className="container flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center">
          <img src={logo} alt="Prohibition Proper Barbershop" className="h-10 md:h-12 w-auto" />
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-primary-foreground/80 hover:text-accent text-sm font-medium tracking-wider uppercase transition-colors">
              {l.label}
            </a>
          ))}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-5 py-2 text-sm font-semibold tracking-wider uppercase transition-colors">
            Book Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-primary-foreground" aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-primary border-t border-accent/20 pb-4">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block px-6 py-3 text-primary-foreground/80 hover:text-accent text-sm font-medium tracking-wider uppercase">
              {l.label}
            </a>
          ))}
          <div className="px-6 pt-2">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="block text-center bg-secondary hover:bg-secondary/90 text-secondary-foreground px-5 py-3 text-sm font-semibold tracking-wider uppercase">
              Book Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
