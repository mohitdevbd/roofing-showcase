import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Sample only. No message was sent.");
    setForm({ name: "", phone: "", email: "", service: "" });
  };

  return (
    <section id="contact" className="py-20 bg-card">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-accent font-heading font-bold text-sm uppercase tracking-widest">Contact</span>
          <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mt-2">
            Get Your Free Estimate
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <input
              type="text"
              placeholder="Full Name"
              required
              maxLength={100}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-foreground focus:ring-2 focus:ring-primary focus:outline-none min-h-[44px]"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              required
              maxLength={20}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-foreground focus:ring-2 focus:ring-primary focus:outline-none min-h-[44px]"
            />
            <input
              type="email"
              placeholder="Email Address"
              required
              maxLength={255}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-foreground focus:ring-2 focus:ring-primary focus:outline-none min-h-[44px]"
            />
            <select
              required
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-foreground focus:ring-2 focus:ring-primary focus:outline-none min-h-[44px]"
            >
              <option value="">Select a Service</option>
              <option>Roof Installation</option>
              <option>Roof Repair</option>
              <option>Roof Replacement</option>
              <option>Siding Services</option>
              <option>Storm Damage</option>
              <option>Emergency Service</option>
            </select>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 w-full bg-accent text-accent-foreground px-8 py-4 rounded-lg font-heading font-bold text-sm hover:brightness-110 transition-all min-h-[44px]"
            >
              <Send className="w-4 h-4" />
              Submit Request
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="rounded-xl overflow-hidden h-48 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="p-6">Sample location · Map disabled</div>
            </div>

            <div className="space-y-4">
              {[
                { icon: MapPin, label: "100 Example Street, Sample City" },
                { icon: Phone, label: "202-555-0142" },
                { icon: Mail, label: "sample@example.invalid" },
                { icon: Clock, label: "Mon-Sat: 7AM - 7PM | Sun: Emergency Only" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="font-body text-foreground text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
