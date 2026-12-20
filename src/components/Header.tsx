import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";

const navLinks = ["Home", "Services", "About", "Contact"];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id.toLowerCase());
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-heading font-black text-lg">R</span>
          </div>
          <span className={`font-heading font-bold text-xl ${scrolled ? "text-foreground" : "text-primary"}`}>
            RoofPro
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className={`font-body font-medium text-sm transition-colors hover:text-accent ${
                scrolled ? "text-foreground" : "text-foreground"
              }`}
            >
              {link}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex">
          <button
            onClick={() => scrollTo("Contact")}
            className="flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-heading font-bold text-sm hover:brightness-110 transition-all min-h-[44px]"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-t border-border overflow-hidden"
          >
            <div className="container py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="text-left font-body font-medium py-3 px-4 rounded-lg hover:bg-muted transition-colors min-h-[44px]"
                >
                  {link}
                </button>
              ))}
              <button
                onClick={() => scrollTo("Contact")}
                className="flex items-center justify-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-heading font-bold text-sm mt-2 min-h-[44px]"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
