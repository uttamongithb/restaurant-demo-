import { Camera, AtSign, Users, MapPin, Phone, Mail } from "lucide-react";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Reviews", href: "#reviews" },
];

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-16 text-cream">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h3 className="font-display text-3xl font-medium tracking-[0.1em]">
              AURUM
            </h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-soft">
              A modern bistro rooted in seasonality, craft, and the joy of
              gathering around the table.
            </p>
            <div className="mt-6 flex gap-3">
              {[Camera, AtSign, Users].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/10 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cream-muted">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-cream-soft">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="transition-colors hover:text-gold">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cream-muted">
              Visit Us
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-cream-soft">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                123 Flavor Avenue, Downtown, NY 10001
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                (555) 123-4567
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                hello@aurum.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream-muted md:flex-row">
          <p>© {new Date().getFullYear()} Aurum. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cream">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-cream">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
