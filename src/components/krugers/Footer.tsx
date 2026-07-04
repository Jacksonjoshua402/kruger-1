'use client';

import { Phone, Mail, MapPin } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  'Custom Gates',
  'Architectural Metalwork',
  'Structural Steel',
  'Machinery Parts',
  'Welding Services',
  'Design Consultation',
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-steel-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Company info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg golden-gradient flex items-center justify-center">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight">KRUGERS</span>
                <span className="text-[10px] tracking-[0.2em] uppercase leading-tight text-metallic">
                  Metal Fabrication
                </span>
              </div>
            </div>
            <p className="text-metallic/70 text-sm leading-relaxed mb-5">
              Precision Metal Fabrication &amp; Architectural Design. Transforming
              visions into precision-engineered metalwork since 2020.
            </p>
            <div className="space-y-2 text-sm text-metallic/70">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-golden/70" />
                <span>
                  18/13 off Simon Mwansa Kapwepwe Road, Chainda, Lusaka,
                  Zambia, 10101
                </span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-sm tracking-wider uppercase mb-5 text-metallic">
              Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-white/70 hover:text-golden-light text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-sm tracking-wider uppercase mb-5 text-metallic">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => handleNavClick('#services')}
                    className="text-white/70 hover:text-golden-light text-sm transition-colors"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm tracking-wider uppercase mb-5 text-metallic">
              Get in Touch
            </h4>
            <div className="space-y-4">
              <a
                href="tel:+260955332000"
                className="flex items-center gap-3 text-white/70 hover:text-golden-light text-sm transition-colors group"
              >
                <Phone className="w-4 h-4 text-golden/70" />
                +260 955 332 000
              </a>
              <a
                href="mailto:krugersmetalfabrications@gmail.com"
                className="flex items-center gap-3 text-white/70 hover:text-golden-light text-sm transition-colors group"
              >
                <Mail className="w-4 h-4 text-golden/70" />
                <span className="break-all">
                  krugersmetalfabrications@gmail.com
                </span>
              </a>
              <div className="flex items-center gap-3 text-white/70 text-sm">
                <MapPin className="w-4 h-4 text-golden/70 shrink-0" />
                <span>Lusaka, Zambia</span>
              </div>

              {/* Social links */}
              <div className="pt-2">
                <a
                  href="https://web.facebook.com/Krugersmetal.fabrication"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-golden/30 text-white/70 hover:text-white transition-all"
                  aria-label="Facebook"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-metallic/50 text-sm">
            &copy; {new Date().getFullYear()} Krugers Metal Fabrication. All
            rights reserved.
          </p>
          <p className="text-metallic/40 text-xs">
            Precision Metal Fabrication &amp; Architectural Design — Lusaka,
            Zambia
          </p>
        </div>
      </div>
    </footer>
  );
}