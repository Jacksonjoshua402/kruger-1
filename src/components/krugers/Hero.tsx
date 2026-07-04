'use client';

import { ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with industrial metalwork image */}
      <div className="absolute inset-0">
        <img
          src="https://z-cdn-media.chatglm.cn/files/76b7ec9c-9848-462e-918d-3b5533adef0b.jpg?auth_key=1882861064-2c3f98b1521c47ef8df83a2e7149d763-0-2dfba9781f5f535e374441fc6be1b742"
          alt="Krugers Metal Fabrication — Precision Welding"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Decorative geometric elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-64 h-64 border border-golden/10 rounded-full" />
        <div className="absolute bottom-20 left-10 w-48 h-48 border border-metallic/10 rounded-full" />
        <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-golden/30 rounded-full" />
        <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-metallic/20 rounded-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-metallic/20 rounded-full px-5 py-2 mb-8">
          <div className="w-2 h-2 bg-golden rounded-full animate-pulse" />
          <span className="text-metallic text-sm font-medium tracking-wider uppercase">
            Since 2020 — Lusaka, Zambia
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          Custom Metal Fabrication
          <br />
          <span className="text-golden-light">&amp; Architectural Design</span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-metallic/90 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
          From concept to installation — we transform your vision into
          precision-engineered metalwork with craftsmanship you can trust.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => handleScrollTo('portfolio')}
            className="golden-gradient text-white font-bold text-base px-8 py-4 rounded-lg hover:opacity-90 transition-all duration-300 flex items-center gap-2 group min-w-[200px] justify-center"
          >
            View Our Portfolio
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>

          <a
            href="tel:+260955332000"
            className="border-2 border-white/30 text-white font-semibold text-base px-8 py-4 rounded-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-2 min-w-[200px] justify-center"
          >
            <Phone size={18} />
            Call Us Now
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-white/60 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-5 h-8 border-2 border-white/40 rounded-full flex justify-center pt-1.5">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}