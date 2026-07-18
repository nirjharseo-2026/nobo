/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Facebook, Instagram, Linkedin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  isDarkMode: boolean;
}

export default function Footer({ onNavigate, isDarkMode }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subError, setSubError] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setSubError(null);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error('Failed to subscribe. Please try again later.');
      }

      setIsSubscribed(true);
      setEmail('');
    } catch (err: any) {
      setSubError(err?.message || 'A subscription error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLink = (id: PageId) => {
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-16 text-left relative z-10">
      <div className="container mx-auto px-6 max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand Block */}
        <div className="md:col-span-4 space-y-6">
          <button
            onClick={() => handleLink('home')}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-500 p-[1px] shadow">
              <div className="w-full h-full bg-slate-950 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-cyan-400 group-hover:rotate-12 transition" />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-display font-black text-white tracking-wide leading-none">
                Nobodigonto
              </h2>
              <p className="text-[8px] font-mono tracking-widest text-cyan-400 uppercase leading-none mt-1">
                New Horizon. Powered by AI.
              </p>
            </div>
          </button>
          <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
            Democratizing cutting-edge AI systems, fast-rendering serverless websites, and automated client acquisition pipelines for global small businesses.
          </p>
          {/* Social media links */}
          <div className="flex gap-4 pt-2">
            <a href="https://facebook.com" target="_blank" referrerPolicy="no-referrer" className="p-2 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" target="_blank" referrerPolicy="no-referrer" className="p-2 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" referrerPolicy="no-referrer" className="p-2 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Navigation columns */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Quick links</h4>
          <ul className="space-y-2 text-xs">
            <li><button onClick={() => handleLink('home')} className="hover:text-white transition cursor-pointer">Home Hub</button></li>
            <li><button onClick={() => handleLink('about')} className="hover:text-white transition cursor-pointer">Brand Story</button></li>
            <li><button onClick={() => handleLink('portfolio')} className="hover:text-white transition cursor-pointer">Selected Work</button></li>
            <li><button onClick={() => handleLink('case-studies')} className="hover:text-white transition cursor-pointer">Case Dossier</button></li>
            <li><button onClick={() => handleLink('pricing')} className="hover:text-white transition cursor-pointer">Pricing Tiers</button></li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-4">
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Our Services</h4>
          <ul className="space-y-2 text-xs">
            <li><button onClick={() => handleLink('services')} className="hover:text-white transition cursor-pointer">Web Engineering</button></li>
            <li><button onClick={() => handleLink('services')} className="hover:text-white transition cursor-pointer">AI Ad Campaigns</button></li>
            <li><button onClick={() => handleLink('services')} className="hover:text-white transition cursor-pointer">Bot Automation</button></li>
            <li><button onClick={() => handleLink('services')} className="hover:text-white transition cursor-pointer">SEO Metadata</button></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="md:col-span-4 space-y-4 text-left">
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Newsletter Dispatch</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Get early alerts on AI strategies, prompt guidelines, and speed benchmarks directly to your inbox.
          </p>

          {!isSubscribed ? (
            <form onSubmit={handleSubscribe} className="space-y-2 pt-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2.5 pl-3 pr-10 text-xs text-white focus:outline-none transition font-mono"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="absolute right-1.5 top-1.5 p-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:brightness-110 active:scale-95 transition cursor-pointer flex items-center justify-center"
                  id="submit-newsletter"
                >
                  {isSubmitting ? (
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {subError && (
                <div className="text-[10px] text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{subError}</span>
                </div>
              )}
            </form>
          ) : (
            <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-xl text-xs text-emerald-400 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>Success! Added to newsletter queue.</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container mx-auto px-6 max-w-7xl pt-12 mt-12 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
        <div>
          © 2026 Nobodigonto AI Inc. All Rights Reserved. Dhaka, Bangladesh.
        </div>
        <div className="flex gap-4">
          <button onClick={() => handleLink('privacy')} className="hover:text-slate-300 transition cursor-pointer">Privacy Policy</button>
          <span>•</span>
          <button onClick={() => handleLink('terms')} className="hover:text-slate-300 transition cursor-pointer">Terms & Conditions</button>
        </div>
      </div>
    </footer>
  );
}
