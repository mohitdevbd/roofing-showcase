import { motion } from "framer-motion";
import { Shield, Clock, Star, Zap, Award } from "lucide-react";

const badges = [
  { icon: Shield, label: "Licensed & Insured" },
  { icon: Clock, label: "10+ Years Experience" },
  { icon: Star, label: "5-Star Rated" },
  { icon: Zap, label: "Emergency Services" },
  { icon: Award, label: "Certified Installers" },
];

const TrustBar = () => (
  <section className="bg-primary py-6">
    <div className="container">
      <div className="flex flex-wrap justify-center gap-8 md:gap-12">
        {badges.map((b, i) => (
          <motion.div
            key={b.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-2 text-primary-foreground"
          >
            <b.icon className="w-5 h-5 text-accent" />
            <span className="font-body font-semibold text-sm whitespace-nowrap">{b.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustBar;
