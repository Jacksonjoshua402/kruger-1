'use client';

import { Trophy, PencilRuler, Clock } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const highlights = [
  {
    icon: Trophy,
    title: '6 Years of Excellence',
    description:
      'In business since 2020, trusted by 100+ clients across Lusaka and beyond for quality metalwork.',
  },
  {
    icon: PencilRuler,
    title: 'Custom Design Expertise',
    description:
      'Sketch-to-CAD conversion and 3D visualization for bespoke metalwork tailored to your needs.',
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    description:
      'Efficient fabrication processes and dedicated project timelines to deliver on schedule.',
  },
];

export default function Highlights() {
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
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 md:py-20 bg-section-bg" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`bg-white rounded-xl p-8 text-center shadow-sm hover:shadow-md transition-all duration-500 border border-border/50 ${
                  visible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-golden/10 flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-8 h-8 text-golden" />
                </div>
                <h3 className="text-xl font-bold text-steel mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}