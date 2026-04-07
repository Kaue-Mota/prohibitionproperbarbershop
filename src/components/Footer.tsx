import { Instagram, Facebook } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-primary py-12 border-t border-accent/20">
    <div className="container">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left flex flex-col items-center md:items-start gap-2">
          <img src={logo} alt="Prohibition Proper Barbershop" className="h-12 w-auto" />
          <p className="text-primary-foreground/60 text-sm">Speakeasy Hair &amp; Beard Experience — Nashville, TN</p>
        </div>

        <div className="flex items-center gap-5">
          <a href="https://www.instagram.com/prohibitionproper/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 hover:text-accent transition-colors" aria-label="Instagram">
            <Instagram size={22} />
          </a>
          <a href="https://www.facebook.com/pg/prohibitionproper/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 hover:text-accent transition-colors" aria-label="Facebook">
            <Facebook size={22} />
          </a>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-primary-foreground/10 text-center">
        <p className="text-primary-foreground/40 text-xs">&copy; {new Date().getFullYear()} Prohibition Proper Barbershop. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
