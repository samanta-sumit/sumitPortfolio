import { CheckCircle2, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const solutionImage =
  "https://images.unsplash.com/photo-1581092568395-d68050c2ab43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwbWVldGluZyUyMGJ1c2luZXNzJTIwdGVjaG5vbG9neSUyMG9mZmljZXxlbnwxfHx8fDE3NzU0NzM3Njd8MA&ixlib=rb-4.1.0&q=80&w=1080";

const points = [
  "Automate repetitive workflows using n8n, Make & Zapier",
  "Get a custom-built system tailored to your exact niche",
  "Launch stunning landing pages that convert visitors to leads",
  "Integrate powerful AI into your existing business operations",
  "Full-stack mobile & web apps built from scratch",
  "Pan-India service — remote-first, results-driven",
];

export function SolutionSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="solution" className="py-20 lg:py-28 bg-[#0d0203]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute inset-0 bg-gradient-to-tr from-red-900/40 to-[#c49a6c]/15 rounded-3xl blur-2xl -z-10 scale-105" />
            <div className="rounded-3xl overflow-hidden border border-red-900/30 relative">
              <ImageWithFallback
                src={solutionImage}
                alt="Business team working with technology"
                className="w-full h-80 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0203]/70 to-transparent rounded-3xl" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 -right-4 sm:bottom-6 sm:right-6 bg-gradient-to-br from-red-800 to-red-600 rounded-2xl p-4 shadow-2xl shadow-red-900/50">
              <div className="text-[#f5e6d3] font-bold text-2xl">✓</div>
              <div className="text-[#f5e6d3]/90 text-sm">Trusted Pan India</div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="inline-block px-4 py-1.5 rounded-full border border-red-700/40 bg-red-900/20 text-red-400 text-sm mb-4">
              Our Solution
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5e6d3] mb-6 leading-tight">
              We Build the Digital
              <br />
              <span className="bg-gradient-to-r from-red-400 to-[#d4a882] bg-clip-text text-transparent">
                Infrastructure You Need
              </span>
            </h2>
            <p className="text-[#c49a6c] text-lg mb-8 leading-relaxed">
              Sumit Samanta bridges the gap between where your business is today
              and where it needs to be tomorrow — using AI, automation, and
              custom development to get you there faster.
            </p>

            {/* Points */}
            <ul className="space-y-3 mb-8">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                  <span className="text-[#d4a882] text-sm">{point}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => scrollTo("#contact")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-800 to-red-600 text-[#f5e6d3] hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-red-900/30"
            >
              <span>Start Your Transformation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
