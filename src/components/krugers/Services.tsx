'use client';

import { DoorOpen, Building2, HardHat, Cog, Flame, PencilRuler, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const services = [
  {
    icon: DoorOpen,
    title: 'Custom Gates',
    description:
      'From decorative residential to industrial security gates. Bespoke designs, precision fabrication, and premium powder-coated finishes that combine security with stunning aesthetics.',
  },
  {
    icon: Building2,
    title: 'Architectural Metalwork',
    description:
      'Pergolas, carports, canopies, shade structures, and decorative panels. Design-driven, weather-resistant solutions that enhance any architectural vision.',
  },
  {
    icon: HardHat,
    title: 'Structural Steel',
    description:
      'Load-bearing frameworks, building frames, and industrial structures. Engineered for maximum strength, precision, and long-term structural integrity.',
  },
  {
    icon: Cog,
    title: 'Machinery Parts',
    description:
      'Custom-manufactured components for industrial machinery and equipment. Precision machining with tight tolerances for reliable performance.',
  },
  {
    icon: Flame,
    title: 'Welding Services',
    description:
      'Professional MIG, TIG, and arc welding for all project types. Certified welders delivering clean, strong, and durable joins for any application.',
  },
  {
    icon: PencilRuler,
    title: 'Design Consultation',
    description:
      'Expert design support from sketch to final product. CAD drawings, 3D visualization, and material specification to bring your ideas to life.',
  },
];

export default function Services() {
  const [visible, setVisible] = useState(false);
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

  return (
    <section id="services" className="py-20 md:py-28 bg-section-bg" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-golden font-semibold text-sm tracking-widest uppercase">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-steel mt-3 mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive metal fabrication and design solutions tailored to
            your exact requirements
          </p>
          <div className="metallic-divider w-24 mx-auto mt-6" />
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`service-card bg-white rounded-xl p-8 border border-border/50 group cursor-default ${
                  visible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-golden/10 flex items-center justify-center mb-5 group-hover:bg-golden/20 transition-colors">
                  <Icon className="w-7 h-7 text-golden" />
                </div>
                <h3 className="text-xl font-bold text-steel mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <button
                  onClick={() => {
                    const el = document.getElementById('contact');
                    if (el) {
                      const top =
                        el.getBoundingClientRect().top +
                        window.scrollY -
                        80;
                      window.scrollTo({ top, behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-golden font-semibold text-sm group/link hover:gap-2.5 transition-all"
                >
                  Get a Quote
                  <ArrowRight
                    size={14}
                    className="group-hover/link:translate-x-0.5 transition-transform"
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}