/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
} from 'lucide-react';
import { PageId } from '../types';

interface ContactProps {
  onNavigate: (page: PageId) => void;
  isDarkMode: boolean;
}

export default function Contact({ onNavigate, isDarkMode }: ContactProps) {
  // Form submission state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: 'E-commerce / Retail',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit message. Please try again later.');
      }

      setIsSubmitted(true);
    } catch (err: any) {
      setSubmitError(err?.message || 'A network error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      businessType: 'E-commerce / Retail',
      message: ''
    });
  };

  return (
    <div className="relative font-sans dark:text-slate-200 text-slate-800 pt-32 pb-24 overflow-hidden bg-transparent">
      {/* Background glowing highlights */}
      {isDarkMode && (
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
      )}

      <div className="container mx-auto px-6 max-w-6xl relative z-10 space-y-16">
        {/* ================= HEADER ================= */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest dark:text-purple-400 text-purple-600 font-bold dark:bg-purple-950/40 bg-purple-50 px-3 py-1 rounded-full border dark:border-purple-850 border-purple-100">
            Contact Us
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-tight">
            Initiate Your Horizon Project
          </h1>
          <p className="dark:text-slate-400 text-slate-600 text-sm md:text-base leading-relaxed">
            Have a question about our pricing, timelines, or technical stack? Submit your business parameters below and our senior leads will respond within 12 hours.
          </p>
        </div>

        {/* ================= CONTACT PANEL LAYOUT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left contact info cards */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-6 text-left">
              <h2 className="text-2xl font-display font-bold dark:text-white text-slate-900 tracking-tight">
                Contact Parameters
              </h2>
              <p className="dark:text-slate-400 text-slate-600 text-xs md:text-sm leading-relaxed">
                We support growing small brands globally. Our physical office operates out of Dhaka, Bangladesh.
              </p>

              {/* Information nodes */}
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 dark:bg-slate-900/15 bg-white border dark:border-slate-850/80 border-slate-200 rounded-xl shadow-sm">
                  <div className="w-10 h-10 rounded-lg dark:bg-purple-500/10 bg-purple-50 border dark:border-purple-500/30 border-purple-200 flex items-center justify-center dark:text-purple-400 text-purple-600 shrink-0 shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono dark:text-slate-500 text-slate-500 uppercase tracking-widest font-bold mb-1">
                      EMAIL DISPATCH
                    </h4>
                    <a href="mailto:nirjhar.seo@gmail.com" className="text-sm font-bold dark:text-white text-slate-900 hover:text-purple-600 dark:hover:text-purple-300 transition">
                      nirjhar.seo@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 dark:bg-slate-900/15 bg-white border dark:border-slate-850/80 border-slate-200 rounded-xl shadow-sm">
                  <div className="w-10 h-10 rounded-lg dark:bg-cyan-500/10 bg-cyan-50 border dark:border-cyan-500/30 border-cyan-200 flex items-center justify-center dark:text-cyan-400 text-cyan-600 shrink-0 shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono dark:text-slate-500 text-slate-500 uppercase tracking-widest font-bold mb-1">
                      WHATSAPP CALLS
                    </h4>
                    <a href="https://wa.me/8801700000000" className="text-sm font-bold dark:text-white text-slate-900 hover:text-cyan-600 dark:hover:text-cyan-300 transition">
                      +880 1700-000000
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 dark:bg-slate-900/15 bg-white border dark:border-slate-850/80 border-slate-200 rounded-xl shadow-sm">
                  <div className="w-10 h-10 rounded-lg dark:bg-indigo-500/10 bg-indigo-50 border dark:border-indigo-500/30 border-indigo-200 flex items-center justify-center dark:text-indigo-400 text-indigo-600 shrink-0 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono dark:text-slate-500 text-slate-500 uppercase tracking-widest font-bold mb-1">
                      PHYSICAL COORDINATES
                    </h4>
                    <p className="text-sm font-bold dark:text-white text-slate-900 leading-relaxed">
                      Nobodigonto Tower, Gulshan-2, Dhaka 1212, Bangladesh
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated google map location placeholder */}
            <div className="rounded-2xl border dark:border-slate-900 border-slate-200 overflow-hidden aspect-video dark:bg-slate-950 bg-slate-50 relative flex items-center justify-center p-6 text-center shadow-sm">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.03),transparent_60%)] pointer-events-none" />
              <div className="space-y-2 relative z-10">
                <MapPin className="w-8 h-8 dark:text-cyan-400 text-cyan-600 mx-auto animate-bounce" />
                <h4 className="text-xs font-mono font-bold dark:text-white text-slate-900 uppercase tracking-wider">Gulshan-2 Node Dhaka</h4>
                <p className="text-[10px] dark:text-slate-500 text-slate-600 max-w-xs mx-auto">
                  Interactive API coordinates registered. Open sandbox map widget on mobile touch.
                </p>
              </div>
            </div>
          </div>

          {/* Right contact form */}
          <div className="lg:col-span-7 dark:bg-slate-900/15 bg-white border dark:border-slate-850/80 border-slate-200 rounded-3xl p-6 md:p-8 text-left space-y-6 shadow-sm">
            <div className="space-y-1 pb-4 border-b dark:border-slate-850 border-slate-100">
              <h3 className="text-2xl font-display font-bold dark:text-white text-slate-900 tracking-tight flex items-center gap-2">
                Project Intake Form
              </h3>
              <p className="dark:text-slate-450 text-slate-600 text-xs leading-relaxed">
                Fill out your parameters to secure high-converting digital setups.
              </p>
            </div>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono font-bold dark:text-slate-500 text-slate-500 uppercase tracking-wider mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Salman Rahman"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full dark:bg-slate-950 bg-slate-50 border dark:border-slate-850 border-slate-200 focus:border-purple-500 rounded-xl py-3 px-4 dark:text-white text-slate-900 text-xs md:text-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-500 transition shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-bold dark:text-slate-500 text-slate-500 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g., founder@mybrand.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full dark:bg-slate-950 bg-slate-50 border dark:border-slate-850 border-slate-200 focus:border-purple-500 rounded-xl py-3 px-4 dark:text-white text-slate-900 text-xs md:text-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-500 transition shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono font-bold dark:text-slate-500 text-slate-500 uppercase tracking-wider mb-1.5">
                      Phone Number / WhatsApp
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., +880 1711-223344"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full dark:bg-slate-950 bg-slate-50 border dark:border-slate-850 border-slate-200 focus:border-purple-500 rounded-xl py-3 px-4 dark:text-white text-slate-900 text-xs md:text-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-500 transition shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-bold dark:text-slate-500 text-slate-500 uppercase tracking-wider mb-1.5">
                      Business Category
                    </label>
                    <select
                      value={formData.businessType}
                      onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      className="w-full dark:bg-slate-950 bg-slate-50 border dark:border-slate-850 border-slate-200 focus:border-purple-500 rounded-xl py-3 px-4 dark:text-white text-slate-900 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-purple-500 transition shadow-sm cursor-pointer"
                    >
                      <option>E-commerce / Retail</option>
                      <option>Professional Agency Services</option>
                      <option>Tech & SaaS Startups</option>
                      <option>Local Restaurant / Gym / Salon</option>
                      <option>Healthcare Center</option>
                      <option>Real Estate / Builder</option>
                      <option>Other Service Focus</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold dark:text-slate-500 text-slate-500 uppercase tracking-wider mb-1.5">
                    Describe Your Requirements
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your design, timeline constraints, or chatbot webhook desires..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full dark:bg-slate-950 bg-slate-50 border dark:border-slate-850 border-slate-200 focus:border-purple-500 rounded-xl py-3 px-4 dark:text-white text-slate-900 text-xs md:text-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-500 transition resize-none shadow-sm"
                  />
                </div>

                {submitError && (
                  <div className="p-3 dark:bg-red-950/40 bg-red-50 border dark:border-red-800/50 border-red-200 text-red-600 dark:text-red-400 text-xs rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white font-display font-bold text-xs tracking-wider py-4 px-4 rounded-xl shadow-md shadow-purple-500/10 flex items-center justify-center gap-2 cursor-pointer transition hover:brightness-110"
                  id="submit-contact"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Disburse Request Message
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="py-12 flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full dark:bg-emerald-500/10 bg-emerald-50 border dark:border-emerald-500/20 border-emerald-200 flex items-center justify-center text-emerald-500 mx-auto shadow-sm">
                  <CheckCircle className="w-8 h-8 animate-pulse" />
                </div>
                <div className="space-y-1.5 max-w-md">
                  <h4 className="text-xl font-display font-bold dark:text-white text-slate-900 tracking-tight">Intake Successful!</h4>
                  <p className="dark:text-slate-400 text-slate-650 text-xs md:text-sm leading-relaxed">
                    Thank you, <strong className="dark:text-white text-slate-950">{formData.name}</strong>. Your parameters are registered securely. Our technical strategy leads will draft a mock sitemap and contact you at <strong className="dark:text-white text-slate-950">{formData.email}</strong> within 12 hours.
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="px-5 py-2.5 dark:bg-slate-800 bg-slate-100 dark:hover:bg-slate-750 hover:bg-slate-200 dark:text-slate-300 text-slate-600 rounded-lg text-xs font-bold transition shadow-sm cursor-pointer border dark:border-transparent border-slate-200"
                >
                  Send another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AlertCircle(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" x2="12" y1="8" y2="12" />
      <line x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  );
}
