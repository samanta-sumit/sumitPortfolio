import { Bot, Globe, Smartphone, Brain, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const automationImg =
  "https://images.unsplash.com/photo-1759752393975-7ca7b302fcc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGF1dG9tYXRpb24lMjB3b3JrZmxvdyUyMHByb2Nlc3N8ZW58MXx8fHwxNzc1NDczNzcyfDA&ixlib=rb-4.1.0&q=80&w=1080";
const webImg =
  "https://images.unsplash.com/photo-1771922748624-b205cf5d002d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBsYXB0b3AlMjBzY3JlZW4lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzc1NDczNzY3fDA&ixlib=rb-4.1.0&q=80&w=1080";
const mobileImg =
  "https://images.unsplash.com/photo-1596742578443-7682ef5251cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwYXBwJTIwZGV2ZWxvcG1lbnQlMjBtb2JpbGUlMjBzY3JlZW58ZW58MXx8fHwxNzc1NDczNzY4fDA&ixlib=rb-4.1.0&q=80&w=1080";
const aiImg =
  "https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkJTIwY29tcHV0ZXIlMjBzY3JlZW58ZW58MXx8fHwxNzc1NDczNzY4fDA&ixlib=rb-4.1.0&q=80&w=1080";

const services = [
  {
    icon: Bot,
    title: "AI Automation & Workflow",
    subtitle: "n8n · Make · Zapier",
    description:
      "Eliminate repetitive manual work forever. We design and deploy intelligent automation pipelines that connect your apps, trigger actions, and run 24/7 — without human intervention.",
    features: [
      "Custom workflow design",
      "Multi-app integrations",
      "Real-time triggers & alerts",
      "Data processing automation",
    ],
    image: automationImg,
    gradient: "from-red-900/30 to-red-950/20",
    border: "border-red-800/30",
    badge: "Most Popular",
    badgeColor: "bg-red-900/40 text-red-300 border-red-700/40",
    iconColor: "text-red-400",
    iconBg: "bg-red-900/30",
  },
  {
    icon: Globe,
    title: "Website & Landing Pages",
    subtitle: "High-Converting · Fast · Beautiful",
    description:
      "Your online presence is your first impression. We craft pixel-perfect websites and landing pages that capture attention, tell your story, and convert visitors into paying customers.",
    features: [
      "Responsive design",
      "SEO optimized",
      "Fast loading speed",
      "Conversion-focused UI",
    ],
    image: webImg,
    gradient: "from-[#3d1010]/40 to-red-950/20",
    border: "border-red-900/25",
    badge: "High ROI",
    badgeColor: "bg-[#3d1010]/60 text-[#d4a882] border-[#c49a6c]/30",
    iconColor: "text-[#d4a882]",
    iconBg: "bg-[#3d1010]/40",
  },
  {
    icon: Smartphone,
    title: "Full-Fledged Applications",
    subtitle: "Mobile · Web · Cross-Platform",
    description:
      "From concept to launch, we build powerful mobile and web applications that scale with your business — engineered with clean code, intuitive UX, and enterprise-grade reliability.",
    features: [
      "React Native / Flutter",
      "Full-stack web apps",
      "API integrations",
      "Cloud deployment",
    ],
    image: mobileImg,
    gradient: "from-red-950/30 to-[#1a0505]/40",
    border: "border-red-900/20",
    badge: "Scalable",
    badgeColor: "bg-red-950/50 text-red-300 border-red-800/30",
    iconColor: "text-[#c49a6c]",
    iconBg: "bg-red-950/30",
  },
  {
    icon: Brain,
    title: "AI Solutions & Integration",
    subtitle: "LLMs · ChatBots · Vision AI",
    description:
      "Harness the latest in artificial intelligence. We integrate LLMs, chatbots, computer vision, and predictive models directly into your business operations for a real competitive edge.",
    features: [
      "Custom AI model deployment",
      "ChatGPT / LLM integration",
      "Intelligent chatbots",
      "AI-powered analytics",
    ],
    image: aiImg,
    gradient: "from-red-900/25 to-red-950/20",
    border: "border-red-800/25",
    badge: "Future-Ready",
    badgeColor: "bg-red-900/30 text-[#d4a882] border-red-700/30",
    iconColor: "text-red-300",
    iconBg: "bg-red-900/20",
  },
];

export function ServicesSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#120404]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full border border-red-700/40 bg-red-900/20 text-red-400 text-sm mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5e6d3] mb-4">
            Everything Your Business
            <br />
            <span className="bg-gradient-to-r from-red-400 to-[#d4a882] bg-clip-text text-transparent">
              Needs to Go Digital
            </span>
          </h2>
          <p className="text-[#c49a6c] max-w-2xl mx-auto text-lg">
            From automation to full applications — we offer a complete digital
            technology stack tailored specifically for your business niche.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group rounded-3xl border ${service.border} bg-gradient-to-br ${service.gradient} overflow-hidden hover:scale-[1.02] transition-transform duration-300`}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0d0203]/90" />
                  {/* Badge */}
                  <span
                    className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs border ${service.badgeColor}`}
                  >
                    {service.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl ${service.iconBg} flex items-center justify-center shrink-0 border border-red-800/20`}
                    >
                      <Icon className={`w-6 h-6 ${service.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="text-[#f5e6d3] font-bold text-lg">
                        {service.title}
                      </h3>
                      <p className={`text-xs ${service.iconColor} mt-0.5`}>
                        {service.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-[#c49a6c] text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="grid grid-cols-2 gap-2 mb-6">
                    {service.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-1.5 text-[#d4a882] text-xs"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full bg-red-500`} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => scrollTo("#contact")}
                    className={`inline-flex items-center gap-2 text-sm ${service.iconColor} hover:opacity-80 transition-opacity`}
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
