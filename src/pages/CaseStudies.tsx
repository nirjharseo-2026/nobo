/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Check, FileText } from 'lucide-react';
import { PageId } from '../types';

interface CaseStudiesProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
  isDarkMode: boolean;
}

export default function CaseStudies({ onNavigate, onOpenConsultation, isDarkMode }: CaseStudiesProps) {
  const [activeCase, setActiveCase] = useState<number>(0);

  const cases = [
    {
      client: 'GreenLife Agro Ltd',
      title: 'Scaling Local Agritech Sales by 145%',
      subtitle: 'How a custom headless React e-commerce shop overcame connection lag and manual invoicing constraints.',
      category: 'Web Development & Chatbot Integration',
      metric: '145% Traffic Boost',
      stats: [
        { l: 'Loading Speed', v: '1.1s (was 5.8s)' },
        { l: 'Abandoned Carts', v: '-42%' },
        { l: 'Direct Profit Margin', v: '+24%' }
      ],
      challenge: 'GreenLife Agro struggled with a generic e-commerce setup. Because their customer base resides largely in rural agricultural zones in Bangladesh, users experienced severe network delays when trying to render heavy Shopify stylesheets on 3G cellular connections. Additionally, manual order tracking and billing led to excessive back-and-forth communication.',
      strategy: [
        'Built a custom headless, serverless React storefront that pre-renders static HTML and loads instantly on weak connections.',
        'Structured a lightweight automated WhatsApp API webhook. Immediately on pressing "Buy", the customer receives a WhatsApp billing confirmation containing automated payment links.',
        'Engineered an offline-first local cache indexing inventory locally, minimizing database query overheads.'
      ],
      results: [
        'Average page weight decreased by 85%, ensuring sub-1.5 second loading metrics on weak mobile connections.',
        'Customer checkouts increased by 42% because checkout and cart tracking are fully handled on WhatsApp.',
        'GreenLife Agro now handles over 800 daily orders automatically, completely removing human dispatch errors.'
      ],
      img: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80'
    },
    {
      client: 'Dacca Real Estate',
      title: 'Automating Weekend Leads with Conversational AI',
      subtitle: 'Securing $250k+ in real estate bookings through structured 24/7 Gemini chatbot responses.',
      category: 'AI Chatbot & Workflow Automation',
      metric: '91% Inquiries Managed',
      stats: [
        { l: 'Average Response Time', v: '3s (was 4h)' },
        { l: 'Lead Volume', v: '+65% MoM' },
        { l: 'Qualified Bookings', v: '40+/week' }
      ],
      challenge: 'Real estate sales are highly dependent on response times. Dacca Real Estate was losing 35% of high-intent weekend and evening property inquiries because internal customer service agents were offline. Leads would submit contact forms and move on to competitor sites before agents could review details on Monday.',
      strategy: [
        'Programmed a conversational agent utilizing Gemini 3.5 Flash server-side endpoints, trained on property catalogs and location specifics.',
        'Wired a Twilio WhatsApp and Web gateway. If a user asks about price, size, or maps, the AI responds instantly and shares custom visual PDF brochures.',
        'Configured a smart scheduler that syncs qualified buyers directly to the sales teams calendar for physically visiting properties.'
      ],
      results: [
        'Real-time response times dropped to 3 seconds, boosting initial buyer engagement levels.',
        'Weekend lead capture increased by 65% since clients are guided through full property questionnaires.',
        'Secured over 40 physical property visits every week entirely driven by self-booking AI logic.'
      ],
      img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'
    },
    {
      client: 'Amar Fashion BD',
      title: 'Slashing Graphic Design Retail Costs by 60%',
      subtitle: 'Using Gemini Image Gen to dynamically synthesize micro-banners and local Facebook campaigns.',
      category: 'AI Marketing & Graphic Synthesis',
      metric: '60% Retainer Cost Cut',
      stats: [
        { l: 'Design Turnaround', v: '2 hours (was 4 days)' },
        { l: 'Facebook ROAS', v: '4.8x (was 2.1x)' },
        { l: 'Campaign Output', v: '150+ ads/month' }
      ],
      challenge: 'Amar Fashion BD launches clothing collections weekly. Traditional graphic design processes required hiring external artists, negotiating ad copy, and waiting days for simple social banners, resulting in high monthly agency retainers and missed marketing opportunities.',
      strategy: [
        'Created a cloud-based brand asset automation pipeline utilizing Gemini Image Generation API models.',
        'Programmed prompt parameters that lock consistent brand guidelines (font size, logo positioning, and color schemes).',
        'Built an AI campaign manager that automatically synthesizes English and Bengali copy variants and tracks daily ad CTR metrics.'
      ],
      results: [
        'Marketing banner production times decreased from 4 days to 2 hours.',
        'Amar Fashion cut external marketing agency fees by 60%, reinvesting those savings directly into ad budget.',
        'Facebook ad ROAS skyrocketed to an average of 4.8x due to hyper-localized copy variants.'
      ],
      img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="relative font-sans dark:text-slate-200 text-slate-800 pt-32 pb-24 overflow-hidden bg-transparent">
      {/* Glow spot */}
      {isDarkMode && (
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[130px] pointer-events-none" />
      )}

      <div className="container mx-auto px-6 max-w-6xl relative z-10 space-y-16">
        {/* ================= HEADER ================= */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest dark:text-cyan-400 text-cyan-600 font-bold dark:bg-cyan-950/40 bg-cyan-50 px-3 py-1 rounded-full border dark:border-cyan-850 border-cyan-100">
            Case Studies
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-tight">
            Proof in Deployed Production
          </h1>
          <p className="dark:text-slate-400 text-slate-600 text-sm md:text-base leading-relaxed">
            We don't deal in empty theoretical hype. We build robust systems that yield measurable growth for our partners. Explore our deep case studies.
          </p>
        </div>

        {/* ================= CASE SELECTOR TABS ================= */}
        <div className="flex flex-wrap justify-center gap-4">
          {cases.map((c, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCase(idx)}
              className={`px-6 py-3 rounded-xl text-xs font-mono uppercase tracking-wider transition border cursor-pointer ${
                activeCase === idx
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white border-transparent font-bold shadow-md shadow-purple-500/10'
                  : 'dark:bg-slate-900 bg-white dark:border-slate-800 border-slate-200 dark:text-slate-400 text-slate-600 hover:dark:text-white hover:text-slate-900'
              }`}
            >
              {c.client}
            </button>
          ))}
        </div>

        {/* ================= MAJOR ACTIVE CASE STUDY BOX ================= */}
        <div className="dark:bg-slate-900/15 bg-white border dark:border-slate-850/80 border-slate-200 rounded-3xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left relative overflow-hidden shadow-sm hover:shadow-md transition duration-350">
          {isDarkMode && (
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />
          )}

          {/* Left Case Info */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <div className="text-xs font-mono dark:text-cyan-400 text-cyan-600 uppercase tracking-widest flex items-center gap-2 font-bold">
                <Sparkles className="w-4 h-4 animate-pulse" />
                {cases[activeCase].category}
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-tight">
                {cases[activeCase].title}
              </h2>
              <p className="dark:text-slate-300 text-slate-600 text-sm italic leading-relaxed">
                "{cases[activeCase].subtitle}"
              </p>
            </div>

            {/* Stats list */}
            <div className="grid grid-cols-3 gap-4 border-y dark:border-slate-800/80 border-slate-150 py-6 text-center">
              {cases[activeCase].stats.map((st, sIdx) => (
                <div key={sIdx} className="space-y-1">
                  <div className="text-xl md:text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#06B6D4]">
                    {st.v}
                  </div>
                  <div className="text-[10px] font-mono dark:text-slate-550 text-slate-500 uppercase tracking-wider leading-none">
                    {st.l}
                  </div>
                </div>
              ))}
            </div>

            {/* The Challenge Block */}
            <div className="space-y-2 text-sm leading-relaxed">
              <h4 className="font-display font-bold dark:text-white text-slate-900 text-base">The Business Challenge</h4>
              <p className="dark:text-slate-400 text-slate-650 leading-relaxed">{cases[activeCase].challenge}</p>
            </div>

            {/* The Strategy Block */}
            <div className="space-y-3.5 text-sm">
              <h4 className="font-display font-bold dark:text-white text-slate-900 text-base">Our AI Strategy Plan</h4>
              <div className="space-y-2.5">
                {cases[activeCase].strategy.map((st, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full dark:bg-purple-950 bg-purple-50 border dark:border-purple-800/50 border-purple-200 flex items-center justify-center text-[10px] dark:text-purple-300 text-purple-700 font-mono font-bold shrink-0 mt-0.5 shadow-sm">
                      {idx + 1}
                    </div>
                    <span className="dark:text-slate-300 text-slate-650 text-xs md:text-sm leading-relaxed">{st}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* The Results Block */}
            <div className="space-y-3 pt-4 border-t dark:border-slate-800 border-slate-150">
              <h4 className="font-display font-bold text-emerald-500 text-base flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Measurable Results & Outcomes
              </h4>
              <div className="space-y-2">
                {cases[activeCase].results.map((re, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="dark:text-slate-300 text-slate-650 text-xs md:text-sm leading-relaxed">{re}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Case Side Panel */}
          <div className="lg:col-span-5 space-y-6 w-full">
            <div className="aspect-square rounded-2xl overflow-hidden border dark:border-slate-850 border-slate-200 dark:bg-slate-950 bg-slate-50 relative shadow-md">
              <div className="absolute inset-0 bg-gradient-to-t dark:from-slate-950/80 from-slate-900/20 via-transparent to-transparent z-10" />
              <img
                src={cases[activeCase].img}
                alt={cases[activeCase].client}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-4 left-4 z-20 px-3 py-1 rounded-full dark:bg-slate-950 bg-white border dark:border-slate-800 border-slate-200 text-[10px] font-mono dark:text-cyan-400 text-cyan-600 font-bold shadow-sm">
                {cases[activeCase].metric}
              </span>
            </div>

            <div className="dark:bg-slate-950/60 bg-slate-50 p-6 border dark:border-slate-850 border-slate-150 rounded-2xl text-left space-y-4 shadow-sm">
              <h4 className="text-sm font-display font-bold dark:text-white text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 dark:text-purple-400 text-purple-600" />
                Want details on this stack?
              </h4>
              <p className="dark:text-slate-400 text-slate-600 text-xs leading-relaxed">
                We document all system architectures, codebase files, and API schema webhooks. Book a technical call with our engineering leads to learn how this framework can map onto your business.
              </p>
              <button
                onClick={onOpenConsultation}
                className="w-full py-3 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white rounded-xl text-xs font-bold hover:brightness-110 transition shadow-md shadow-purple-500/10 cursor-pointer"
              >
                Claim Free Consultation Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
