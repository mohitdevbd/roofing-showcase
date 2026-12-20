import { ExternalLink } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground py-16">
    <div className="container">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-black text-lg">R</span>
            </div>
            <span className="font-heading font-bold text-xl text-background">RoofPro</span>
          </div>
          <p className="text-muted-foreground font-body text-sm leading-relaxed">
            Your trusted partner for professional roofing & siding services. Licensed, insured, and committed to quality.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-bold text-background mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {["Home", "Services", "About", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="text-muted-foreground font-body text-sm hover:text-background transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-background mb-4">Services</h4>
          <ul className="space-y-2">
            {["Roof Installation", "Roof Repair", "Roof Replacement", "Siding", "Storm Damage", "Emergency"].map((s) => (
              <li key={s}>
                <span className="text-muted-foreground font-body text-sm">{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-background mb-4">Follow Us</h4>
          <div className="flex gap-3">
            {["FB", "IG", "TW", "YT"].map((label, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-lg bg-muted-foreground/20 flex items-center justify-center hover:bg-primary transition-colors min-w-[44px] min-h-[44px]"
              >
                <span className="text-background font-heading font-bold text-xs">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-muted-foreground/20 pt-8 text-center">
        <p className="text-muted-foreground font-body text-sm">
          © {new Date().getFullYear()} RoofPro. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
