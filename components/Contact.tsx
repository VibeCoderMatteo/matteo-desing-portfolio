import React, { useRef, useState } from 'react';
import { Translation } from '../types';
import { ArrowRight, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

interface ContactProps {
  content: Translation['contact'];
}

// TODO: Replace these with your actual EmailJS credentials
// EmailJS Configuration
const EMAILJS_SERVICE_ID = 'service_uv4kbzu';
const EMAILJS_TEMPLATE_ID = 'template_r6aexi4';
const EMAILJS_PUBLIC_KEY = 'ULd7iTdUhCXNE4Vtf';

const Contact: React.FC<ContactProps> = ({ content }) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);
    setStatus('idle');

    emailjs
      .sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      .then(
        (result) => {
          console.log(result.text);
          setLoading(false);
          setStatus('success');
          // Reset form after success
          if (formRef.current) formRef.current.reset();
          // Reset status after 5 seconds
          setTimeout(() => setStatus('idle'), 5000);
        },
        (error) => {
          console.log(error.text);
          setLoading(false);
          setStatus('error');
        }
      );
  };

  return (
    <section id="contact" className="py-24 bg-black relative overflow-hidden">
      {/* Glow effect at bottom right */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-red/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Text Side */}
          <div>
            <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tighter mb-6">
              {content.title.split(/(vision)/i).map((part, index) =>
                part.toLowerCase() === 'vision' ? (
                  <span key={index} className="text-brand-red">{part}</span>
                ) : (
                  <span key={index}>{part}</span>
                )
              )}
            </h2>
            <p className="text-brand-grey text-xl max-w-md">
              {content.subtitle}
            </p>

            <div className="mt-12 space-y-2">
              <a href="mailto:hello@matteo.design" className="block text-2xl text-white hover:text-brand-red transition-colors">hello@matteo.design</a>
              <p className="text-brand-grey">Neuwied, Germany</p>
            </div>
          </div>

          {/* Form Side */}
          <form ref={formRef} className="space-y-8" onSubmit={sendEmail}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <label className="text-xs font-bold text-brand-grey tracking-widest mb-2 block uppercase">{content.namePlaceholder}</label>
                <input
                  type="text"
                  name="user_name"
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-brand-red transition-colors"
                />
              </div>
              <div className="group">
                <label className="text-xs font-bold text-brand-grey tracking-widest mb-2 block uppercase">{content.emailPlaceholder}</label>
                <input
                  type="email"
                  name="user_email"
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-brand-red transition-colors"
                />
              </div>
            </div>

            <div className="group">
              <label className="text-xs font-bold text-brand-grey tracking-widest mb-2 block uppercase">{content.budgetPlaceholder}</label>
              <input
                type="text"
                name="user_budget"
                className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-brand-red transition-colors"
              />
            </div>

            <div className="group">
              <label className="text-xs font-bold text-brand-grey tracking-widest mb-2 block uppercase">{content.messagePlaceholder}</label>
              <textarea
                name="message"
                required
                rows={4}
                className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-brand-red transition-colors resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading || status === 'success'}
              className="group flex items-center gap-4 text-white font-bold text-lg hover:text-brand-red transition-colors mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="flex items-center gap-2">
                {loading ? 'Sending...' : (status === 'success' ? 'Message Sent!' : content.submitButton)}
              </span>

              <span className={`w-12 h-12 rounded-full border border-white/20 flex items-center justify-center transition-all ${loading ? 'border-brand-red' : 'group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-white'
                }`}>
                {loading ? (
                  <Loader2 size={20} className="animate-spin text-brand-red" />
                ) : status === 'success' ? (
                  <CheckCircle size={20} className="text-green-500" />
                ) : status === 'error' ? (
                  <AlertCircle size={20} className="text-red-500" />
                ) : (
                  <ArrowRight size={20} className="group-hover:-rotate-45 transition-transform" />
                )}
              </span>
            </button>

            {status === 'error' && (
              <p className="text-red-500 text-sm mt-2">Something went wrong. Please try again or email directly.</p>
            )}
            {status === 'success' && (
              <p className="text-green-500 text-sm mt-2">Thank you! I will get back to you soon.</p>
            )}
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;