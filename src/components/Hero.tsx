import heroImg from "@/assets/hero-barbershop.jpg";
import logo from "@/assets/logo.png";

const BOOKING_URL = "https://getsquire.com/booking/book/prohibition-proper-nashville";

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <img src={heroImg} alt="Prohibition Proper Barbershop interior" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-primary/75" />
    <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
      <img src={logo} alt="Prohibition Proper Barbershop" className="h-24 md:h-36 w-auto mx-auto mb-8" />
      <p className="text-accent font-body text-sm md:text-base tracking-[0.3em] uppercase mb-4">Speakeasy Hair & Beard Experience</p>
      <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6">
        Where Style Meets Craft in <span className="text-secondary">Nashville, TN</span>
      </h1>
      <p className="text-primary-foreground/80 font-body text-base md:text-lg mb-10 max-w-xl mx-auto">
        Enjoy a glass of your favorite whiskey while our expert barbers craft your perfect look.
      </p>
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-block bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 text-sm font-bold tracking-[0.2em] uppercase transition-colors">
        Book Your Appointment
      </a>
    </div>
  </section>
);

export default Hero;
