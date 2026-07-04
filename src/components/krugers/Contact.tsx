'use client';

import { useEffect, useRef, useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-golden font-semibold text-sm tracking-widest uppercase">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-steel mt-3 mb-4">
            Contact Us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Ready to start your next project? Get in touch for a free
            consultation and custom quote.
          </p>
          <div className="metallic-divider w-24 mx-auto mt-6" />
        </div>

        <div
          className={`grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Contact info - left side */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-steel mb-3">
                Let&apos;s Build Something Together
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Whether you need a custom gate, architectural metalwork, or
                structural steel solution, our team is ready to bring your
                vision to life. Reach out today for a free consultation.
              </p>
            </div>

            <div className="space-y-5">
              <a
                href="tel:+260955332000"
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-golden/10 flex items-center justify-center shrink-0 group-hover:bg-golden/20 transition-colors">
                  <Phone className="w-5 h-5 text-golden" />
                </div>
                <div>
                  <p className="font-semibold text-steel">Phone</p>
                  <p className="text-muted-foreground text-sm">
                    +260 955 332 000
                  </p>
                </div>
              </a>

              <a
                href="mailto:krugersmetalfabrications@gmail.com"
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-golden/10 flex items-center justify-center shrink-0 group-hover:bg-golden/20 transition-colors">
                  <Mail className="w-5 h-5 text-golden" />
                </div>
                <div>
                  <p className="font-semibold text-steel">Email</p>
                  <p className="text-muted-foreground text-sm break-all">
                    krugersmetalfabrications@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-golden/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-golden" />
                </div>
                <div>
                  <p className="font-semibold text-steel">Location</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    18/13 off Simon Mwansa Kapwepwe Road,
                    <br />
                    Chainda, Lusaka, Zambia, 10101
                  </p>
                </div>
              </div>
            </div>

            {/* Facebook link */}
            <a
              href="https://web.facebook.com/Krugersmetal.fabrication"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-golden font-semibold hover:underline text-sm transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Follow us on Facebook
            </a>
          </div>

          {/* Contact form - right side */}
          <div className="lg:col-span-3">
            <div className="bg-section-bg rounded-2xl p-6 sm:p-8 border border-border/50">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
                  <h3 className="text-2xl font-bold text-steel mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground">
                    Thank you for reaching out. We&apos;ll get back to you
                    within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-steel mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Banda"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white text-steel text-sm placeholder:text-muted-foreground/60 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-steel mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+260 XXX XXX XXX"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white text-steel text-sm placeholder:text-muted-foreground/60 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-steel mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white text-steel text-sm placeholder:text-muted-foreground/60 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-steel mb-1.5">
                      Service Needed *
                    </label>
                    <select
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white text-steel text-sm transition-all appearance-none cursor-pointer"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option>Custom Gates</option>
                      <option>Architectural Metalwork</option>
                      <option>Structural Steel</option>
                      <option>Machinery Parts</option>
                      <option>Welding Services</option>
                      <option>Design Consultation</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-steel mb-1.5">
                      Project Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us about your project — what do you need, approximate dimensions, timeline, etc."
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white text-steel text-sm placeholder:text-muted-foreground/60 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full golden-gradient text-white font-bold text-base py-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}