/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Eye, Target, Heart, ArrowUpRight } from 'lucide-react';
import { PageId } from '../types';

interface AboutProps {
  onNavigate: (page: PageId) => void;
  isDarkMode: boolean;
}

export default function About({ onNavigate, isDarkMode }: AboutProps) {
  return (
    <div className="relative font-sans dark:text-slate-200 text-slate-800 pt-32 pb-24 overflow-hidden bg-transparent">
      {/* Background radial spotlight */}
      {isDarkMode && (
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[130px] pointer-events-none" />
      )}

      <div className="container mx-auto px-6 max-w-5xl relative z-10 space-y-24 text-left">
        
        {/* ================= PAGE TITLE HEADER ================= */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest dark:text-purple-400 text-purple-600 font-bold dark:bg-purple-950/40 bg-purple-50 px-3 py-1 rounded-full border dark:border-purple-850 border-purple-100">
            About Nobodigonto
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-tight">
            A New Horizon in AI Engineering
          </h1>
          <p className="dark:text-slate-400 text-slate-600 text-sm md:text-base leading-relaxed">
            Nobodigonto (Bengali for "New Horizon") was established to bridge the gap between complex artificial intelligence research and small-to-medium business operations.
          </p>
        </div>

        {/* ================= BRAND STORY BLOCK ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl font-display font-bold dark:text-white text-slate-900 tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 dark:text-purple-400 text-purple-600" />
              The Genesis of Our Brand
            </h2>
            <div className="space-y-4 dark:text-slate-300 text-slate-600 text-sm md:text-base leading-relaxed">
              <p>
                In the modern technological landscape, massive artificial intelligence models are often restricted to tech giants with millions in development capital. Traditional local businesses, restaurants, medical practices, and startups are frequently left behind with outdated digital footprints and costly manual processes.
              </p>
              <p>
                <strong>Nobodigonto</strong> was founded in Dhaka, Bangladesh, with a clear conviction: cutting-edge design and automation should be accessible, lightning-fast, and affordable.
              </p>
              <p>
                We build fully modular code stacks, automated marketing structures, and conversational chatbots that put local businesses on the global frontier.
              </p>
            </div>
          </div>

          <div className="relative p-[1px] rounded-3xl bg-gradient-to-tr dark:from-purple-500/20 dark:via-slate-800/40 dark:to-cyan-400/25 from-purple-100 via-slate-100 to-cyan-100 border dark:border-transparent border-slate-200/60 shadow-lg">
            <div className="dark:bg-slate-900/60 bg-white/90 p-8 rounded-3xl space-y-6 backdrop-blur-sm">
              <div className="text-xs font-mono dark:text-cyan-400 text-cyan-600 uppercase tracking-widest font-bold">Our Guiding Principle</div>
              <blockquote className="text-lg md:text-xl font-display font-bold dark:text-white text-slate-800 leading-relaxed italic">
                "We don't sell marketing software. We engineer automated growth vectors that let founders focus on product design, while AI handles client acquisition."
              </blockquote>
              <div className="flex items-center gap-3">
                <span className="w-8 h-0.5 dark:bg-cyan-500 bg-cyan-600" />
                <span className="text-xs font-mono dark:text-slate-400 text-slate-500">Nobodigonto Team Leadership</span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= MISSION, VISION, VALUES ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {/* Mission */}
          <div className="dark:bg-slate-900/40 bg-white border dark:border-slate-800/80 border-slate-200/80 hover:dark:border-slate-700 hover:border-slate-300 p-6 rounded-2xl shadow-sm hover:shadow-md transition duration-300 space-y-4">
            <div className="w-10 h-10 rounded-lg dark:bg-purple-500/10 bg-purple-50 border dark:border-purple-500/30 border-purple-200 flex items-center justify-center dark:text-purple-400 text-purple-600">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-display font-bold dark:text-white text-slate-900">Our Mission</h3>
            <p className="dark:text-slate-400 text-slate-600 text-xs md:text-sm leading-relaxed">
              To empower small businesses globally with highly accessible, beautiful, and secure AI-driven websites and automated workflows that immediately increase revenue.
            </p>
          </div>

          {/* Vision */}
          <div className="dark:bg-slate-900/40 bg-white border dark:border-slate-800/80 border-slate-200/80 hover:dark:border-slate-700 hover:border-slate-300 p-6 rounded-2xl shadow-sm hover:shadow-md transition duration-300 space-y-4">
            <div className="w-10 h-10 rounded-lg dark:bg-cyan-500/10 bg-cyan-50 border dark:border-cyan-500/30 border-cyan-200 flex items-center justify-center dark:text-cyan-400 text-cyan-600">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-display font-bold dark:text-white text-slate-900">Our Vision</h3>
            <p className="dark:text-slate-400 text-slate-600 text-xs md:text-sm leading-relaxed">
              To be the premier AI-first digital agency, recognized for dismantling technical complexity and delivering bespoke web applications that redefine local business standards.
            </p>
          </div>

          {/* Values */}
          <div className="dark:bg-slate-900/40 bg-white border dark:border-slate-800/80 border-slate-200/80 hover:dark:border-slate-700 hover:border-slate-300 p-6 rounded-2xl shadow-sm hover:shadow-md transition duration-300 space-y-4">
            <div className="w-10 h-10 rounded-lg dark:bg-emerald-500/10 bg-emerald-50 border dark:border-emerald-500/30 border-emerald-200 flex items-center justify-center dark:text-emerald-400 text-emerald-600">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-display font-bold dark:text-white text-slate-900">Core Values</h3>
            <p className="dark:text-slate-400 text-slate-600 text-xs md:text-sm leading-relaxed">
              Technical honesty, aesthetic precision, performance optimization without compromise, and continuous community education in machine intelligence.
            </p>
          </div>
        </div>

        {/* ================= FOUNDER SECTION ================= */}
        <div className="dark:bg-slate-900/20 bg-slate-100/40 border dark:border-slate-900 border-slate-200 p-8 md:p-12 rounded-3xl space-y-8">
          <div className="max-w-2xl mx-auto text-center space-y-2 mb-8">
            <h3 className="text-2xl md:text-3xl font-display font-bold dark:text-white text-slate-900 tracking-tight">The Founder's Desk</h3>
            <p className="dark:text-purple-400 text-purple-600 text-xs md:text-sm font-mono uppercase tracking-wider font-semibold">
              Engineering growth with AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-4xl mx-auto">
            <div className="md:col-span-4 flex justify-center">
              <div className="relative w-48 h-48 rounded-2xl p-[1px] bg-gradient-to-tr from-[#7C3AED] to-[#06B6D4] shadow-lg overflow-hidden group">
                <div className="w-full h-full dark:bg-slate-950 bg-slate-100 rounded-2xl overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80"
                    alt="Founder of Nobodigonto AI"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-8 text-left space-y-4">
              <h4 className="text-xl font-display font-bold dark:text-white text-slate-900">Aditya Rayhan Nirjhar</h4>
              <p className="text-xs font-mono dark:text-cyan-400 text-cyan-600 uppercase tracking-widest font-bold">
                Chief Technologist & Founding Director
              </p>
              <p className="dark:text-slate-350 text-slate-650 text-sm leading-relaxed">
                With over a decade of technical consulting experience in search architecture, cloud-scale system deployments, and generative AI research workflows, Aditya leads Nobodigonto's vision of deploying clean-code products. He is an active advocate for tech democratisation and local business empowerment.
              </p>
              <div className="flex gap-4 pt-2">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="text-xs dark:text-purple-400 text-purple-600 hover:brightness-110 font-mono flex items-center gap-1 transition"
                >
                  LinkedIn Profiler
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="mailto:nirjhar.seo@gmail.com"
                  className="text-xs dark:text-cyan-400 text-cyan-600 hover:brightness-110 font-mono flex items-center gap-1 transition"
                >
                  Direct Email Dispatch
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
