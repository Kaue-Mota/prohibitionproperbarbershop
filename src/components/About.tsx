import gallery3 from "@/assets/gallery-3.jpg";

const About = () => (
  <section id="about" className="py-20 md:py-28 bg-primary">
    <div className="container">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-accent font-body text-sm tracking-[0.3em] uppercase mb-2">Our Story</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
            A Speakeasy Hair &amp; Beard Experience
          </h2>
          <p className="text-primary-foreground/80 font-body leading-relaxed mb-6">
            Come and enjoy a glass of your favorite Whiskey or Bourbon while our highly trained Barbers give you an expert Haircut and Beard experience in our relaxed Speakeasy style shop.
          </p>
          <p className="text-primary-foreground/80 font-body leading-relaxed mb-8">
            We love visitors and welcome walk-ins, but cannot guarantee availability without an appointment — so please call or check online booking for availability.
          </p>
          <a
            href="https://getsquire.com/booking/book/prohibition-proper-nashville"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground px-8 py-3 text-sm font-bold tracking-[0.2em] uppercase transition-colors"
          >
            Reserve Your Chair
          </a>
        </div>
        <div className="relative">
          <img src={gallery3} alt="Barbershop interior with leather chair and whiskey" loading="lazy" width={640} height={640} className="w-full aspect-square object-cover" />
          <div className="absolute inset-0 border-2 border-accent/30 translate-x-4 translate-y-4 -z-10" />
        </div>
      </div>
    </div>
  </section>
);

export default About;
