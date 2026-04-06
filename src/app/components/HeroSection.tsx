import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const heroImage =
  "https://images.unsplash.com/photo-1763128516808-785e80c1dd68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BlciUyMHdvcmtpbmclMjBtdWx0aXBsZSUyMG1vbml0b3JzfGVufDF8fHx8MTc3NTQ3Mzc3Mnww&ixlib=rb-4.1.0&q=80&w=1080";

export function HeroSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d0203]"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src={heroImage}
          alt="Developer working"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0203]/70 via-[#0d0203]/60 to-[#0d0203]" />
      </div>

      {/* Glow Effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-red-900/25 rounded-full blur-[130px] z-0" />
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-red-700/15 rounded-full blur-[90px] z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] bg-[#c49a6c]/10 rounded-full blur-[80px] z-0" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-700/40 bg-red-900/20 text-red-300 text-sm mb-8">
          <Sparkles className="w-4 h-4" />
          <span>AI-Powered IT Solutions for Indian Businesses</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#f5e6d3] leading-tight mb-6 tracking-tight">
          Transform Your Business
          <br />
          <span className="bg-gradient-to-r from-red-400 via-red-300 to-[#d4a882] bg-clip-text text-transparent">
            With the Power of AI
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-[#c49a6c] max-w-3xl mx-auto mb-10 leading-relaxed">
          We help Indian businesses automate workflows, build stunning digital
          presence, and deploy advanced AI solutions — saving time, reducing
          costs, and accelerating growth across every industry.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo("#contact")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-red-800 to-red-600 text-[#f5e6d3] hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-red-900/40"
          >
            <span>Are You Ready to Walk With the Era of AI?</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => scrollTo("#services")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-red-800/40 text-[#c49a6c] hover:bg-red-900/20 transition-all"
          >
            <span>Explore Services</span>
          </button>
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { value: "50+", label: "Projects Delivered" },
            { value: "100%", label: "Client Satisfaction" },
            { value: "4", label: "Core Services" },
            { value: "Pan India", label: "Coverage" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-red-950/40 backdrop-blur-sm border border-red-900/30 rounded-2xl p-4"
            >
              <div className="text-2xl sm:text-3xl font-bold text-red-400">
                {stat.value}
              </div>
              <div className="text-[#c49a6c] text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        onClick={() => scrollTo("#problem")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#c49a6c]/50 hover:text-red-400 transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
}
