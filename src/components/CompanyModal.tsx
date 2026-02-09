import { X, CheckCircle, ArrowRight } from 'lucide-react';
import { useEffect } from 'react';

interface CompanyModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: {
    title: string;
    overview: string;
    whatWeDo: string[];
    benefits: string[];
    proof: string;
    cta: {
      primary: string;
      secondary: string;
    };
  } | null;
}

export default function CompanyModal({ isOpen, onClose, service }: CompanyModalProps) {
  // Disable background scroll when modal is open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen || !service) return null;

  // Scroll actions
  const scrollToContact = () => {
    onClose();
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  const scrollToPortfolio = () => {
    onClose();
    setTimeout(() => {
      document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="no-scrollbar relative w-[min(92vw,56rem)] max-h-[85vh] overflow-y-auto bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl shadow-2xl animate-slide-up leading-relaxed">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors group"
          aria-label="Close modal"
        >
          <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
        </button>

        {/* Modal Inner */}
        <div className="p-6 sm:p-8 md:p-10 space-y-8">
          {/* Title & Overview */}
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-5xl font-bold gradient-text leading-tight md:leading-snug">
              {service.title}
            </h2>
            <p className="text-lg text-white/70 leading-relaxed md:leading-loose">
              {service.overview}
            </p>
          </div>

          {/* What We Do & Benefits */}
          <div className="space-y-6">
            {/* What We Do */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold flex items-center space-x-2">
                <span className="text-blue-500">⚙️</span>
                <span>What We Do</span>
              </h3>
              <ul className="space-y-3">
                {service.whatWeDo.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3 group">
                    <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="text-white/80 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="space-y-4 p-6 rounded-xl bg-blue-500/5 border border-blue-500/20">
              <h3 className="text-2xl font-bold flex items-center space-x-2">
                <span className="text-blue-500">💡</span>
                <span>Benefits</span>
              </h3>
              <ul className="space-y-3">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="text-blue-500 mt-0.5">✓</span>
                    <span className="text-white/80 leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Proven Results */}
            <div className="space-y-3 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-transparent border-l-4 border-blue-500">
              <h3 className="text-xl font-bold flex items-center space-x-2">
                <span className="text-blue-500">📈</span>
                <span>Proven Results</span>
              </h3>
              <p className="text-white/80 leading-relaxed font-medium">
                {service.proof}
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={scrollToContact}
              className="flex-1 group px-8 py-4 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-all duration-300 flex items-center justify-center space-x-2 glow-blue"
            >
              <span>{service.cta.primary}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={scrollToPortfolio}
              className="flex-1 px-8 py-4 bg-transparent border-2 border-white/20 text-white font-semibold rounded-lg hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300"
            >
              {service.cta.secondary}
            </button>
          </div>
        </div>
      </div>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
