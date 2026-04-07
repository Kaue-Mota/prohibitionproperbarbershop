import { MapPin, Phone, Clock } from "lucide-react";

const hours = [
  { day: "Monday", time: "10am – 6pm" },
  { day: "Tuesday", time: "10am – 6pm" },
  { day: "Wednesday", time: "10am – 6pm" },
  { day: "Thursday", time: "10am – 6pm" },
  { day: "Friday", time: "10am – 6pm" },
  { day: "Saturday", time: "10am – 3pm" },
  { day: "Sunday", time: "CLOSED" },
];

const Contact = () => (
  <section id="contact" className="py-20 md:py-28 bg-muted">
    <div className="container">
      <div className="text-center mb-14">
        <p className="text-accent font-body text-sm tracking-[0.3em] uppercase mb-2">Find Us</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">Contact &amp; Location</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Info */}
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <MapPin size={20} className="text-secondary mt-1 shrink-0" />
            <div>
              <h3 className="font-display font-semibold text-foreground mb-1">Address</h3>
              <p className="text-muted-foreground text-sm">606 Fesslers Ln, Suite 100<br />Nashville, TN 37210</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone size={20} className="text-secondary mt-1 shrink-0" />
            <div>
              <h3 className="font-display font-semibold text-foreground mb-1">Phone</h3>
              <a href="tel:+16157505619" className="text-muted-foreground text-sm hover:text-secondary transition-colors">(615) 750-5619</a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Clock size={20} className="text-secondary mt-1 shrink-0" />
            <div>
              <h3 className="font-display font-semibold text-foreground mb-1">Shop Hours</h3>
              <div className="space-y-1">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between text-sm text-muted-foreground max-w-[220px]">
                    <span>{h.day}</span>
                    <span className={h.time === "CLOSED" ? "text-secondary font-semibold" : ""}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <a
            href="https://getsquire.com/booking/book/prohibition-proper-nashville"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-3 text-sm font-bold tracking-[0.2em] uppercase transition-colors"
          >
            Book Your Appointment
          </a>
        </div>

        {/* Map */}
        <div className="w-full min-h-[350px] border border-border">
          <iframe
            title="Prohibition Proper Barbershop Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387.52769829713435!2d-86.74377226562517!3d36.143815078129016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x886467c7ad2b5fd7%3A0x1b575a18986759f1!2sProhibition%20Proper%20Barbershop%20-%20Speakeasy%20Hair%20and%20Beard%20Experience!5e0!3m2!1sen!2sus!4v1775587425934!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: 350 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
