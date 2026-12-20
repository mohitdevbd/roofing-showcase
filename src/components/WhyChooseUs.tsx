import { motion } from "framer-motion";
import { DollarSign, Clock, ShieldCheck, Headphones, Award, ThumbsUp } from "lucide-react";
import teamImg from "@/assets/team.svg";

const points = [
  { icon: DollarSign, text: "Affordable & Transparent Pricing" },
  { icon: Clock, text: "Fast Response Times" },
  { icon: ShieldCheck, text: "Full Warranty Coverage" },
  { icon: Headphones, text: "Dedicated Support Team" },
  { icon: Award, text: "Certified & Licensed Experts" },
  { icon: ThumbsUp, text: "100% Satisfaction Guarantee" },
];

const WhyChooseUs = () => (
  <section id="about" className="py-20 bg-card">
    <div className="container grid lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-accent font-heading font-bold text-sm uppercase tracking-widest">Why Us</span>
        <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mt-2 mb-8">
          Why Choose RoofPro?
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {points.map((p, i) => (
            <motion.div
              key={p.text}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-background transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <p.icon className="w-5 h-5 text-accent" />
              </div>
              <span className="font-body font-medium text-foreground text-sm mt-2">{p.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)]"
      >
        <img src={teamImg} alt="RoofPro professional contractor team" loading="lazy" width={640} height={512} className="w-full h-[400px] object-cover" />
      </motion.div>
    </div>
  </section>
);

export default WhyChooseUs;
