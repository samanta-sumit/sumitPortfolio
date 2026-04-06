import { ArrowRight, Sparkles, Flame } from "lucide-react";

export function CTASection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 lg:py-28 bg-[#0d0203] relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-red-900/20 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[400px] h-[300px] bg-[#3d1010]/30 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-700/40 bg-red-900/20 text-red-400 text-sm mb-8">
          <Flame className="w-4 h-4" />
          <span>Limited Slots Available This Month</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#f5e6d3] mb-6 leading-tight">
          Ready to Walk With
          <br />
          <span className="bg-gradient-to-r from-red-400 via-red-300 to-[#d4a882] bg-clip-text text-transparent">
            the Era of AI?
          </span>
        </h2>

        <p className="text-[#c49a6c] text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Join Indian businesses that have already taken the leap. Let's build
          your AI-powered digital future — starting today.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo("#contact")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-red-800 to-red-600 text-[#f5e6d3] hover:opacity-90 transition-all hover:scale-105 shadow-2xl shadow-red-900/40 text-lg"
          >
            <Sparkles className="w-5 h-5" />
            <span>Click Here to Build Your Online Presence</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Divider line */}
        <div className="mt-10 w-24 h-px bg-gradient-to-r from-transparent via-red-800/50 to-transparent mx-auto mb-8" />

        {/* Trust Signals */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-[#c49a6c]/70 text-sm flex-wrap">
          {[
            "Free Consultation",
            "No Hidden Costs",
            "Custom Pricing per Project",
            "Pan India Service",
          ].map((item) => (
            <span key={item} className="flex items-center gap-2">
              <span className="text-red-500">✓</span> {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
