import { Linkedin, Instagram, Twitter, Github, Zap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Linkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Instagram, url: 'https://instagram.com', label: 'Instagram' },
    { icon: Twitter, url: 'https://twitter.com', label: 'Twitter' },
    { icon: Github, url: 'https://github.com', label: 'GitHub' },
  ];

  const footerLinks = [
    {
      title: 'Company',
      links: ['About', 'Careers', 'Press', 'Blog'],
    },
    {
      title: 'Services',
      links: ['Digital Marketing', 'Development', 'Design', 'Consulting'],
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
    },
  ];

  return (
    <footer className="relative border-t border-white/10 bg-black/50 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-2">
              <Zap className="w-8 h-8 text-blue-500" />
              <span className="text-xl font-bold tracking-tight">
                TRIADS <span className="text-blue-500">FUTURE</span>
              </span>
            </div>
            <p className="text-white/60 leading-relaxed max-w-md">
              Your Vision. Our Code. The Future.
              <br />
              <br />
              We merge creativity and code to engineer future-ready brands.
            </p>
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-500/20 hover:border-blue-500/50 transition-all duration-300 group"
                  >
                    <Icon className="w-5 h-5 text-white/60 group-hover:text-blue-500 transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          {footerLinks.map((section, index) => (
            <div key={index} className="space-y-4">
              <h3 className="font-semibold text-white">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-white/60 hover:text-blue-500 transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <p>© {currentYear} Triads Future. All rights reserved.</p>
            <p>Engineered with precision and passion.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
