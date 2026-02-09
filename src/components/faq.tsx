import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: 'General',
      question: 'What is Triads Future?',
      answer:
        'Triads Future is a next-generation digital and technology agency that combines creativity, strategy, and innovation to help businesses dominate the digital space.',
    },
    {
      category: 'Services',
      question: 'What services do you offer?',
      answer:
        'We specialize in digital marketing, branding, SEO, UI/UX design, web development, automation systems, and data-driven growth strategies.',
    },
    {
      category: 'Process',
      question: 'How does your process work?',
      answer:
        'We start with a discovery call to understand your goals, followed by research, strategy design, execution, and performance tracking — ensuring every step drives measurable results.',
    },
    {
      category: 'Pricing',
      question: 'Do you provide custom pricing?',
      answer:
        'Yes. Every project is unique, so we create customized proposals based on your goals, timeline, and technical requirements.',
    },
    {
      category: 'Support',
      question: 'Do you provide post-launch support?',
      answer:
        'Absolutely. We offer ongoing maintenance, performance analytics, and optimization services to keep your brand performing at its best.',
    },
    {
      category: 'Collaboration',
      question: 'Can we collaborate for long-term projects?',
      answer:
        'Yes — many of our clients retain us as their long-term digital partners for continued growth, innovation, and marketing support.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="min-h-screen bg-black flex flex-col items-center justify-center px-6 py-24">
      <div className="max-w-5xl w-full space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <HelpCircle className="w-12 h-12 text-blue-500" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Frequently <span className="gradient-text">Asked Questions</span>
          </h2>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about Triads Future, our process, and how we help your brand grow.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-blue-500/40 transition-all"
            >
              <button
                className="flex justify-between items-center w-full text-left"
                onClick={() => toggleFAQ(index)}
              >
                <div>
                  <p className="text-blue-400 text-sm font-semibold">{faq.category}</p>
                  <h3 className="text-lg md:text-xl font-semibold text-white">{faq.question}</h3>
                </div>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-blue-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-white/60" />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openIndex === index ? 'max-h-40 mt-3' : 'max-h-0'
                }`}
              >
                <p className="text-white/70 text-sm leading-relaxed border-t border-white/10 pt-3">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center pt-8">
          <p className="text-white/70 mb-4">
            Still have questions? Let’s talk about your project.
          </p>
          <a
            href="#contact"
            className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
