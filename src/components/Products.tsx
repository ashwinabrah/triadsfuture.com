import { Globe, Smartphone, Zap, Package } from 'lucide-react';

export default function Products() {
  const products = [
    {
      icon: Globe,
      name: 'TriadWeb',
      description: 'Build and deploy high-performance websites effortlessly.',
      tags: ['SaaS', 'Web'],
    },
    {
      icon: Smartphone,
      name: 'TriadApp',
      description: 'Create seamless mobile experiences that drive engagement.',
      tags: ['Mobile', 'Native'],
    },
    {
      icon: Zap,
      name: 'TriadGrow',
      description: 'All-in-one digital marketing automation platform',
      tags: ['Marketing', 'Automation'],
    },
    {
      icon: Package,
      name: 'TriadBrand',
      description: 'Design and define your brand’s visual DNA.',
      tags: ['Design', 'Branding'],
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Our <span className="gradient-text">Products</span>
          </h2>
          <p className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Proprietary tools and platforms built to scale your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div
                key={index}
                className="group relative p-10 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-500" />

                <div className="relative space-y-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/30 to-blue-600/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-10 h-10 text-blue-500" />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-3xl font-bold group-hover:text-blue-500 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-white/60 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 text-xs font-medium bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
