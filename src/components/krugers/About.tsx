'use client';

import { Target, Lightbulb, ShieldCheck, Handshake } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const values = [
  {
    icon: Target,
    title: 'Precision',
    description:
      'Every measurement, cut, and weld meets exacting standards. Accuracy is non-negotiable in our fabrication process, ensuring perfect fit and finish every time.',
  },
  {
    icon: Lightbulb,
    title: 'Creativity',
    description:
      'We approach each project as a design challenge, blending functionality with aesthetic innovation to create metalwork that stands out and performs flawlessly.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality',
    description:
      'Uncompromising commitment to materials, techniques, and finishes that stand the test of time. We use only premium-grade metals and proven fabrication methods.',
  },
  {
    icon: Handshake,
    title: 'Reliability',
    description:
      'We deliver on timelines, communicate transparently, and stand behind every project. Our clients trust us because we do what we say we will do.',
  },
];

export default function About() {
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
    <section id="about" className="py-20 md:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-golden font-semibold text-sm tracking-widest uppercase">
            Who We Are
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-steel mt-3 mb-4">
            About Krugers Metal Fabrication
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            6 years of precision, innovation, and design excellence in Lusaka,
            Zambia
          </p>
          <div className="metallic-divider w-24 mx-auto mt-6" />
        </div>

        {/* Company story - two columns */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Text column */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-steel mb-6">
              Our Story
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-5">
              Since 2020, Krugers Metal Fabrication has been at the forefront of
              custom metal design and precision engineering in Lusaka. We began
              with a simple mission: to deliver exceptional metalwork that
              combines artistic vision with technical excellence. Over six
              years, we have grown into a trusted partner for architects,
              contractors, developers, and property owners seeking bespoke metal
              solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-5">
              Our journey has been defined by our commitment to understanding
              each client&apos;s unique needs, transforming sketches and concepts
              into precision-engineered reality, and never compromising on
              quality. Today, we are recognized for our expertise in
              architectural metalwork, custom gate design, structural steel
              fabrication, and innovative design consultation.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Every project we undertake reflects our core values: precision,
              creativity, reliability, and excellence. We take pride in using
              cutting-edge technology and state-of-the-art equipment to deliver
              precision-crafted solutions that exceed expectations.
            </p>
          </div>

          {/* Image column */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://z-cdn-media.chatglm.cn/files/76b7ec9c-9848-462e-918d-3b5533adef0b.jpg?auth_key=1882861064-2c3f98b1521c47ef8df83a2e7149d763-0-2dfba9781f5f535e374441fc6be1b742"
                alt="Krugers precision fabrication workshop"
                className="w-full h-[350px] md:h-[420px] object-cover"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl golden-gradient -z-10 opacity-30" />
            <div className="absolute -top-4 -left-4 w-20 h-20 border-2 border-golden/30 rounded-2xl -z-10" />
          </div>
        </div>

        {/* Mission & Vision */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-20 transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="value-card bg-white rounded-xl p-8 shadow-sm">
            <h3 className="text-xl font-bold text-steel mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To deliver precision-engineered, design-driven metal solutions
              that exceed expectations and transform architectural visions into
              lasting, high-quality installations. We are committed to pushing
              the boundaries of what is possible in custom metalwork while
              maintaining the highest standards of craftsmanship and client
              satisfaction.
            </p>
          </div>
          <div className="value-card bg-white rounded-xl p-8 shadow-sm">
            <h3 className="text-xl font-bold text-steel mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To be Zambia&apos;s leading architectural metalwork and custom
              fabrication partner, recognized for innovation, quality
              craftsmanship, and unwavering commitment to client success. We
              aspire to set new industry benchmarks and inspire the next
              generation of metalwork excellence in Africa.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div
          className={`transition-all duration-700 delay-400 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-steel text-center mb-10">
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="text-center p-6 rounded-xl bg-section-bg border border-border/30 hover:border-golden/30 transition-all duration-300"
                  style={{
                    transitionDelay: `${400 + idx * 100}ms`,
                  }}
                >
                  <div className="w-14 h-14 rounded-full bg-golden/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-golden" />
                  </div>
                  <h4 className="font-bold text-steel text-lg mb-2">
                    {value.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}