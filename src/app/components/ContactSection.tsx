import { useState } from "react";
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Send,
  CheckCircle,
} from "lucide-react";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Call Us",
      value: "+91 76660 39014",
      href: "tel:+917666039014",
      color: "text-red-400",
      bg: "bg-red-900/20",
      border: "border-red-800/30",
    },
    {
      icon: Mail,
      label: "Email Us",
      value: "sumitsmanata764@gmail.com",
      href: "mailto:sumitsmanata764@gmail.com",
      color: "text-[#d4a882]",
      bg: "bg-[#3d1010]/30",
      border: "border-red-900/25",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+91 76660 39014",
      href: "https://wa.me/917666039014?text=Hi%20Sumit%20Samanta%2C%20I%20am%20interested%20in%20your%20services.",
      color: "text-red-300",
      bg: "bg-red-950/30",
      border: "border-red-900/20",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Pan India — Remote & On-site",
      href: "#",
      color: "text-[#c49a6c]",
      bg: "bg-red-900/15",
      border: "border-red-800/20",
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#120404]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full border border-red-700/40 bg-red-900/20 text-red-400 text-sm mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5e6d3] mb-4">
            Let's Build Something
            <br />
            <span className="bg-gradient-to-r from-red-400 to-[#d4a882] bg-clip-text text-transparent">
              Extraordinary Together
            </span>
          </h2>
          <p className="text-[#c49a6c] max-w-2xl mx-auto text-lg">
            Tell us about your business challenge and we'll craft a custom
            solution. Free consultation — no strings attached.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="space-y-4">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <a
                    key={info.label}
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 p-4 rounded-2xl border ${info.border} ${info.bg} hover:scale-[1.02] transition-transform group`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl ${info.bg} border ${info.border} flex items-center justify-center shrink-0`}
                    >
                      <Icon className={`w-6 h-6 ${info.color}`} />
                    </div>
                    <div>
                      <div className="text-[#c49a6c]/70 text-xs">
                        {info.label}
                      </div>
                      <div
                        className={`text-[#f5e6d3] font-semibold ${info.color} group-hover:underline text-sm`}
                      >
                        {info.value}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/917666039014?text=Hi%20Sumit%20Samanta%2C%20I%20am%20interested%20in%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-gradient-to-r from-red-800 to-red-600 text-[#f5e6d3] hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-red-900/30"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="font-semibold">Chat on WhatsApp Now</span>
            </a>

            {/* Working Hours */}
            <div className="rounded-2xl border border-red-900/25 bg-red-950/20 p-6">
              <h4 className="text-[#f5e6d3] font-semibold mb-3">
                Working Hours
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#c49a6c]">Monday – Saturday</span>
                  <span className="text-red-400">9:00 AM – 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#c49a6c]">Sunday</span>
                  <span className="text-[#c49a6c]/50">By Appointment</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#c49a6c]">Response Time</span>
                  <span className="text-[#d4a882]">Within 24 Hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-red-900/25 bg-red-950/15 p-6 sm:p-8">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-red-900/30 border border-red-700/40 flex items-center justify-center mb-4">
                  <CheckCircle className="w-10 h-10 text-red-400" />
                </div>
                <h3 className="text-[#f5e6d3] text-xl font-bold mb-2">
                  Message Sent!
                </h3>
                <p className="text-[#c49a6c]">
                  Thank you for reaching out. We'll get back to you within 24
                  hours. You can also WhatsApp us for a faster response!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2 rounded-xl border border-red-800/40 text-[#d4a882] text-sm hover:bg-red-900/20 transition"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-[#f5e6d3] font-bold text-xl mb-6">
                  Request a Free Consultation
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[#c49a6c] text-sm block mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Rajesh Kumar"
                      className="w-full px-4 py-3 rounded-xl bg-red-950/30 border border-red-900/30 text-[#f5e6d3] placeholder-[#c49a6c]/30 focus:outline-none focus:border-red-600/50 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[#c49a6c] text-sm block mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-red-950/30 border border-red-900/30 text-[#f5e6d3] placeholder-[#c49a6c]/30 focus:outline-none focus:border-red-600/50 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[#c49a6c] text-sm block mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="rajesh@yourbusiness.com"
                    className="w-full px-4 py-3 rounded-xl bg-red-950/30 border border-red-900/30 text-[#f5e6d3] placeholder-[#c49a6c]/30 focus:outline-none focus:border-red-600/50 text-sm"
                  />
                </div>

                <div>
                  <label className="text-[#c49a6c] text-sm block mb-1.5">
                    Service You're Interested In
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-[#120404] border border-red-900/30 text-[#d4a882] focus:outline-none focus:border-red-600/50 text-sm"
                  >
                    <option value="">Select a service...</option>
                    <option value="ai-automation">
                      AI Automation & Workflow (n8n/Make/Zapier)
                    </option>
                    <option value="website">Website / Landing Page</option>
                    <option value="application">
                      Full-Fledged Application (Mobile/Web)
                    </option>
                    <option value="ai-solution">
                      AI Solutions & Integration
                    </option>
                    <option value="multiple">Multiple Services</option>
                  </select>
                </div>

                <div>
                  <label className="text-[#c49a6c] text-sm block mb-1.5">
                    Tell Us About Your Business *
                  </label>
                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Describe your business challenge or what you need help with..."
                    className="w-full px-4 py-3 rounded-xl bg-red-950/30 border border-red-900/30 text-[#f5e6d3] placeholder-[#c49a6c]/30 focus:outline-none focus:border-red-600/50 text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-red-800 to-red-600 text-[#f5e6d3] hover:opacity-90 transition-all disabled:opacity-70"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg
                        className="animate-spin w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message — Get Free Consultation</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
