import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Wrench, RefreshCw, PanelTop, CloudLightning, AlertTriangle, X, Check, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Roof Installation",
    desc: "Complete new roof installations using premium materials.",
    features: ["Asphalt shingles", "Metal roofing", "Flat roof systems", "Warranty included"],
  },
  {
    icon: Wrench,
    title: "Roof Repair",
    desc: "Quick fixes for leaks, missing shingles, and damage.",
    features: ["Leak detection", "Shingle replacement", "Flashing repair", "Gutter fixes"],
  },
  {
    icon: RefreshCw,
    title: "Roof Replacement",
    desc: "Full tear-off and replacement with modern materials.",
    features: ["Full tear-off", "Decking inspection", "New underlayment", "25-year warranty"],
  },
  {
    icon: PanelTop,
    title: "Siding Services",
    desc: "Vinyl, fiber cement, and wood siding installation.",
    features: ["Vinyl siding", "Fiber cement", "Wood siding", "Insulated panels"],
  },
  {
    icon: CloudLightning,
    title: "Storm Damage",
    desc: "Insurance claim assistance and rapid storm restoration.",
    features: ["Free inspection", "Insurance filing", "Tarp service", "Full restoration"],
  },
  {
    icon: AlertTriangle,
    title: "Emergency Service",
    desc: "24/7 emergency response for urgent roof issues.",
    features: ["24/7 response", "Temporary repairs", "Board-up service", "Water extraction"],
  },
];

const Services = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="services" className="py-20 bg-card">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-accent font-heading font-bold text-sm uppercase tracking-widest">What We Do</span>
          <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mt-2">Our Services</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-background rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-[var(--shadow-card)] transition-all cursor-pointer"
              onClick={() => setSelected(i)}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                <s.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-lg text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground font-body text-sm mb-4">{s.desc}</p>
              <button className="flex items-center gap-1 text-accent font-body font-semibold text-sm min-h-[44px]">
                Learn More <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-2xl max-w-lg w-full p-8 relative shadow-[var(--shadow-elevated)]"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-2 hover:bg-muted rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                {(() => {
                  const Icon = services[selected].icon;
                  return <Icon className="w-8 h-8 text-primary" />;
                })()}
              </div>
              <h3 className="font-heading font-bold text-2xl text-foreground mb-2">
                {services[selected].title}
              </h3>
              <p className="text-muted-foreground font-body mb-6">{services[selected].desc}</p>
              <ul className="space-y-3 mb-6">
                {services[selected].features.map((f) => (
                  <li key={f} className="flex items-center gap-3 font-body text-foreground">
                    <Check className="w-5 h-5 text-accent flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-heading font-bold text-sm min-h-[44px]"
              >
                Request a Quote <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Services;
