import { Star } from "lucide-react";

const reviews = [
  {
    name: "Lee Manning",
    text: "JD served us on 2/21/26, he is awesome! My son got a beard trim and I got a shape up. We were both pleasantly surprised and pleased considering it was our first time visiting. The shop is quaint, cozy, and has a ton of cool decor.",
  },
  {
    name: "J",
    text: "Prohibition Proper is a great local barbershop in a really convenient spot off Murfreesboro Road. Parking is easy and straightforward. The shop is comfortable and clean, not flashy, just a relaxed place to get a good haircut. Pam did an excellent job with my haircut and beard trim.",
  },
  {
    name: "Tim Hoff",
    text: "I fly all the way from Seattle, WA to get my hair cut here! I have been multiple times and it is excellent. I found it while on business in Nashville and it is by far the BEST! The atmosphere and the cut are a cut above the rest!",
  },
];

const Testimonials = () => (
  <section id="testimonials" className="py-20 md:py-28 bg-muted">
    <div className="container">
      <div className="text-center mb-14">
        <p className="text-accent font-body text-sm tracking-[0.3em] uppercase mb-2">Testimonials</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">What Our Clients Say</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <div key={r.name} className="bg-card border border-border p-8 flex flex-col">
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="text-accent fill-accent" />
              ))}
            </div>
            <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6 flex-1">"{r.text}"</p>
            <p className="font-display font-semibold text-foreground">— {r.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
