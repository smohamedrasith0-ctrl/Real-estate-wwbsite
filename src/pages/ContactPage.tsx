import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageSquare } from 'lucide-react';
import { Settings } from '../types';

interface ContactPageProps {
  settings: Settings;
}

export const ContactPage: React.FC<ContactPageProps> = ({ settings }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Client Enquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });

      if (!res.ok) throw new Error('Failed to submit message');
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 bg-white text-stone-900">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-sky-600 tracking-[0.25em] uppercase">Private Concierge</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-900">Contact Headquarters</h1>
        <p className="text-stone-700 text-base sm:text-lg font-light leading-relaxed">
          Our global advisory team is available 24/7 to assist with private client acquisitions and estate management.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info & Hours */}
        <div className="space-y-8">
          <div className="p-8 bg-stone-50 border border-stone-200 rounded-2xl space-y-6 shadow-lg">
            <h3 className="font-serif text-2xl font-bold text-stone-900">Headquarters Details</h3>
            
            <div className="space-y-4 text-sm text-stone-700 font-medium">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-sky-500 shrink-0 mt-1" />
                <span>{settings?.address || '742 Evergreen Terrace, Penthouse Suite 400, Beverly Hills, CA 90210'}</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-sky-500 shrink-0" />
                <a href={`tel:${settings?.phone}`} className="hover:text-sky-600 transition-colors font-bold">
                  {settings?.phone || '+1 (800) 555-0199'}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <MessageSquare className="w-5 h-5 text-emerald-600 shrink-0" />
                <a href={`https://wa.me/${settings?.whatsapp || '18005550199'}`} target="_blank" rel="noreferrer" className="hover:text-sky-600 transition-colors font-bold">
                  WhatsApp Concierge Line
                </a>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-sky-500 shrink-0" />
                <a href={`mailto:${settings?.email}`} className="hover:text-sky-600 transition-colors font-bold">
                  {settings?.email || 'concierge@aurelia-estates.com'}
                </a>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-sky-500 shrink-0 mt-1" />
                <div>
                  <span className="font-bold block text-stone-900">Private Client Hours</span>
                  <span className="text-xs text-stone-500 font-light">Monday – Sunday: 24/7 Global Concierge Service</span>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="h-72 rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 shadow-lg relative">
            <iframe
              title="Office Location Map"
              className="w-full h-full border-0 opacity-80"
              loading="lazy"
              src="https://www.google.com/maps/embed/v1/place?key=&q=Beverly+Hills+CA"
            />
            <div className="absolute inset-0 bg-stone-900/10 pointer-events-none flex items-center justify-center">
              <span className="px-4 py-2 bg-white/90 text-sky-700 border border-sky-300 rounded-lg text-xs font-bold uppercase tracking-wider backdrop-blur shadow">
                Beverly Hills Global Headquarters
              </span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="p-8 bg-stone-50 border border-stone-200 rounded-2xl shadow-lg">
          <h3 className="font-serif text-2xl font-bold text-stone-900 mb-6">Send a Confidential Message</h3>

          {success ? (
            <div className="py-16 text-center space-y-4">
              <CheckCircle className="w-12 h-12 text-sky-500 mx-auto" />
              <h4 className="font-serif text-2xl font-bold text-stone-900">Enquiry Transmitted</h4>
              <p className="text-sm text-stone-600 max-w-sm mx-auto font-light">
                Thank you. A senior Aurelia private advisor has received your message and will respond within 2 hours.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="mt-4 px-6 py-3 bg-sky-500 text-white font-bold text-xs rounded-lg uppercase tracking-wider shadow"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg font-semibold">{error}</div>}

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="email@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Phone</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Message *</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Please detail your acquisition or advisory requirements..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg"
              >
                <span>{submitting ? 'Transmitting...' : 'Send Message'}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
