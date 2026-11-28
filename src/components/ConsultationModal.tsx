'use client';

import React, { useState, useEffect } from 'react';
import { useConsultationModal } from '@/context/ConsultationContext';
import {
  X,
  CheckCircle2,
  Loader2,
  Phone,
  Mail,
  Clock,
  User,
  Building2,
  Briefcase,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

const SERVICES_OPTIONS = [
  'General Consultation',
  'Tax Planning',
  'Business Advisory',
  'Year End Accounts',
  'Taxation Services',
  'Bookkeeping',
  'VAT Returns',
  'Payroll',
];

export default function ConsultationModal() {
  const { isOpen, selectedService, closeModal } = useConsultationModal();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: selectedService || 'General Consultation',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Sync selectedService prop with state when modal opens
  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        service: selectedService || 'General Consultation',
      }));
      setSuccess(false);
      setErrorMsg('');
    }
  }, [isOpen, selectedService]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      // 1. Direct submission to FormSubmit from the browser (guaranteed delivery, no AWS datacenter IP block)
      const recipient = 'skusservices@gmail.com';
      let directDelivered = false;

      try {
        const directRes = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            Name: formData.name,
            Email: formData.email,
            Phone: formData.phone,
            Company: formData.company || 'N/A',
            Service: formData.service || 'General Consultation',
            Message: formData.message || 'N/A',
            _subject: `New Lead: ${formData.name} - ${formData.service || 'Consultation'} | SKS Accountax`,
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const directData = await directRes.json().catch(() => ({}));
        if (directData.success === 'true' || directData.success === true) {
          directDelivered = true;
        }
      } catch (clientErr) {
        console.warn('Direct client email attempt notice:', clientErr);
      }

      // 2. Fallback to server route if direct browser fetch didn't deliver (e.g. adblocker)
      let fallbackSuccess = false;
      let errorResponseMsg = '';
      if (!directDelivered) {
        try {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok && data.success) {
            fallbackSuccess = true;
          } else {
            errorResponseMsg = data.error;
          }
        } catch (serverErr) {
          console.warn('Backup server route attempt notice:', serverErr);
        }
      }

      if (directDelivered || fallbackSuccess) {
        setSuccess(true);
      } else {
        setErrorMsg(errorResponseMsg || 'Failed to submit. Please try again or call us directly at +44 7449 300369.');
      }
    } catch {
      setErrorMsg('Network error. Please call +44 7449 300369 or try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop with enhanced blur */}
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-md transition-opacity duration-300"
        onClick={closeModal}
      />

      {/* Modal Card with standard compact size and max height */}
      <div className="relative w-full max-w-lg my-auto max-h-[92vh] flex flex-col bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-slate-100 z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Decorative Top Accent Bar */}
        <div className="h-1 w-full bg-gradient-to-r from-[#154e9b] via-[#38bdf8] to-[#154e9b]" />

        {/* Header */}
        <div className="relative bg-gradient-to-br from-[#081423] via-[#0c2035] to-[#133c6e] text-white p-5 sm:p-6 overflow-hidden shrink-0">
          {/* Close Button - prominent, centered click area, z-50 */}
          <button
            type="button"
            onClick={closeModal}
            className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer z-50 border border-white/25 shadow-sm"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 stroke-[2.2] pointer-events-none" />
          </button>

          {/* Badge - without AI sparkle icon */}
          <div className="relative z-10 mb-2.5 pr-12">
            <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase bg-sky-400/15 text-sky-300 border border-sky-400/30">
              Free Discovery Call
            </span>
          </div>

          <h3 className="relative z-10 text-xl sm:text-2xl font-bold font-serif-heading text-white tracking-tight leading-snug pr-12">
            Book an Expert Consultation
          </h3>
          <p className="relative z-10 text-xs text-slate-300 mt-1 font-body leading-relaxed max-w-md">
            Speak directly with our senior chartered accountants &amp; tax advisors.
          </p>

          {/* 3 Trust Badges */}
          <div className="relative z-10 grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/10 text-[11px] text-slate-200 font-body">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span className="truncate">30-Min Free</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="truncate">100% Confidential</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span className="truncate">+44 7449 300369</span>
            </div>
          </div>
        </div>

        {/* Content Body - scrollable if viewport is small */}
        <div className="p-5 sm:p-6 bg-white overflow-y-auto">
          {success ? (
            <div className="py-8 text-center space-y-5 animate-in fade-in zoom-in-95 duration-300">
              <div className="relative w-20 h-20 mx-auto">
                <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl animate-pulse" />
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 font-heading">
                  Request Confirmed
                </span>
                <h4 className="text-2xl font-bold text-[#081423] font-serif-heading">
                  Thank You, {formData.name}!
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto font-body leading-relaxed">
                  Your consultation request has been received. One of our directors will review your requirements and reach out within 24 hours.
                </p>
              </div>

              {/* What happens next box */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 max-w-sm mx-auto text-left space-y-2 text-xs text-slate-700 font-body">
                <span className="font-bold text-[#081423] block text-[11px] uppercase tracking-wider">
                  What Happens Next:
                </span>
                <div className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#154e9b] text-white flex items-center justify-center text-[10px] shrink-0 mt-0.5">1</span>
                  <span>Review of your service: <strong>{formData.service}</strong></span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#154e9b] text-white flex items-center justify-center text-[10px] shrink-0 mt-0.5">2</span>
                  <span>Direct phone or calendar invite sent to <strong>{formData.email}</strong></span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-[#081423] hover:bg-[#154e9b] text-white text-xs font-semibold px-8 py-3 rounded-xl transition-all shadow-md font-body cursor-pointer"
                >
                  Back to Website
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-3.5">
              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                  <span className="text-red-500 font-bold text-sm">⚠</span>
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-[#081423] mb-1 font-body">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Smith"
                    className="w-full text-xs sm:text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 focus:bg-white focus:border-[#154e9b] focus:ring-4 focus:ring-[#154e9b]/10 focus:outline-none transition-all font-body text-slate-900 placeholder:text-slate-400 shadow-sm"
                  />
                </div>
              </div>

              {/* Email & Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#081423] mb-1 font-body">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full text-xs sm:text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 focus:bg-white focus:border-[#154e9b] focus:ring-4 focus:ring-[#154e9b]/10 focus:outline-none transition-all font-body text-slate-900 placeholder:text-slate-400 shadow-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#081423] mb-1 font-body">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+44 7449 300369"
                      className="w-full text-xs sm:text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 focus:bg-white focus:border-[#154e9b] focus:ring-4 focus:ring-[#154e9b]/10 focus:outline-none transition-all font-body text-slate-900 placeholder:text-slate-400 shadow-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Company & Service */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#081423] mb-1 font-body">
                    Company Name <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Acme Ltd"
                      className="w-full text-xs sm:text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 focus:bg-white focus:border-[#154e9b] focus:ring-4 focus:ring-[#154e9b]/10 focus:outline-none transition-all font-body text-slate-900 placeholder:text-slate-400 shadow-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#081423] mb-1 font-body">
                    Service Required
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full text-xs sm:text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 focus:bg-white focus:border-[#154e9b] focus:ring-4 focus:ring-[#154e9b]/10 focus:outline-none transition-all font-body text-slate-900 shadow-sm cursor-pointer"
                    >
                      {SERVICES_OPTIONS.map((svc) => (
                        <option key={svc} value={svc}>
                          {svc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-[#081423] mb-1 font-body">
                  How can we help? <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <div className="absolute top-2.5 left-3.5 pointer-events-none text-slate-400">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <textarea
                    name="message"
                    rows={2}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly tell us about your accounting or tax requirements..."
                    className="w-full text-xs sm:text-sm pl-10 pr-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 focus:bg-white focus:border-[#154e9b] focus:ring-4 focus:ring-[#154e9b]/10 focus:outline-none transition-all font-body text-slate-900 placeholder:text-slate-400 resize-none shadow-sm"
                  />
                </div>
              </div>

              {/* Premium Gradient Submit Button */}
              <div className="pt-1.5">
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#081423] via-[#154e9b] to-[#081423] hover:from-[#0d223a] hover:via-[#195bb5] hover:to-[#0d223a] text-white text-xs sm:text-sm font-bold py-3 px-6 shadow-md shadow-blue-950/20 hover:shadow-lg hover:shadow-blue-900/30 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 font-heading cursor-pointer disabled:opacity-70 disabled:pointer-events-none"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-sky-300" />
                      <span>Submitting Your Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm &amp; Book Free Consultation</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </>
                  )}
                </button>
              </div>

              {/* Bottom Guarantee */}
              <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-slate-400 font-body">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Zero obligation. 100% confidential. No spam guarantee.</span>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
