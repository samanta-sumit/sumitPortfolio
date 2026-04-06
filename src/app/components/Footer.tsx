import { Flame, Phone, Mail, MessageCircle } from "lucide-react";

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#080101] border-t border-red-900/25 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-700 to-red-500 flex items-center justify-center">
                <Flame className="w-4 h-4 text-[#f5e6d3]" />
              </div>
              <span className="text-[#f5e6d3] font-bold text-lg">
                Sumit <span className="text-red-400">Samanta</span>
              </span>
            </div>
            <p className="text-[#c49a6c]/70 text-sm leading-relaxed max-w-xs">
              Empowering Indian businesses with AI automation, custom software,
              and digital solutions — pan India.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="tel:+917666039014"
                className="w-9 h-9 rounded-lg bg-red-900/20 border border-red-800/30 flex items-center justify-center text-[#c49a6c] hover:text-red-400 hover:border-red-700/40 transition"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:sumitsmanata764@gmail.com"
                className="w-9 h-9 rounded-lg bg-red-900/20 border border-red-800/30 flex items-center justify-center text-[#c49a6c] hover:text-red-400 hover:border-red-700/40 transition"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/917666039014"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-red-900/20 border border-red-800/30 flex items-center justify-center text-[#c49a6c] hover:text-red-400 hover:border-red-700/40 transition"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[#f5e6d3] font-semibold text-sm mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-[#c49a6c]/60">
              {[
                "AI Automation (n8n/Make/Zapier)",
                "Website & Landing Pages",
                "Mobile Applications",
                "Web Applications",
                "AI Solutions & Integration",
              ].map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo("#services")}
                    className="hover:text-red-400 transition-colors text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#f5e6d3] font-semibold text-sm mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-[#c49a6c]/60">
              {[
                { label: "Home", href: "#hero" },
                { label: "Services", href: "#services" },
                { label: "Benefits", href: "#benefits" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="hover:text-red-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-red-900/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#c49a6c]/40 text-sm">
          <span>© 2024 Sumit Samanta. All rights reserved.</span>
          <span>Made with ❤️ in India — Serving businesses across the nation</span>
        </div>
      </div>
    </footer>
  );
}
