import { useState } from 'react';
import { Search, Megaphone, Code, Palette, TrendingUp, Headphones, BarChart, Video, Zap } from 'lucide-react';
import ServiceModal from './ServiceModal';
import { servicesData } from '../data/servicesData';

export default function Services() {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const services = [
    {
      icon: Search,
      title: 'Digital Marketing',
      description: 'SEO, SEM, and performance ads that drive traffic, engagement, and conversions.',
    },
    {
      icon: Megaphone,
      title: 'Social Media Marketing',
      description: 'Build and amplify your brand presence across all major social platforms.',
    },
    {
      icon: Code,
      title: 'Web & App Development',
      description: 'Custom websites and mobile apps built with modern tech stacks for scalability.',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Intuitive, beautiful interfaces that deliver exceptional user experiences.',
    },
    {
      icon: TrendingUp,
      title: 'Branding & Strategy',
      description: 'From logo to identity, we craft brands that stand out and resonate.',
    },
    {
      icon: Headphones,
      title: 'Product Marketing',
      description: 'Strategic consulting to position, launch, and scale your products effectively.',
    },
    {
      icon: BarChart,
      title: 'SEO & Performance Analytics',
      description: 'Data-driven SEO solutions that improve ranking, visibility, and user engagement.',
    },
    {
      icon: Video,
      title: 'Content Creation & Video Production',
      description: 'Engaging visual content that transforms your brand message into compelling stories.',
    },
    {
      icon: Zap,
      title: 'Automation & CRM Integration',
      description: 'Automated systems that save time, reduce errors, and maximize conversions.',
    },
  ];

  return (
    <>
      <div className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
              Our <span className="gradient-text">Services</span>
            </h2>
            <p className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
              Comprehensive solutions designed to accelerate your growth in the digital age.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  onClick={() => setSelectedService(index)}
                  className="group p-8 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:bg-white/10 hover:scale-105 tech-border cursor-pointer"
                >
                  <div className="space-y-4">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-blue-600/20 transition-all duration-300 animate-glow">
                      <Icon className="w-8 h-8 text-blue-500" />
                    </div>
                    <h3 className="text-xl font-bold group-hover:text-blue-500 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-white/60 leading-relaxed text-sm">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ServiceModal
        isOpen={selectedService !== null}
        onClose={() => setSelectedService(null)}
        service={selectedService !== null ? servicesData[selectedService] : null}
      />
    </>
  );
}
