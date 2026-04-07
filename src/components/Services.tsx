import { Scissors, Star } from "lucide-react";

const BOOKING_URL = "https://getsquire.com/booking/book/prohibition-proper-nashville";

const services = [
  { name: "Top Shelf Haircut", price: "$53", desc: "Expert haircut with neck massage, straight razor cleanup, hot towel compression, scalp massage, blow dry & style.", top: true },
  { name: "Proper Haircut", price: "$43", desc: "Haircut of your choosing with hot steam lather neck shave, relaxing shampoo, and styled finish." },
  { name: "Bald Razor Fade", price: "$53", desc: "Traditional razor finished bald fade with relaxing hot towel shampoo and styled finish.", top: true },
  { name: "Top Shelf Head Shave", price: "$54", desc: "Clipper shave, essential oil head massage, steamed hot towel, straight razor shave & natural shave lotion.", top: true },
  { name: "Buzz Cut", price: "$25", desc: "One length clipper cut all over with #4 guard or less and a wash." },
  { name: "Top Shelf Beard Trim", price: "$39", desc: "Expert beard trim, hot towel experience, straight razor shave with premium in-house beard products.", top: true },
  { name: "Proper Beard Trim", price: "$31", desc: "Beard trim with scissors, trimmers, and close box shaver for crisp line details." },
  { name: "Top Shelf Face Shave", price: "$54", desc: "Twice over straight razor shave with traditional hot lather and hot towel experience.", top: true },
  { name: "Mustache Grooming", price: "$15", desc: "A trim and style just for your stache! Handlebars unite!" },
  { name: "Goatee Grooming", price: "$18", desc: "Trim and style tailored for our distinguished goatee wearers." },
  { name: "Eyebrow Wax/Grooming", price: "$15", desc: "Let's get those caterpillars under control!" },
  { name: "Ear or Nose Wax", price: "$10 ea", desc: "Just do it!" },
  { name: "Proper Edge Up", price: "$20", desc: "Maintenance service in between cuts for your hairline or beardline." },
  { name: "Proper Facial Experience", price: "$30", desc: "Facial cleansing, massage, exfoliating clay mask, hot towel, toner & moisturizer." },
  { name: "Man Maintenance Bundle", price: "$50", desc: "Ear wax, nose wax, eyebrow wax & grooming, and a Proper Facial Experience.", top: true },
];

const Services = () => (
  <section id="services" className="py-20 md:py-28 bg-muted">
    <div className="container">
      <div className="text-center mb-14">
        <p className="text-accent font-body text-sm tracking-[0.3em] uppercase mb-2">What We Offer</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">Our Services</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s) => (
          <a
            key={s.name}
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-card border border-border hover:border-accent/40 p-6 transition-all hover:shadow-lg relative"
          >
            {s.top && (
              <span className="absolute top-3 right-3">
                <Star size={14} className="text-accent fill-accent" />
              </span>
            )}
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <Scissors size={16} className="text-secondary shrink-0" />
                <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-secondary transition-colors">{s.name}</h3>
              </div>
              <span className="font-display text-xl font-bold text-accent whitespace-nowrap">{s.price}</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
