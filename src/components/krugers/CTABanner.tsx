'use client';

import { Phone, Mail, MapPin } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="py-16 md:py-20 steel-gradient relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-golden/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-metallic/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
          Ready to Transform Your Vision?
        </h2>
        <p className="text-metallic/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Get in touch with our design team for a free consultation and custom
          quote. Let&apos;s create something remarkable together.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({ top, behavior: 'smooth' });
              }
            }}
            className="golden-gradient text-white font-bold text-base px-8 py-4 rounded-lg hover:opacity-90 transition-opacity min-w-[220px]"
          >
            Get a Free Quote
          </button>
          <a
            href="tel:+260955332000"
            className="border-2 border-white/30 text-white font-semibold text-base px-8 py-4 rounded-lg hover:bg-white/10 transition-all flex items-center gap-2 min-w-[220px] justify-center"
          >
            <Phone size={18} />
            +260 955 332 000
          </a>
        </div>
      </div>
    </section>
  );
}