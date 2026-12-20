import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import heroImg from "@/assets/hero-roofing.svg";

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center pt-20">
    <div className="container grid lg:grid-cols-2 gap-12 items-center py-16">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col gap-6"
      >
        <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-body font-semibold text-sm w-fit">
          ⭐ Trusted by 500+ Homeowners
        </span>
        <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground">
          Strong, Reliable{" "}
          <span className="text-gradient-hero">Roofing</span> You Can Trust
        </h1>
        <p className="text-muted-foreground font-body text-lg max-w-lg">
          Professional roofing & siding services built to protect your home for decades.
          Licensed, insured, and committed to excellence.
        </p>
        <div className="flex flex-wrap gap-4 mt-2">
          <a
            href="#contact"
            className="flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-heading font-bold text-sm hover:brightness-110 transition-all min-h-[44px]"
          >
            Get Free Estimate
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="tel:+12025550142"
            className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-heading font-bold text-sm hover:brightness-110 transition-all min-h-[44px]"
          >
            <Phone className="w-4 h-4" />
            202-555-0142
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)]"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent z-10" />
        <img
          src={heroImg}
          alt="Professional roofing contractor working on a residential roof"
          width={1024}
          height={768}
          className="w-full h-[400px] lg:h-[500px] object-cover"
        />
        <div className="absolute bottom-6 left-6 z-20 bg-card/90 backdrop-blur-sm rounded-xl p-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
            <span className="text-accent-foreground font-heading font-bold text-lg">A+</span>
          </div>
          <div>
            <p className="font-heading font-bold text-foreground text-sm">BBB Accredited</p>
            <p className="text-muted-foreground text-xs font-body">Top Rated Contractor</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;
