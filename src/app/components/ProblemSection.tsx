import { Clock, TrendingDown, Globe, Cpu } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Wasting Time on Repetitive Tasks",
    description:
      "Your team spends hours on manual, repetitive tasks that can be fully automated — draining productivity and human potential.",
    color: "text-red-400",
    bg: "bg-red-900/20",
    border: "border-red-800/30",
  },
  {
    icon: TrendingDown,
    title: "No System Built for Your Business",
    description:
      "Generic tools don't fit your niche. You need a tailored system that understands and supports your specific business requirements.",
    color: "text-[#d4a882]",
    bg: "bg-[#3d1010]/40",
    border: "border-red-900/30",
  },
  {
    icon: Globe,
    title: "Weak Online Presence",
    description:
      "Without a compelling website or landing page, you're invisible on social media — losing potential customers every single day.",
    color: "text-[#c49a6c]",
    bg: "bg-red-950/30",
    border: "border-red-900/25",
  },
  {
    icon: Cpu,
    title: "Falling Behind in AI Adoption",
    description:
      "Competitors are leveraging AI to work smarter and faster. Without integrating AI into your workflows, you risk being left behind.",
    color: "text-red-300",
    bg: "bg-red-900/15",
    border: "border-red-800/25",
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="py-20 lg:py-28 bg-[#120404]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full border border-red-700/40 bg-red-900/20 text-red-400 text-sm mb-4">
            The Real Problem
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5e6d3] mb-4">
            Are These Challenges
            <br />
            <span className="text-red-400">Holding You Back?</span>
          </h2>
          <p className="text-[#c49a6c] max-w-2xl mx-auto text-lg">
            Most Indian businesses are struggling with the same digital
            roadblocks — and it's costing them time, money, and growth.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem) => {
            const Icon = problem.icon;
            return (
              <div
                key={problem.title}
                className={`rounded-2xl border ${problem.border} ${problem.bg} p-6 backdrop-blur-sm hover:scale-105 transition-transform duration-300`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${problem.bg} border ${problem.border} flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-6 h-6 ${problem.color}`} />
                </div>
                <h3 className="font-semibold text-[#f5e6d3] mb-2">
                  {problem.title}
                </h3>
                <p className="text-[#c49a6c] text-sm leading-relaxed">
                  {problem.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="text-center mt-12">
          <p className="text-[#d4a882] text-lg">
            Sound familiar? You're not alone — and{" "}
            <span className="text-red-400 font-semibold">
              there's a smarter way forward.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
