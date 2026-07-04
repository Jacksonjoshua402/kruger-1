'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'KUMWITU Luxury Apartments — Ornamental Gate',
    category: 'Custom Gates',
    description:
      'Elegant leaf-pattern ornamental design. Powder-coated black steel, motorized operation ready. Premium finish for luxury residential entrance.',
    image:
      'https://z-cdn-media.chatglm.cn/files/47bd4969-1a61-4bad-b42c-b6ca98fec0bd.jpg?auth_key=1882861064-f492af5ecf7c4c4db97d34a6fcfbba4b-0-8f276c1cc85acfd8c3f6c45dedc5d5a3',
  },
  {
    title: 'Chifwema — CNC Laser-Cut Balustrade & Awning',
    category: 'Architectural Metalwork',
    description:
      'Steel balcony balustrade and awning with CNC laser-cut ornamental patterns for a duplex. Modern architectural design, precision-crafted panels.',
    image:
      'https://z-cdn-media.chatglm.cn/files/ac46fb81-136c-4601-95f8-7df50a663672.png?auth_key=1882861064-b65ccff35c9d433cbfb6c2dc01ff6c08-0-10e9f8a5dc9fe8a677724ff4610a866a',
  },
  {
    title: 'Steel Sliding Security Windows',
    category: 'Steel Windows',
    description:
      'Authentic steel sliding windows — durable, extra security, custom-fitted. Available in louver and grid patterns with powder-coated finishes.',
    image:
      'https://z-cdn-media.chatglm.cn/files/1834b330-6247-46f3-8fd5-6396036d8e55.png?auth_key=1882861064-2c5d99cad800400f810ff68438a5d810-0-3ed0a153271ac37f2cd419158d401699',
  },
  {
    title: 'Industrial Security Gate — Masonry Infill',
    category: 'Custom Gates',
    description:
      'Heavy-duty steel frame with masonry piers and vertical bar infill. High-security specification demonstrating structural engineering and durability.',
    image:
      'https://z-cdn-media.chatglm.cn/files/1a572244-5324-4c01-98a6-31dd691d6950.png?auth_key=1882861064-aff022d73c57417995c8ab2d7f1f2dc9-0-93ed5c0c4bc1135501e2b504ce3fb23c',
  },
];

export default function FeaturedProjects() {
  const [current, setCurrent] = useState(0);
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

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % projects.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (idx: number) => setCurrent(idx);
  const prev = () => setCurrent((c) => (c - 1 + projects.length) % projects.length);
  const next = () => setCurrent((c) => (c + 1) % projects.length);

  return (
    <section className="py-20 md:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-golden font-semibold text-sm tracking-widest uppercase">
            Our Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-steel mt-3 mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Precision metalwork showcasing our design and engineering expertise
          </p>
          <div className="metallic-divider w-24 mx-auto mt-6" />
        </div>

        {/* Carousel */}
        <div
          className={`relative transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative overflow-hidden rounded-2xl group">
            <div className="relative h-[300px] sm:h-[400px] md:h-[480px]">
              {projects.map((project, idx) => (
                <div
                  key={project.title}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    idx === current
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="project-overlay absolute inset-0" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-12">
                    <span className="inline-block bg-golden/90 text-white text-xs font-bold px-3 py-1 rounded-full mb-3 tracking-wide uppercase">
                      {project.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-white/80 text-sm sm:text-base max-w-xl leading-relaxed">
                      {project.description}
                    </p>
                    <button
                      onClick={() => {
                        const el = document.getElementById('portfolio');
                        if (el) {
                          const top =
                            el.getBoundingClientRect().top +
                            window.scrollY -
                            80;
                          window.scrollTo({ top, behavior: 'smooth' });
                        }
                      }}
                      className="mt-4 inline-flex items-center gap-2 text-golden-light font-semibold text-sm hover:gap-3 transition-all"
                    >
                      View More Projects <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white/25 transition-all opacity-0 group-hover:opacity-100"
              aria-label="Previous project"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white/25 transition-all opacity-0 group-hover:opacity-100"
              aria-label="Next project"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {projects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                className={`transition-all duration-300 rounded-full ${
                  idx === current
                    ? 'w-8 h-3 bg-golden'
                    : 'w-3 h-3 bg-metallic-dark/30 hover:bg-metallic-dark/50'
                }`}
                aria-label={`Go to project ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}