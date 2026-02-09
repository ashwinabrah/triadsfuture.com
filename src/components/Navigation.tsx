import { Menu, X, Zap } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  activeSection: string;
}

export default function Navigation({ activeSection }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'company', label: 'Company' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'blog', label: 'Blog' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'faq', label: 'Faq' },
    { id: 'contact', label: 'Contact' },
    { id: 'book', label: 'Book' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center space-x-1.5 sm:space-x-2 group"
          >
            <Zap className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-500 group-hover:text-white transition-colors" />
            <span className="text-base sm:text-lg md:text-xl font-bold tracking-tight leading-tight whitespace-nowrap">
              TRIADS <span className="text-blue-500">FUTURE</span>
            </span>
          </button>

          {/* Desktop / Tablet Menu */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-8 overflow-x-auto no-scrollbar max-w-[62vw] lg:max-w-none">
            {navItems.map((item, index) => {
              const isLast = index === navItems.length - 1;
              const hideOnTablet =
                item.id === 'blog' || item.id === 'testimonials' || item.id === 'faq';
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-xs lg:text-sm font-medium tracking-wide transition-all duration-300 whitespace-nowrap ${
                    isLast
                      ? 'px-3 lg:px-5 py-1.5 lg:py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 shadow-md hover:shadow-blue-500/30 transition-all duration-300'
                      : `hover:text-blue-500 ${
                          activeSection === item.id
                            ? 'text-blue-500'
                            : 'text-white/80'
                        }`
                  } ${hideOnTablet ? 'md:hidden lg:inline-flex' : ''}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-blue-500 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/40 backdrop-blur-2xl border-t border-white/10">
          <div className="px-6 py-4 space-y-4">
            {navItems.map((item, index) => {
              const isLast = index === navItems.length - 1;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left text-sm font-medium tracking-wide py-2 transition-all duration-300 ${
                    isLast
                      ? 'bg-blue-600 text-white rounded-full text-center hover:bg-blue-700 shadow-md hover:shadow-blue-500/30 px-5'
                      : `hover:text-blue-500 ${
                          activeSection === item.id
                            ? 'text-blue-500'
                            : 'text-white/80'
                        }`
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
