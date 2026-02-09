import { Target, Lightbulb, Rocket } from 'lucide-react';
import { useState } from 'react';
import CompanyModal from './CompanyModal';
import { companyData } from '../data/companyData';

type CompanyKey = keyof typeof companyData;

interface ValueItem {
  icon: React.ElementType;
  title: string;
  key: CompanyKey;
  description: string;
}

export default function Company() {
  const [selectedService, setSelectedService] = useState<(typeof companyData)[CompanyKey] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const values: ValueItem[] = [
    {
      icon: Target,
      title: 'Our Mission',
      key: 'mission',
      description:
        'To empower brands with cutting-edge technology and strategic digital marketing that drives measurable growth and lasting impact.',
    },
    {
      icon: Lightbulb,
      title: 'Our Vision',
      key: 'vision',
      description:
        'To be the global partner of choice for businesses seeking to dominate the digital landscape through innovation and precision.',
    },
    {
      icon: Rocket,
      title: 'Our Values',
      key: 'values',
      description:
        'Innovation, transparency, excellence, and partnership. We believe in creating solutions that are not just functional, but transformative.',
    },
  ];

  const openModal = (key: CompanyKey) => {
    setSelectedService(companyData[key]);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            About <span className="gradient-text">Triads Future</span>
          </h2>
          <p className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            We are a next-generation digital marketing and technology agency combining creativity,
            data, and code to help brands grow and dominate in the digital era.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                onClick={() => openModal(value.key)}
                className="cursor-pointer group p-6 md:p-8 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:bg-white/10 hover:scale-[1.02] tech-border h-full"
              >
                <div className="space-y-4 h-full flex flex-col">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <Icon className="w-7 h-7 text-blue-500" />
                  </div>
                  <h3 className="text-2xl font-bold">{value.title}</h3>
                  <p className="text-white/60 leading-relaxed">{value.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center space-y-6 pt-8">
          <h3 className="text-2xl md:text-3xl font-bold">Engineered for Excellence</h3>
          <p className="text-white/60 max-w-3xl mx-auto leading-relaxed">
            At Triads Future, we don't just follow trends — we create them. Our team of strategists,
            developers, and designers work in perfect sync to deliver solutions that are not only
            beautiful, but built to perform and scale.
          </p>
        </div>
      </div>

      {/* Modal */}
      <CompanyModal isOpen={isModalOpen} onClose={closeModal} service={selectedService} />
    </div>
  );
}
