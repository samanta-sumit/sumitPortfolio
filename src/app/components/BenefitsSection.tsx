import {
  Rocket,
  IndianRupee,
  Clock,
  TrendingUp,
  Shield,
  Users,
} from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Save 10x Time",
    description:
      "Automate repetitive tasks and free your team to focus on what truly matters — strategy, creativity, and growth.",
    gradient: "from-red-700 to-red-800",
    bg: "bg-red-900/20",
    border: "border-red-800/30",
  },
  {
    icon: IndianRupee,
    title: "Reduce Operational Costs",
    description:
      "Cut down on manual labour and overhead. Our automation solutions deliver measurable ROI from day one.",
    gradient: "from-red-800 to-red-900",
    bg: "bg-red-950/30",
    border: "border-red-900/25",
  },
  {
    icon: Rocket,
    title: "Scale Faster",
    description:
      "Systems built to grow with you. Whether you're a startup or an enterprise, our solutions scale without breaking.",
    gradient: "from-[#5c1515] to-red-900",
    bg: "bg-[#3d1010]/30",
    border: "border-red-800/25",
  },
  {
    icon: TrendingUp,
    title: "Increase Conversions",
    description:
      "High-converting landing pages and digital presence that turn visitors into loyal customers and leads into sales.",
    gradient: "from-red-700 to-[#5c1515]",
    bg: "bg-red-900/15",
    border: "border-red-800/20",
  },
  {
    icon: Shield,
    title: "Future-Proof Your Business",
    description:
      "Stay ahead of competition by adopting AI early. Businesses that embrace AI now will dominate tomorrow's markets.",
    gradient: "from-red-800 to-red-700",
    bg: "bg-red-950/25",
    border: "border-red-900/20",
  },
  {
    icon: Users,
    title: "Niche-Specific Solutions",
    description:
      "We don't believe in one-size-fits-all. Every solution is custom-crafted to match your industry, audience, and goals.",
    gradient: "from-[#5c1515] to-red-800",
    bg: "bg-[#3d1010]/25",
    border: "border-red-900/20",
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 lg:py-28 bg-[#0d0203]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full border border-red-700/40 bg-red-900/20 text-[#d4a882] text-sm mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5e6d3] mb-4">
            Real Results for
            <br />
            <span className="bg-gradient-to-r from-red-400 to-[#d4a882] bg-clip-text text-transparent">
              Real Indian Businesses
            </span>
          </h2>
          <p className="text-[#c49a6c] max-w-2xl mx-auto text-lg">
            Our clients don't just get technology — they get a strategic
            advantage that compounds over time.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className={`rounded-2xl border ${benefit.border} ${benefit.bg} p-6 hover:scale-105 transition-transform duration-300 group`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6 text-[#f5e6d3]" />
                </div>
                <h3 className="text-[#f5e6d3] font-bold text-lg mb-2">
                  {benefit.title}
                </h3>
                <p className="text-[#c49a6c] text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-red-900/30 via-[#3d1010]/40 to-red-950/30 border border-red-800/30 p-8 md:p-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#f5e6d3] mb-3">
            Your Competitors Are Already Going Digital.
          </h3>
          <p className="text-[#d4a882] text-lg max-w-2xl mx-auto">
            Don't wait. Every day without automation and AI is a day your
            competition gets further ahead.
          </p>
        </div>
      </div>
    </section>
  );
}
