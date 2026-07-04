'use client';

import { useEffect, useRef, useState } from 'react';
import { Eye } from 'lucide-react';

const portfolioItems = [
  {
    title: 'KUMWITU Luxury Apartments Gate',
    category: 'Custom Gates',
    image:
      'https://z-cdn-media.chatglm.cn/files/47bd4969-1a61-4bad-b42c-b6ca98fec0bd.jpg?auth_key=1882861064-f492af5ecf7c4c4db97d34a6fcfbba4b-0-8f276c1cc85acfd8c3f6c45dedc5d5a3',
    description:
      'Leaf-pattern ornamental design, powder-coated black steel, motorized ready.',
  },
  {
    title: 'Chifwema — CNC Laser-Cut Balustrade',
    category: 'Architectural Metalwork',
    image:
      'https://z-cdn-media.chatglm.cn/files/ac46fb81-136c-4601-95f8-7df50a663672.png?auth_key=1882861064-b65ccff35c9d433cbfb6c2dc01ff6c08-0-10e9f8a5dc9fe8a677724ff4610a866a',
    description:
      'Steel balcony balustrade with CNC laser-cut pattern, duplex installation.',
  },
  {
    title: 'Chifwema — Steel Awning & Balcony',
    category: 'Architectural Metalwork',
    image:
      'https://z-cdn-media.chatglm.cn/files/c44bb1c0-a307-4977-9b9c-80c254af610c.png?auth_key=1882861064-89557f5e64ee475ba35b0317966bf53d-0-a2027be73092b4da4af32fbd5cdfbe85',
    description:
      'CNC laser-cut awning with ornamental panels, balcony detail view.',
  },
  {
    title: 'Industrial Security Gate',
    category: 'Custom Gates',
    image:
      'https://z-cdn-media.chatglm.cn/files/1a572244-5324-4c01-98a6-31dd691d6950.png?auth_key=1882861064-aff022d73c57417995c8ab2d7f1f2dc9-0-93ed5c0c4bc1135501e2b504ce3fb23c',
    description:
      '4-panel gate with vertical bars, brick masonry piers installation.',
  },
  {
    title: 'Louver-Style Security Window',
    category: 'Steel Windows',
    image:
      'https://z-cdn-media.chatglm.cn/files/8734e750-43d9-41e7-aa1d-3cd084e2bb4c.png?auth_key=1882861064-2c3f98b1521c47ef8df83a2e7149d763-0-d13113d409662fd622382c62e184ad73',
    description:
      'Horizontal louver guards, ventilation + security, powder-coated finish.',
  },
  {
    title: 'Sliding Security Grille — Open View',
    category: 'Steel Windows',
    image:
      'https://z-cdn-media.chatglm.cn/files/492c2b90-844b-4f1c-883b-5eaadd6748e1.png?auth_key=1882861064-96bb10f9ab334def929af325854f9bfc-0-ad58b3a8fb153679cc1d23b96bb6bb0b',
    description:
      'Half-open sliding panel demonstrating smooth operation functionality.',
  },
  {
    title: 'Multi-Window Installation',
    category: 'Steel Windows',
    image:
      'https://z-cdn-media.chatglm.cn/files/1834b330-6247-46f3-8fd5-6396036d8e55.png?auth_key=1882861064-2c5d99cad800400f810ff68438a5d810-0-3ed0a153271ac37f2cd419158d401699',
    description:
      'Consistent louver-style windows across building facade.',
  },
  {
    title: 'Grid-Pattern Security Grille',
    category: 'Steel Windows',
    image:
      'https://z-cdn-media.chatglm.cn/files/c65b996f-80f4-4381-b931-2b0890e2b6f5.png?auth_key=1882861064-a4e881721867499d8344d9f9edc9ab21-0-f45b82811d0a4511612b65b419a37693',
    description:
      'Multi-panel sliding structure with grid design, clean modern look.',
  },
  {
    title: 'Commercial Steel Framework',
    category: 'Structural Steel',
    image:
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80',
    description:
      'Load-bearing steel structure for commercial construction.',
  },
];

const categories = ['All', 'Custom Gates', 'Architectural Metalwork', 'Steel Windows', 'Structural Steel'];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visible, setVisible] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const filtered =
    activeCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-section-bg" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-golden font-semibold text-sm tracking-widest uppercase">
            Our Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-steel mt-3 mb-4">
            Recent Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Browse our portfolio of precision-crafted metalwork delivered to
            satisfied clients across Zambia
          </p>
          <div className="metallic-divider w-24 mx-auto mt-6" />
        </div>

        {/* Category filters */}
        <div
          className={`flex flex-wrap items-center justify-center gap-3 mb-12 transition-all duration-700 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'golden-gradient text-white shadow-md'
                  : 'bg-white text-steel border border-border hover:border-golden/50 hover:text-golden'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <div
              key={item.title}
              className={`group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-default ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + idx * 100}ms` }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div
                className={`absolute inset-0 project-overlay transition-opacity duration-300 flex flex-col justify-end p-6 ${
                  hoveredIdx === idx ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <span className="inline-block bg-golden/90 text-white text-xs font-bold px-3 py-1 rounded-full mb-2 w-fit tracking-wide uppercase">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
              {/* Always visible label */}
              <div
                className={`absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center transition-opacity duration-300 ${
                  hoveredIdx === idx ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <Eye className="w-5 h-5 text-steel" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}