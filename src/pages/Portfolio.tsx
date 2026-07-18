/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink,
  X
} from 'lucide-react';
import { Project, PageId } from '../types';

interface PortfolioProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
  isDarkMode: boolean;
}

export default function Portfolio({ onNavigate, onOpenConsultation, isDarkMode }: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Website' | 'Marketing' | 'Branding' | 'Automation'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 'p1',
      title: 'AI-Powered Organic E-Commerce Store',
      client: 'GreenLife Agro Ltd',
      category: 'Website',
      problem: 'Slow loading speeds on local 3G mobile connections and complex checkout friction causing 54% customer drop-offs.',
      solution: 'Developed a headless storefront using server-side caching. Connected automatic WhatsApp billing confirmations and a lightweight product advisory agent.',
      tech: ['React/Vite', 'Tailwind', 'NodeJS', 'WhatsApp Business API', 'Gemini Nano'],
      result: 'Site loading time dropped to 1.1s. Conversion rates surged by 42% in rural agricultural districts.',
      image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80',
      liveUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'p2',
      title: 'Automated Lead Nurturing & AI Bot Integration',
      client: 'Dacca Real Estate',
      category: 'Automation',
      problem: 'High property inquiries received outside active business hours resulting in lost sales leads and delayed agent followup.',
      solution: 'Configured a 24/7 server-side chatbot answering specific pricing structures, site location metrics, and booking physical view tours directly to the agency CRM.',
      tech: ['Gemini 3.5 Flash', 'Twilio Webhook', 'NodeExpress', 'Postgres DB'],
      result: '91% of inbound weekend inquiries fully answered in real-time. Over 40 qualified bookings secured weekly.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
      liveUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'p3',
      title: 'Dynamic Content Generator and Facebook Campaign',
      client: 'Amar Fashion BD',
      category: 'Marketing',
      problem: 'High graphic design and copy writing retainer costs needed to generate micro-seasonal clothing ad banners.',
      solution: 'Set up an automated ad asset pipeline. AI generates high-resolution product backdrops, custom Bengali/English captions, and schedules daily campaigns dynamically.',
      tech: ['Gemini Image API', 'Meta Ads SDK', 'Python', 'Tailwind CSS'],
      result: 'Acquisition cost dropped by 38%, leading to an all-time high ROAS of 4.8x across Dhaka districts.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
      liveUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'p4',
      title: 'AI Brand Strategy & Aesthetic Guidelines',
      client: 'Apex Fintech Solutions',
      category: 'Branding',
      problem: 'Incoherent visual messaging across multiple secondary online micro-apps confusing fintech investors.',
      solution: 'Synthesized an AI semantic brand strategy guideline and designed a full-suite UI design token library highlighting premium purple/cyan security principles.',
      tech: ['Framer UI Kit', 'Montserrat Font Scale', 'Tailwind CSS tokens'],
      result: 'Cohesive multi-channel relaunch with an 8.5/10 brand coherence score on third-party audits.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      liveUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'p5',
      title: 'Automated Restaurant Delivery Portal',
      client: 'Kacchi Town Dhaka',
      category: 'Website',
      problem: 'Losing 15% revenue commission on regional third-party delivery apps. Slow load times on customer phones.',
      solution: 'Built a lightweight direct-ordering PWA. Integrates order logging, local address geolocation mapping, and immediate automated delivery dispatch cues.',
      tech: ['React PWA', 'Google Maps API', 'WhatsApp Business', 'NodeJS'],
      result: 'Direct restaurant profit margins spiked by 18% in the first 60 days of operations.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
      liveUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'p6',
      title: 'WhatsApp Automation CRM for Medical Center',
      client: 'CareFirst Diagnostic',
      category: 'Automation',
      problem: 'Medical staff swamped with phone bookings and manually printing diagnostic test results for walk-in patients.',
      solution: 'Configured a secure cloud database connected to WhatsApp API. Patients secure lab slots and request digital test reports directly on their phones.',
      tech: ['NodeJS', 'Express', 'Drizzle SQL', 'WhatsApp Cloud API'],
      result: 'Clinic staff phone fatigue decreased by 75%. Lab report delivery delays dropped to zero.',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
      liveUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80'
    }
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="relative font-sans dark:text-slate-200 text-slate-800 pt-32 pb-24 overflow-hidden bg-transparent">
      {/* Glow overlays */}
      {isDarkMode && (
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[130px] pointer-events-none" />
      )}

      <div className="container mx-auto px-6 max-w-7xl relative z-10 space-y-16">
        {/* ================= HEADER ================= */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest dark:text-purple-400 text-purple-600 font-bold dark:bg-purple-950/40 bg-purple-50 px-3 py-1 rounded-full border dark:border-purple-850 border-purple-100">
            Selected Work
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-tight">
            Our Digital Innovations
          </h1>
          <p className="dark:text-slate-400 text-slate-600 text-sm md:text-base leading-relaxed">
            A comprehensive look at how we utilize artificial intelligence, lightweight serverless frameworks, and modular design patterns to build growth-focused business software.
          </p>
        </div>

        {/* ================= FILTER NAVIGATION ================= */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {(['All', 'Website', 'Marketing', 'Branding', 'Automation'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition border cursor-pointer ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white border-transparent font-bold shadow-md shadow-purple-500/10'
                  : 'dark:bg-slate-900 bg-white dark:border-slate-800 border-slate-200 dark:text-slate-400 text-slate-600 hover:dark:text-white hover:text-slate-900'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* ================= PORTFOLIO BENTO GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((p) => (
            <div
              key={p.id}
              className="group dark:bg-slate-900/15 bg-white border dark:border-slate-850/80 border-slate-200 hover:dark:border-purple-500/20 hover:border-purple-300 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between text-left"
            >
              <div>
                <div className="aspect-video relative overflow-hidden dark:bg-slate-950 bg-slate-100">
                  <div className="absolute inset-0 bg-gradient-to-t dark:from-slate-950/80 from-slate-900/20 via-transparent to-transparent z-10" />
                  <img
                    src={p.image}
                    alt={p.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-103 transition duration-500"
                  />
                  <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full dark:bg-slate-950/90 bg-white/95 border dark:border-slate-850 border-slate-200 text-[10px] font-mono uppercase tracking-wider dark:text-purple-400 text-purple-600 font-bold shadow-sm">
                    {p.category}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono dark:text-cyan-400 text-cyan-600 uppercase tracking-widest font-semibold">{p.client}</span>
                    <h3 className="text-lg font-display font-bold dark:text-white text-slate-900 leading-tight">
                      {p.title}
                    </h3>
                  </div>

                  <p className="dark:text-slate-400 text-slate-600 text-xs leading-relaxed line-clamp-2">
                    {p.problem}
                  </p>
                </div>
              </div>

              {/* Bottom stats and triggers */}
              <div className="p-6 pt-0 space-y-4">
                <div className="p-3 dark:bg-slate-950/60 bg-slate-50 rounded-xl border dark:border-slate-850 border-slate-150 text-xs font-mono flex items-center justify-between">
                  <span className="dark:text-slate-500 text-slate-500">Metric Output:</span>
                  <span className="text-emerald-500 font-bold">{p.result}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedProject(p)}
                    className="w-1/2 py-2 text-center text-xs font-bold dark:text-slate-300 text-slate-600 dark:bg-slate-800 bg-slate-100 border dark:border-transparent border-slate-200 hover:dark:bg-slate-750 hover:bg-slate-200 rounded-lg cursor-pointer transition"
                  >
                    Case study
                  </button>
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="w-1/2 py-2 text-center text-xs font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] hover:brightness-110 rounded-lg flex items-center justify-center gap-1.5 transition shadow-sm cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Preview
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= NUDGE BANNER ================= */}
        <div className="p-8 md:p-12 dark:bg-slate-900/20 bg-slate-100/40 border dark:border-slate-900 border-slate-200 rounded-2xl max-w-4xl mx-auto text-center space-y-6">
          <h3 className="text-xl md:text-2xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-tight">
            Ready to Engineer Your Success Story?
          </h3>
          <p className="dark:text-slate-400 text-slate-600 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Every project starts with a detailed technical discovery call. We analyze your business model, map structural paths, and construct standard mockups fully tailored for you.
          </p>
          <button
            onClick={onOpenConsultation}
            className="px-6 py-3.5 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] hover:brightness-110 text-white font-display font-bold text-xs tracking-wider rounded-xl shadow-md shadow-purple-500/10 cursor-pointer"
          >
            Start Your Custom Project
          </button>
        </div>
      </div>

      {/* ================= CASE STUDY DETAIL MODAL ================= */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 p-6 md:p-8 rounded-2xl shadow-2xl z-10 max-h-[90vh] overflow-y-auto text-left space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b dark:border-slate-850 border-slate-150">
                <div>
                  <span className="text-xs font-mono dark:text-cyan-400 text-cyan-600 uppercase tracking-widest font-bold">
                    {selectedProject.client}
                  </span>
                  <h3 className="text-xl font-display font-bold dark:text-white text-slate-900 leading-tight">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1 rounded-lg dark:bg-slate-800 bg-slate-100 dark:text-slate-400 text-slate-500 hover:dark:text-white hover:text-slate-900 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-sm leading-relaxed dark:text-slate-300 text-slate-700">
                <div className="space-y-1">
                  <span className="block text-xs font-bold dark:text-white text-slate-900 uppercase tracking-wider">The Challenge</span>
                  <p className="dark:text-slate-400 text-slate-600">{selectedProject.problem}</p>
                </div>

                <div className="space-y-1 pt-2">
                  <span className="block text-xs font-bold dark:text-white text-slate-900 uppercase tracking-wider">The AI Solution Strategy</span>
                  <p className="dark:text-slate-400 text-slate-600">{selectedProject.solution}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t dark:border-slate-850 border-slate-150">
                  <div>
                    <span className="block text-xs font-bold dark:text-slate-400 text-slate-500 uppercase tracking-wider">Technologies Used</span>
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {selectedProject.tech.map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded dark:bg-slate-950 bg-slate-50 border dark:border-slate-850 border-slate-200 text-[10px] font-mono dark:text-purple-300 text-purple-600 font-semibold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="block text-xs font-bold dark:text-slate-400 text-slate-500 uppercase tracking-wider">Quantifiable Outcome</span>
                    <span className="block text-emerald-500 font-bold text-base mt-1">
                      {selectedProject.result}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t dark:border-slate-850 border-slate-150 flex justify-end gap-2">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2 dark:bg-slate-800 bg-slate-100 dark:text-slate-300 text-slate-600 rounded-lg text-xs font-bold hover:dark:bg-slate-750 hover:bg-slate-200 transition"
                >
                  Close Case Study
                </button>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="px-5 py-2 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white rounded-lg text-xs font-bold hover:brightness-110 transition shadow-sm"
                >
                  Launch Demo Sandbox
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
