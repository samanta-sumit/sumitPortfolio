import { useState } from "react";
import { Menu, X, Flame } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "Benefits", href: "#benefits" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0d0203]/90 backdrop-blur-xl border-b border-red-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-700 to-red-500 flex items-center justify-center">
              <Flame className="w-4 h-4 text-[#f5e6d3]" />
            </div>
            <span className="text-[#f5e6d3] font-bold text-lg tracking-tight">
              Sumit <span className="text-red-400">Samanta</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-[#c49a6c] hover:text-red-400 transition-colors text-sm"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contact")}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-800 to-red-600 text-[#f5e6d3] text-sm hover:opacity-90 transition-opacity shadow-md shadow-red-900/40"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#f5e6d3] p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0d0203]/98 border-t border-red-900/30 px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-[#c49a6c] hover:text-red-400 transition-colors text-left py-2"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("#contact")}
            className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-red-800 to-red-600 text-[#f5e6d3] text-sm"
          >
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
}
