/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Check, AlertCircle } from 'lucide-react';
import { PageId, PricingPlan } from '../types';

interface PricingProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
  isDarkMode: boolean;
}

export default function Pricing({ onNavigate, onOpenConsultation, isDarkMode }: PricingProps) {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans: PricingPlan[] = [
    {
      id: 'starter',
      name: 'Starter',
      price: {
        monthly: '$299',
        annual: '$239'
      },
      description: 'Ideal for local businesses needing a fast, high-performance web presence.',
      features: [
        '1 Custom React Landing Page',
        'Mobile Responsive Layout',
        'Basic On-Page Technical SEO',
        'Google Search Console Registration',
        'WhatsApp Contact Trigger Button',
        '30 Days Technical Launch Support',
        'Self-Managed Host Deployment'
      ],
      ctaText: 'Choose Starter'
    },
    {
      id: 'professional',
      name: 'Professional',
      price: {
        monthly: '$599',
        annual: '$479'
      },
      description: 'Excellent for growing agencies and local brands needing extensive sections.',
      features: [
        'Up to 5 Custom React Pages',
        'Pixel-Perfect Copy & Custom Layouts',
        'Enhanced On-Page Technical SEO',
        'Lead-Capture Form to Email API Sync',
        'WhatsApp Auto-Responder API Webhook',
        '60 Days Launch Support & Maintenance',
        'Optimized Vercel/Cloud Deploy Setup',
        'Interactive Custom Blog Feed'
      ],
      isPopular: true,
      ctaText: 'Choose Professional'
    },
    {
      id: 'business',
      name: 'Business',
      price: {
        monthly: '$999',
        annual: '$799'
      },
      description: 'The ultimate headless solution for online shops wanting automated checkouts.',
      features: [
        'Headless E-commerce Storefront',
        'Unlimited Product Catalog Indexes',
        'WhatsApp Cart-Checkout Invoicing',
        'AI Product Recommendation Model',
        'Custom Banner Asset Synthesis (3/mo)',
        '90 Days Server Maintenance & Backups',
        'Fast Credit Card / MFS Gateway Integrations',
        'Customer Registration & Order Track Log'
      ],
      ctaText: 'Choose Business'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: {
        monthly: 'Custom',
        annual: 'Custom'
      },
      description: 'Bespoke systems for multi-tier enterprises requiring deep databases.',
      features: [
        'Bespoke System Infrastructure',
        'Full Database CRM Pipeline Integration',
        'Conversational Chatbot Trained on Docs',
        'Automated Bulk Newsletter Pipelines',
        'Personal Engineer SLA Support Channel',
        'Continuous Speed Auditing & Feature Mod',
        'High-Security Encryption protocols'
      ],
      ctaText: 'Contact Enterprise'
    }
  ];

  return (
    <div className="relative font-sans dark:text-slate-200 text-slate-800 pt-32 pb-24 overflow-hidden bg-transparent">
      {/* Spotlight */}
      {isDarkMode && (
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[130px] pointer-events-none" />
      )}

      <div className="container mx-auto px-6 max-w-7xl relative z-10 space-y-16">
        {/* ================= HEADER ================= */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest dark:text-cyan-400 text-cyan-600 font-bold dark:bg-cyan-950/40 bg-cyan-50 px-3 py-1 rounded-full border dark:border-cyan-850 border-cyan-100">
            Pricing Plans
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-tight">
            Predictable, Flat-Rate Pricing
          </h1>
          <p className="dark:text-slate-400 text-slate-600 text-sm md:text-base leading-relaxed">
            No sneaky hidden retainers or confusing agency pricing sheets. Select a flat-rate plan below to kickstart your growth project.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="flex items-center justify-center gap-3 pt-6">
            <span className={`text-xs font-mono font-bold ${!isAnnual ? 'dark:text-white text-slate-900' : 'text-slate-400'}`}>Monthly Flat</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-12 h-6 rounded-full dark:bg-slate-900 bg-slate-200 border dark:border-slate-700 border-slate-300 relative transition p-[2px] cursor-pointer"
            >
              <div
                className={`w-5 h-5 rounded-full bg-purple-500 transition-transform ${
                  isAnnual ? 'translate-x-6' : ''
                }`}
              />
            </button>
            <span className={`text-xs font-mono font-bold flex items-center gap-1 ${isAnnual ? 'dark:text-white text-slate-900' : 'text-slate-400'}`}>
              Annual Saving
              <span className="text-[10px] dark:bg-emerald-950/40 bg-emerald-50 dark:text-emerald-400 text-emerald-700 border dark:border-emerald-800/50 border-emerald-200 font-bold px-1.5 py-0.5 rounded-full">
                -20%
              </span>
            </span>
          </div>
        </div>

        {/* ================= PRICING CARDS GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`p-6 border rounded-2xl flex flex-col justify-between text-left relative transition duration-300 ${
                plan.isPopular
                  ? 'border-purple-500 dark:bg-slate-900/20 bg-white shadow-lg shadow-purple-500/5 scale-102 z-10'
                  : 'dark:bg-slate-900/15 bg-white dark:border-slate-850/80 border-slate-200 hover:dark:border-slate-800 hover:border-slate-300 shadow-sm hover:shadow-md'
              }`}
            >
              {plan.isPopular && (
                <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 text-[10px] font-mono font-bold uppercase text-white bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] px-3 py-0.5 rounded-full border border-purple-400 shadow-sm">
                  MOST POPULAR
                </span>
              )}
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-lg font-display font-bold dark:text-white text-slate-900">{plan.name}</h4>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl md:text-4xl font-display font-bold dark:text-white text-slate-900 tracking-tight">
                      {isAnnual ? plan.price.annual : plan.price.monthly}
                    </span>
                    {plan.price.monthly !== 'Custom' && (
                      <span className="text-xs text-slate-500 font-mono font-semibold">
                        {isAnnual ? '/billed annually' : '/flat'}
                      </span>
                    )}
                  </div>
                  <p className="dark:text-slate-400 text-slate-600 text-xs leading-relaxed min-h-[40px]">
                    {plan.description}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-3 pt-4 border-t dark:border-slate-800 border-slate-100">
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs">
                      <Check className="w-4.5 h-4.5 dark:text-cyan-400 text-cyan-600 shrink-0 mt-0.5" />
                      <span className="dark:text-slate-300 text-slate-650 leading-tight">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onOpenConsultation}
                className={`mt-8 w-full py-3.5 rounded-xl text-xs font-display font-bold tracking-wide transition cursor-pointer ${
                  plan.isPopular
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white shadow-lg shadow-purple-500/10 hover:brightness-110'
                    : 'dark:bg-slate-850 dark:hover:bg-slate-800 dark:text-slate-300 dark:border-slate-750 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-250 shadow-sm'
                }`}
              >
                {plan.ctaText}
              </button>
            </div>
          ))}
        </div>

        {/* ================= PRICING FAQS AND NOTES ================= */}
        <div className="dark:bg-slate-900/20 bg-slate-100/40 border dark:border-slate-900 border-slate-200 p-6 md:p-8 rounded-2xl max-w-3xl mx-auto text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full dark:bg-cyan-950/40 bg-cyan-50 border dark:border-cyan-850 border-cyan-200 flex items-center justify-center dark:text-cyan-400 text-cyan-600 shrink-0 shadow-sm">
              <AlertCircle className="w-5 h-5 animate-pulse" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-display font-bold dark:text-white text-slate-900">Do you accept flexible milestones?</h4>
              <p className="dark:text-slate-400 text-slate-600 text-xs leading-relaxed">
                Yes! We support splitting payments into 50% upfront and 50% on final launch after thorough sandbox verification checks. We accept credit cards, local BDT mobile banking channels (bKash/Nagad), and international wire.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 dark:bg-slate-800 bg-slate-200 dark:hover:bg-slate-750 hover:bg-slate-300 dark:text-white text-slate-800 rounded-lg text-xs font-bold shrink-0 transition shadow-sm cursor-pointer"
          >
            Ask Questions
          </button>
        </div>
      </div>
    </div>
  );
}
