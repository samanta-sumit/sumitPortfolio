import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Founder, AgriTech Startup · Maharashtra",
    initials: "RK",
    gradient: "from-red-700 to-red-600",
    rating: 5,
    review:
      "Sumit Samanta completely transformed our operations. The AI automation they built using n8n saves us 20+ hours every week. Our team can now focus on actual growth instead of manual data entry.",
  },
  {
    name: "Priya Sharma",
    role: "Owner, Boutique Fashion Brand · Delhi",
    initials: "PS",
    gradient: "from-red-800 to-[#5c1515]",
    rating: 5,
    review:
      "Our landing page designed by Sumit Samanta doubled our Instagram leads in just 2 weeks. The page is beautiful, fast, and converts like crazy. Worth every rupee invested!",
  },
  {
    name: "Amandeep Singh",
    role: "CEO, Logistics Company · Punjab",
    initials: "AS",
    gradient: "from-[#5c1515] to-red-700",
    rating: 5,
    review:
      "They built us a full tracking application for our fleet management. The app is robust, easy to use, and exactly what we needed. Excellent team with deep technical expertise.",
  },
  {
    name: "Kavitha Menon",
    role: "Director, EdTech Platform · Bangalore",
    initials: "KM",
    gradient: "from-red-900 to-red-700",
    rating: 5,
    review:
      "The AI chatbot integration they built for our student support reduced our support tickets by 60%. The team understood our problem deeply and delivered a solution that exceeded expectations.",
  },
  {
    name: "Mohit Gupta",
    role: "Consultant, BFSI Sector · Mumbai",
    initials: "MG",
    gradient: "from-red-700 to-red-900",
    rating: 5,
    review:
      "Professional, responsive, and incredibly skilled. Sumit Samanta delivered our Zapier automation project on time and within budget. The ROI was visible within the first month.",
  },
  {
    name: "Sunita Reddy",
    role: "Entrepreneur, Healthcare Clinic · Hyderabad",
    initials: "SR",
    gradient: "from-[#5c1515] to-red-800",
    rating: 5,
    review:
      "Our appointment booking automation using Make has revolutionized how we manage patients. No more manual scheduling. The system runs 24/7 and our staff loves it.",
  },
];

const stats = [
  { value: "50+", label: "Projects Completed" },
  { value: "98%", label: "Client Satisfaction Rate" },
  { value: "30+", label: "Automation Workflows Built" },
  { value: "15+", label: "AI Solutions Deployed" },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-[#120404]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#c49a6c]/40 bg-[#3d1010]/30 text-[#d4a882] text-sm mb-4">
            Social Proof
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5e6d3] mb-4">
            Trusted by Businesses
            <br />
            <span className="text-[#d4a882]">Across India</span>
          </h2>
          <p className="text-[#c49a6c] max-w-2xl mx-auto text-lg">
            Real results from real clients who chose to grow with Sumit Samanta.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center bg-red-950/30 rounded-2xl p-6 border border-red-900/30"
            >
              <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-red-400 to-[#d4a882] bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-[#c49a6c] text-sm mt-2">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-red-950/20 rounded-2xl border border-red-900/25 p-6 hover:border-red-800/40 transition-all hover:bg-red-950/30"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-[#d4a882] fill-[#d4a882]"
                  />
                ))}
              </div>

              {/* Quote Icon */}
              <Quote className="w-6 h-6 text-red-800/60 mb-3" />

              {/* Review */}
              <p className="text-[#c49a6c] text-sm leading-relaxed mb-6">
                "{t.review}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-[#f5e6d3] font-bold text-sm shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-[#f5e6d3] font-semibold text-sm">
                    {t.name}
                  </div>
                  <div className="text-[#c49a6c]/70 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
