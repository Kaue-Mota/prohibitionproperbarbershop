import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const images = [
  { src: g1, alt: "Precision fade haircut" },
  { src: g2, alt: "Expert beard trimming" },
  { src: g3, alt: "Barbershop interior" },
  { src: g4, alt: "Hot towel experience" },
  { src: g5, alt: "Premium grooming products" },
  { src: g6, alt: "Straight razor detail" },
];

const Gallery = () => (
  <section id="gallery" className="py-20 md:py-28 bg-primary">
    <div className="container">
      <div className="text-center mb-14">
        <p className="text-accent font-body text-sm tracking-[0.3em] uppercase mb-2">Our Work</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground">Gallery</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {images.map((img) => (
          <div key={img.alt} className="overflow-hidden group">
            <img src={img.src} alt={img.alt} loading="lazy" width={640} height={640} className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Gallery;
