import { useState, useRef, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const testimonials = [
    {
      name: 'Aarav Mehta',
      role: 'CEO, NovaPulse Digital',
      company: 'NovaPulse Digital',
      image:
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: 'Triads Future transformed our digital presence completely. Their SEO strategy increased our organic traffic by 280% in just 5 months.',
      rating: 5,
    },
    {
      name: 'Ishita Rao',
      role: 'Founder, Loom & Leaf',
      company: 'Loom & Leaf',
      image:
        'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: "The social media growth we experienced was phenomenal. From 5K to 40K followers in 4 months with authentic engagement!",
      rating: 5,
    },
    {
      name: 'Rohan Kulkarni',
      role: 'Marketing Director, VitalForge',
      company: 'VitalForge',
      image:
        'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: 'Their development expertise helped our app handle 50K+ users seamlessly. Retention improved by 40%.',
      rating: 5,
    },
    {
      name: 'Priya Nair',
      role: 'VP of Operations, SkyLattice',
      company: 'SkyLattice',
      image:
        'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: 'Automation systems saved us 60% of manual work — conversions up by 45%. Triads Future is a game-changer!',
      rating: 5,
    },
    {
      name: 'Neha Iyer',
      role: 'Brand Manager, TerraThread',
      company: 'TerraThread',
      image:
        'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: 'The rebranding project exceeded expectations. Customer recall increased by 55% in 3 months!',
      rating: 5,
    },
  ];

  // --- Smooth Infinite Auto Scroll ---
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let frame: number;
    let speed = 0.5;

    const scroll = () => {
      container.scrollLeft += speed;

      // when reached the end, reset smoothly (no vibration)
      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      }

      frame = requestAnimationFrame(scroll);
    };

    frame = requestAnimationFrame(scroll);

    container.addEventListener('mouseenter', () => cancelAnimationFrame(frame));
    container.addEventListener('mouseleave', () => {
      frame = requestAnimationFrame(scroll);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  // --- Click outside modal to close ---
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setIsModalOpen(false);
        setSelected(null);
      }
    };
    if (isModalOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isModalOpen]);

  const openModal = (testimonial: any) => {
    setSelected(testimonial);
    setIsModalOpen(true);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto text-center space-y-12 w-full relative">
        {/* Heading */}
        <div className="space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-white/60 text-lg max-w-3xl mx-auto">
            Real stories from businesses we've helped transform and grow.
          </p>
        </div>

        {/* Smooth Scroll Container */}
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-scroll scroll-smooth py-6 no-scrollbar"
        >
          {/* Duplicate testimonials for continuous loop */}
          {[...testimonials, ...testimonials].map((testimonial, i) => (
            <div
              key={i}
              onClick={() => openModal(testimonial)}
              className="cursor-pointer w-[320px] sm:w-[360px] md:w-[400px] flex-shrink-0 p-8 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <Quote className="w-10 h-10 text-blue-500/20" />
              </div>

              <p className="text-white/80 leading-relaxed mb-6 italic line-clamp-3">
                "{testimonial.text}"
              </p>

              <div className="flex items-center space-x-4 pt-6 border-t border-white/10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-blue-500/30"
                />
                <div className="text-left">
                  <h4 className="font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-white/60 text-sm">{testimonial.role}</p>
                  <p className="text-blue-500 text-sm font-semibold">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popup Modal */}
      {isModalOpen && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div
            ref={modalRef}
            className="relative max-w-lg w-full bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-white/10 shadow-2xl animate-fadeIn"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex space-x-1">
                {[...Array(selected.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <Quote className="w-10 h-10 text-blue-500/20" />
            </div>

            <p className="text-white/80 leading-relaxed italic mb-6">
              "{selected.text}"
            </p>

            <div className="flex items-center space-x-4 border-t border-white/10 pt-6">
              <img
                src={selected.image}
                alt={selected.name}
                className="w-16 h-16 rounded-full object-cover ring-2 ring-blue-500/30"
              />
              <div>
                <h4 className="font-bold text-lg">{selected.name}</h4>
                <p className="text-white/60 text-sm">{selected.role}</p>
                <p className="text-blue-500 text-sm font-semibold">
                  {selected.company}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inline Style for smooth scroll + fade animation */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      `}</style>
    </section>
  );
}

