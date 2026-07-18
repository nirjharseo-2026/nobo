/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  Code,
  LineChart,
  Cpu,
  Sparkles,
} from 'lucide-react';
import { PageId } from '../types';

interface ServicesProps {
  onNavigate: (page: PageId) => void;
  onOpenAudit: () => void;
  onOpenConsultation: () => void;
  isDarkMode: boolean;
}

export default function Services({ onNavigate, onOpenAudit, onOpenConsultation, isDarkMode }: ServicesProps) {
  // Detailed database mapping the technical outputs
  const serviceCategories = [
    {
      title: 'AI Website Development',
      description: 'Modern, high-performance websites optimized for Google indexing, speed performance benchmarks, and maximum lead-generation rate.',
      icon: Code,
      accent: 'dark:text-purple-400 text-purple-600',
      iconBg: 'dark:bg-purple-950/40 bg-purple-50 border-purple-200 dark:border-purple-800/50',
      bgGlow: 'bg-purple-600/5',
      items: [
        { name: 'Landing Pages', desc: 'Single-page layouts optimized for marketing campaigns, high conversion ratios, and speed.' },
        { name: 'Corporate Websites', desc: 'Secure, brand-focused multipage solutions for businesses, medical practices, and agencies.' },
        { name: 'Portfolio Websites', desc: 'Stunning digital resumes, visual cases, and custom galleries for creators and specialists.' },
        { name: 'Business Websites', desc: 'Interactive local service pages for gyms, realtors, salons, and consultancies.' },
        { name: 'Restaurant Websites', desc: 'Integrated reservation logs, digital menus, location grids, and fast checkout options.' },
        { name: 'School & Education Portals', desc: 'Custom directories, syllabi portals, class databases, and registration forms.' },
        { name: 'E-commerce Storefronts', desc: 'Headless storefront architectures with secure payment gateways and automatic invoices.' },
        { name: 'Website Redesigns', desc: 'Updating stale layouts with speed optimization, schema headers, and premium UI tokens.' },
        { name: 'Maintenance & Backups', desc: 'Continuous hosting checks, automated cloud backups, security tuning, and fast support.' }
      ]
    },
    {
      title: 'AI Digital Marketing',
      description: 'Automated content pipelines and paid acquisition funnels designed to target high-intent local and global buyers.',
      icon: LineChart,
      accent: 'dark:text-cyan-400 text-cyan-600',
      iconBg: 'dark:bg-cyan-950/40 bg-cyan-50 border-cyan-200 dark:border-cyan-800/50',
      bgGlow: 'bg-cyan-500/5',
      items: [
        { name: 'Social Media Management', desc: 'Continuous optimization of Facebook, Instagram, and LinkedIn brand nodes.' },
        { name: 'Content Creation', desc: 'AI-assisted, human-curated editorial copy, landing descriptions, and ad scripts.' },
        { name: 'AI Graphic Design', desc: 'Stunning social graphics, micro-banners, and product visual vectors engineered with AI.' },
        { name: 'Strategic Content Calendars', desc: 'Scheduled quarterly posting funnels aligned with peak consumer buyer trends.' },
        { name: 'Facebook Ad Campaigns', desc: 'Precise micro-targeting across Dhaka, Chittagong, and overseas demographics.' },
        { name: 'Instagram Marketing', desc: 'Visual campaigns, Reels, and interactive story workflows to maximize organic brand reach.' },
        { name: 'Active Lead Generation', desc: 'High-intent lead funnels, questionnaire sheets, and immediate sales queues.' },
        { name: 'Real-time Analytics', desc: 'ROAS calculations, CTR monitoring, and audience interest density dashboards.' }
      ]
    },
    {
      title: 'AI Business Automation',
      description: 'Erase repetitive operational work. Connect smart bots and CRM systems to handle volume tasks automatically.',
      icon: Cpu,
      accent: 'dark:text-indigo-400 text-indigo-600',
      iconBg: 'dark:bg-indigo-950/40 bg-indigo-50 border-indigo-200 dark:border-indigo-800/50',
      bgGlow: 'bg-indigo-600/5',
      items: [
        { name: 'Conversational AI Chatbots', desc: 'Deploying smart 24/7 client bots answering catalog queries and booking meetings.' },
        { name: 'WhatsApp Business Automation', desc: 'Triggering catalog invoices, cart confirmations, and order updates on WhatsApp.' },
        { name: 'Email Marketing Automation', desc: 'Dynamic nurture campaigns, welcome segments, and automated checkout nudges.' },
        { name: 'Interactive CRM Integrations', desc: 'Auto-syncing web leads to Salesforce, HubSpot, or spreadsheet trackers instantly.' }
      ]
    }
  ];

  return (
    <div className="relative font-sans dark:text-slate-200 text-slate-800 pt-32 pb-24 overflow-hidden bg-transparent">
      {/* Glow panels */}
      {isDarkMode && (
        <>
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
        </>
      )}

      <div className="container mx-auto px-6 max-w-7xl relative z-10 space-y-24">
        {/* ================= PAGE HEADER ================= */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest dark:text-cyan-400 text-cyan-600 font-bold dark:bg-cyan-950/40 bg-cyan-50 px-3 py-1 rounded-full border dark:border-cyan-850 border-cyan-100">
            Nobodigonto Services
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-tight">
            Custom-Built AI Solutions
          </h1>
          <p className="dark:text-slate-400 text-slate-600 text-sm md:text-base leading-relaxed">
            We don't believe in generic off-the-shelf software. We write clean, high-performance web products and configure smart automations that solve real, localized business struggles.
          </p>
        </div>

        {/* ================= SERVICE CATEGORIES ================= */}
        <div className="space-y-16">
          {serviceCategories.map((category, catIdx) => {
            const Icon = category.icon;
            return (
              <div
                key={catIdx}
                className="dark:bg-slate-900/15 bg-white border dark:border-slate-850/80 border-slate-200 p-8 md:p-12 rounded-3xl relative overflow-hidden text-left space-y-8 shadow-sm hover:shadow-md transition duration-300"
              >
                {/* Accent glow blur */}
                {isDarkMode && (
                  <div className={`absolute top-0 right-0 w-64 h-64 ${category.bgGlow} rounded-full blur-[100px] pointer-events-none`} />
                )}

                {/* Header within category */}
                <div className="flex items-center gap-4 border-b dark:border-slate-800 border-slate-100 pb-6 max-w-3xl">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${category.iconBg} ${category.accent}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-display font-bold dark:text-white text-slate-900 tracking-tight">
                      {category.title}
                    </h2>
                    <p className="dark:text-slate-400 text-slate-600 text-sm mt-1 max-w-2xl leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Sub-items grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                  {category.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="p-5 dark:bg-slate-950/40 bg-slate-50 border dark:border-slate-850/60 border-slate-150 hover:dark:border-slate-800 hover:border-slate-250 rounded-xl space-y-2 hover:dark:bg-slate-950 hover:bg-slate-100/80 transition duration-200"
                    >
                      <h3 className="text-sm font-display font-bold dark:text-white text-slate-900 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                        {item.name}
                      </h3>
                      <p className="dark:text-slate-450 text-slate-600 text-xs leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= CLOSING QUICK AUDIT CTA ================= */}
        <div className="p-8 md:p-12 dark:bg-slate-900/20 bg-slate-100/40 border dark:border-slate-900 border-slate-200/80 rounded-3xl max-w-4xl mx-auto text-center space-y-6 relative overflow-hidden">
          {isDarkMode && (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.03),transparent_60%)] pointer-events-none" />
          )}
          <h3 className="text-2xl md:text-3xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-tight">
            Not Sure Which Solution Fits Your Brand?
          </h3>
          <p className="dark:text-slate-350 text-slate-650 text-sm max-w-2xl mx-auto leading-relaxed">
            Run a live AI diagnostic scan of your website, or let our senior engineers examine your current business operations and design a custom, low-overhead blueprint.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={onOpenAudit}
              className="px-6 py-3.5 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] hover:brightness-110 text-white font-display font-bold text-xs tracking-wider rounded-xl shadow-lg shadow-purple-500/20 cursor-pointer"
            >
              Run Instant Web Audit
            </button>
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3.5 dark:bg-white/5 bg-slate-200 border dark:border-white/10 border-slate-300 dark:text-white text-slate-800 font-display font-bold text-xs tracking-wider rounded-xl hover:dark:bg-white/10 hover:bg-slate-350 transition cursor-pointer"
            >
              Book 1-on-1 Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
