import { motion } from "framer-motion";
import beforeImg from "@/assets/before-roof.svg";
import afterImg from "@/assets/after-roof.svg";

const BeforeAfter = () => (
  <section className="py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <span className="text-accent font-heading font-bold text-sm uppercase tracking-widest">Our Work</span>
        <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mt-2">
          Before & After
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative rounded-xl overflow-hidden"
        >
          <div className="absolute top-4 left-4 z-10 bg-accent text-accent-foreground px-4 py-1 rounded-full font-heading font-bold text-sm">
            Before
          </div>
          <img src={beforeImg} alt="Damaged roof before repair" loading="lazy" width={640} height={512} className="w-full h-72 object-cover" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative rounded-xl overflow-hidden"
        >
          <div className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground px-4 py-1 rounded-full font-heading font-bold text-sm">
            After
          </div>
          <img src={afterImg} alt="New roof after professional installation" loading="lazy" width={640} height={512} className="w-full h-72 object-cover" />
        </motion.div>
      </div>

      <div className="text-center mt-10">
        <a
          href="#contact"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-heading font-bold text-sm hover:brightness-110 transition-all min-h-[44px]"
        >
          View More Projects
        </a>
      </div>
    </div>
  </section>
);

export default BeforeAfter;
