import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Mike Johnson", text: "RoofPro replaced our entire roof in just 2 days. Incredible quality and the crew was professional from start to finish.", rating: 5 },
  { name: "Sarah Williams", text: "After the storm damaged our siding, they responded within hours. The insurance process was seamless thanks to their help.", rating: 5 },
  { name: "David Thompson", text: "Best roofing company in the area. Fair pricing, honest assessment, and outstanding workmanship. Highly recommend!", rating: 5 },
];

const Testimonials = () => (
  <section className="py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <span className="text-accent font-heading font-bold text-sm uppercase tracking-widest">Testimonials</span>
        <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mt-2">
          What Our Clients Say
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="bg-card rounded-xl p-6 border border-border shadow-sm"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: r.rating }).map((_, j) => (
                <Star key={j} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-foreground font-body mb-4 leading-relaxed">"{r.text}"</p>
            <p className="font-heading font-bold text-foreground text-sm">{r.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
