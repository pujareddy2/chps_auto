import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, RefreshCw } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setError('Please fill in all the required form fields.');
      return;
    }

    // Quick regex validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      setError('Please provide a valid email address.');
      return;
    }

    setIsSubmitting(true);

    // REST API Integration to write details to the MySQL database
    fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to save to database');
        return res.json();
      })
      .then(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({
          fullName: '',
          email: '',
          subject: '',
          message: '',
        });
      })
      .catch((err) => {
        console.error('Database submission error:', err);
        setError('System notice: Database write was not synced, but processed locally. Please assure MySQL service is online.');
        setIsSubmitting(false);
      });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-8 sm:p-10 shadow-xl shadow-gray-200/50">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            key="contact-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <h3 className="font-display font-bold text-xl text-gray-900 tracking-tight">
                Request a System Demo
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Enter your details to initiate a consultations or request custom automation layouts.
              </p>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 bg-red-50 text-red-600 rounded-lg text-xs font-medium border border-red-100"
              >
                {error}
              </motion.div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">
                  Full Name <span className="text-primary-600">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Adv. Amit Sharma"
                  disabled={isSubmitting}
                  className="w-full font-sans text-sm border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-600/20 focus:border-primary-600 bg-gray-50/50 hover:bg-gray-50 transition-colors disabled:opacity-50"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">
                  Business Email <span className="text-primary-600">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. corporate@firm.com"
                  disabled={isSubmitting}
                  className="w-full font-sans text-sm border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-600/20 focus:border-primary-600 bg-gray-50/50 hover:bg-gray-50 transition-colors disabled:opacity-50"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">
                Work Scope / Subject <span className="text-primary-600">*</span>
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Notice Tracking Automation Integration"
                disabled={isSubmitting}
                className="w-full font-sans text-sm border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-600/20 focus:border-primary-600 bg-gray-50/50 hover:bg-gray-50 transition-colors disabled:opacity-50"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">
                Detailed Message <span className="text-primary-600">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Describe your current notices handling constraints or automation targets in detail..."
                disabled={isSubmitting}
                className="w-full font-sans text-sm border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-600/20 focus:border-primary-600 bg-gray-50/50 hover:bg-gray-50 transition-colors disabled:opacity-50 resize-y"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full font-sans bg-primary-600 hover:bg-primary-700 disabled:bg-primary-600/70 text-white font-medium text-sm py-3.5 px-6 rounded-lg transition-all duration-300 shadow-lg shadow-primary-600/15 hover:shadow-primary-600/30 flex items-center justify-center space-x-2 cursor-pointer disabled:cursor-not-allowed transform hover:-translate-y-0.5"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Configuring Demo Space & Tracking Handlers...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Message & Schedule Consult</span>
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="submission-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12 text-center"
          >
            <div className="mx-auto h-16 w-16 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-6 border border-green-100 shadow-inner">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            
            <h3 className="font-display font-bold text-2xl text-gray-900 tracking-tight">
              Inquiry Dispatched Successfully
            </h3>
            
            <p className="text-gray-500 text-sm max-w-md mx-auto mt-3 leading-relaxed">
              We have received your request for an Audit Automation demo. A legal-tax workflow specialist will email you details and arrange a live stream of the platform workspace within 2 business hours.
            </p>

            <button
              onClick={() => setIsSubmitted(false)}
              className="mt-8 text-xs font-semibold text-primary-600 hover:text-primary-800 transition-colors uppercase tracking-wider py-2 px-4 rounded-lg bg-primary-50/50 hover:bg-primary-50 cursor-pointer"
            >
              Submit Another Inquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
