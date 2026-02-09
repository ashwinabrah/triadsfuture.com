import { useState } from 'react';
import { Calendar, Clock, User, Mail, MessageSquare, CheckCircle } from 'lucide-react';

export default function BookAppointment() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const whatsappMessage = `New Appointment Request:%0A%0AName: ${formData.name}%0AEmail: ${formData.email}%0ADate: ${formData.date}%0ATime: ${formData.time}%0AMessage: ${formData.message}`;
      window.open(`https://wa.me/8281959472?text=${whatsappMessage}`, '_blank');

      setStatus('success');
      setFormData({ name: '', email: '', date: '', time: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto w-full space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Book an <span className="gradient-text">Appointment</span>
          </h2>
          <p className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Schedule a consultation with our team to discuss your project.
          </p>
        </div>

        <div className="p-8 md:p-12 rounded-2xl bg-white/5 border border-white/10 tech-border">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="book-name" className="block text-sm font-medium text-white/80 flex items-center space-x-2">
                  <User className="w-4 h-4 text-blue-500" />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  id="book-name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="book-email" className="block text-sm font-medium text-white/80 flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-blue-500" />
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  id="book-email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="book-date" className="block text-sm font-medium text-white/80 flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span>Preferred Date</span>
                </label>
                <input
                  type="date"
                  id="book-date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="book-time" className="block text-sm font-medium text-white/80 flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span>Preferred Time</span>
                </label>
                <input
                  type="time"
                  id="book-time"
                  required
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="book-message" className="block text-sm font-medium text-white/80 flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-blue-500" />
                <span>Message</span>
              </label>
              <textarea
                id="book-message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                placeholder="Tell us what you'd like to discuss..."
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full px-8 py-4 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-all duration-300 flex items-center justify-center space-x-2 glow-blue disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? (
                <span>Processing...</span>
              ) : status === 'success' ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span>Appointment Requested!</span>
                </>
              ) : status === 'error' ? (
                <span>Error. Please try again.</span>
              ) : (
                <>
                  <Calendar className="w-5 h-5" />
                  <span>Confirm booking</span>
                </>
              )}
            </button>

            <p className="text-center text-sm text-white/40">
              You'll be redirected to WhatsApp to confirm your appointment
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
