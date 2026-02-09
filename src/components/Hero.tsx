import { ArrowRight, MessageCircle } from 'lucide-react';

export default function Hero() {
  const handleWhatsApp = () => {
    window.open(
  "https://wa.me/918281959472?text=Hi!%20We%20are%20interested%20in%20your%20digital%20marketing%20services.%20We’d%20love%20to%20know%20more%20about%20your%20plans%20and%20pricing.",
  "_blank"
);

  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-[calc(100vh-5rem)] md:min-h-[calc(100vh-6rem)] flex items-center justify-center px-6 pt-24 md:pt-28 pb-12">
      <div className="max-w-6xl mx-auto text-center space-y-8 animate-slide-up">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight">
            Your Vision.
            <br />
            <span className="gradient-text">Our Code.</span>
            <br />
            The Future.
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            We merge creativity and code to engineer future-ready brands.
            <br />
            Digital marketing, development, and innovation — all in one place.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <button
            onClick={scrollToContact}
            className="group px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-300 flex items-center space-x-2 glow-white hover:glow-blue"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={handleWhatsApp}
            className="group px-8 py-4 bg-transparent border-2 border-white/20 text-white font-semibold rounded-lg hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300 flex items-center space-x-2"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Contact via WhatsApp</span>
          </button>
        </div>

        <div className="pt-16 space-y-4">
          <p className="text-sm text-white/40 uppercase tracking-widest">
            A Next-Generation Digital Agency
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-white/30 text-sm">
            <span>Digital Marketing</span>
            <span>•</span>
            <span>Web Development</span>
            <span>•</span>
            <span>UI/UX Design</span>
            <span>•</span>
            <span>Branding</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        </div>
      </div>
  );
}
