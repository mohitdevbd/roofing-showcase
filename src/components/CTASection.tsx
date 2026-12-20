import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";

const CTASection = () => (
  <section className="py-20 bg-primary relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
    </div>
    <div className="container relative text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-heading font-black text-3xl md:text-5xl text-primary-foreground mb-4">
          Don't Wait Until It's Too Late
        </h2>
        <p className="text-primary-foreground/80 font-body text-lg mb-8 max-w-2xl mx-auto">
          Protect your home today. Get a free, no-obligation roof inspection and estimate from our certified experts.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-heading font-bold text-sm hover:brightness-110 transition-all min-h-[44px]"
          >
            Get Free Estimate <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="tel:+12025550142"
            className="flex items-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-lg font-heading font-bold text-sm hover:brightness-95 transition-all min-h-[44px]"
          >
            <Phone className="w-4 h-4" />
            202-555-0142
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
