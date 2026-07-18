/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  Code,
  LineChart,
  Cpu,
  ChevronDown,
  Play,
  Heart,
  MessageCircle,
  ExternalLink,
  Search,
  Check,
  ChevronRight,
  Star,
  Users,
  Zap,
  Globe,
  Flame,
  Smartphone,
  X
} from 'lucide-react';
import { PageId, Project } from '../types';

interface HomeProps {
  onNavigate: (page: PageId) => void;
  onOpenAudit: () => void;
  onOpenConsultation: () => void;
  isDarkMode: boolean;
}

export default function Home({ onNavigate, onOpenAudit, onOpenConsultation, isDarkMode }: HomeProps) {
  // Counters for Trust section
  const [projectsCompleted, setProjectsCompleted] = useState(0);
  const [clientSatisfaction, setClientSatisfaction] = useState(0);
  const [supportSpeed, setSupportSpeed] = useState(0);

  useEffect(() => {
    // Basic numerical increments
    const pInterval = setInterval(() => {
      setProjectsCompleted((prev) => {
        if (prev >= 142) {
          clearInterval(pInterval);
          return 142;
        }
        return prev + 2;
      });
    }, 20);

    const sInterval = setInterval(() => {
      setClientSatisfaction((prev) => {
        if (prev >= 99) {
          clearInterval(sInterval);
          return 99.4;
        }
        return prev + 1;
      });
    }, 15);

    const spInterval = setInterval(() => {
      setSupportSpeed((prev) => {
        if (prev >= 100) {
          clearInterval(spInterval);
          return 100;
        }
        return prev + 5;
      });
    }, 30);

    return () => {
      clearInterval(pInterval);
      clearInterval(sInterval);
      clearInterval(spInterval);
    };
  }, []);

  // Filter state for Portfolio
  const [portfolioFilter, setPortfolioFilter] = useState<'All' | 'Website' | 'Marketing' | 'Branding' | 'Automation'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // FAQ Accordion States
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  // Testimonial slider state
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Portfolio items database
  const portfolioItems: Project[] = [
    {
      id: 'p1',
      title: 'AI-Powered Organic E-Commerce Store',
      client: 'GreenLife Agro Ltd',
      category: 'Website',
      problem: 'Struggling with standard Shopify templates, slow loading speeds on 3G networks in rural districts, and manual checkout tracking.',
      solution: 'Designed and deployed a serverless headlessly-coupled React ecommerce storefront. Integrated real-time automated WhatsApp invoicing and a lightweight AI product recommendation model.',
      tech: ['React/Vite', 'NodeJS', 'MongoDB', 'WhatsApp Business API', 'Gemini Nano'],
      result: '145% increase in site traffic and 42% decrease in abandoned checkout rates in the first 45 days.',
      image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80',
      liveUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'p2',
      title: 'Automated Lead Nurturing & AI Bot Integration',
      client: 'Dacca Real Estate',
      category: 'Automation',
      problem: 'Losing high-intent property leads during weekends and overnight hours due to delayed agent responses.',
      solution: 'Configured an intelligent 24/7 AI real-estate assistant answering property specifics, scheduling site visits, and syncing metadata directly to their CRM.',
      tech: ['Gemini 3.5 Flash', 'Twilio API', 'Node/Express', 'Drizzle SQL'],
      result: '91% of inbound leads fully answered within 10 seconds. Over 40 qualified bookings secured per week without human intervention.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
      liveUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'p3',
      title: 'Dynamic Content Generator and Facebook Campaign',
      client: 'Amar Fashion BD',
      category: 'Marketing',
      problem: 'High agency costs to generate customized social banners, product copy, and target local audiences across Dhaka & Chittagong.',
      solution: 'Engineered an automated social workflow. AI synthesizes premium brand graphics, designs tailored captions based on micro-seasons, and monitors daily ad performance dynamically.',
      tech: ['Gemini Image Gen', 'Meta Ads Graph API', 'Python', 'Tailwind CSS'],
      result: 'Acquisition cost dropped by 38% and digital ROAS soared to an all-time high of 4.8x.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
      liveUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'p4',
      title: 'AI Brand Strategy & Aesthetic Guidelines',
      client: 'Apex Fintech Solutions',
      category: 'Branding',
      problem: 'Incoherent visual brand voice across multiple online and offline micro-apps.',
      solution: 'Executed an AI semantic brand guidelines deck and designed a full-suite UI component library representing security, horizon growth, and trust.',
      tech: ['Framer UI', 'Inter & Montserrat Fonts', 'Tailwind tokens'],
      result: 'Successful market relaunch resulting in 8.5/10 brand coherence score on independent user surveys.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      liveUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'
    }
  ];

  const filteredPortfolio = portfolioFilter === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === portfolioFilter);

  // Testimonials database
  const testimonials = [
    {
      name: 'Tanvir Hossain',
      role: 'Managing Director',
      company: 'GreenLife Agro Ltd',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      review: 'Working with Nobodigonto has completely transformed our agricultural business online. They built a custom, blazing fast checkout website integrated with a WhatsApp bot. Our sales doubled in the first month!',
      rating: 5
    },
    {
      name: 'Sabrina Rahman',
      role: 'Head of Marketing',
      company: 'Amar Fashion BD',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      review: 'Their AI Digital Marketing system automatically structures copy and creates gorgeous ad designs. We slashed our marketing agency retainer cost by 60% while driving higher returns.',
      rating: 5
    },
    {
      name: 'Dr. Imran Chowdhury',
      role: 'Founder',
      company: 'Chowdhury Health Care',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      review: 'The automated WhatsApp booking workflow and CRM chatbot they engineered handles 500 patient queries a day without a single hitch. Exceptional engineering!',
      rating: 5
    }
  ];

  // 10 Detailed FAQs
  const faqs = [
    {
      q: 'How much does an AI-powered website cost?',
      a: 'Our starting packages for custom landing pages start at $299 (around ৳35,000 BDT). Total cost depends on features, ecommerce capability, and deep AI automation integrations. We supply transparent milestone pricing to fit small business budgets.'
    },
    {
      q: 'How long does development take?',
      a: 'A premium landing page or business website takes 7 to 14 days. Complex enterprise web portals or custom chatbot automation ecosystems take 3 to 5 weeks from planning to final deployment.'
    },
    {
      q: 'What is "Business Automation" with AI?',
      a: 'Business automation replaces manual, repetitive tasks with self-operating digital systems. Examples include 24/7 smart customer chatbots, auto-replies on WhatsApp, dynamic CRM lead syncing, automated content planners, and email marketing triggers.'
    },
    {
      q: 'Do you provide professional SEO optimization?',
      a: 'Yes, absolutely. Every single website built by Nobodigonto includes technical schema markup, semantic keyword targeting, mobile responsive rendering, Google Search Console indexing, and blazing speed performance optimization as a standard package feature.'
    },
    {
      q: 'Can you write the content and create images for my business?',
      a: 'Yes. Utilizing server-side Gemini 3.5 models coupled with professional editorial oversight, we produce premium, plagiarism-free, SEO-optimized business content, custom illustrations, and product descriptions.'
    },
    {
      q: 'Do you offer social media management and ad running?',
      a: 'Yes! We manage Facebook, Instagram, LinkedIn, and YouTube channels. Our services include monthly content calendars, custom graphic design, targeting local/international customers, running high-ROAS ads, and tracking performance dashboards.'
    },
    {
      q: 'Do you work with international clients outside Bangladesh?',
      a: 'Yes. We support clients across North America, Europe, Australia, and South Asia. Our team communicates fluently in English and supports global payment options like Stripe, Wise, and bank wire transfers.'
    },
    {
      q: 'Will my website work perfectly on mobile phones?',
      a: 'Every single line of code we write is mobile-first. We rigorously test layouts on iPhones, Android devices, tablets, and ultra-wide desktops to ensure a flawless, touch-friendly, lightning-fast UX.'
    },
    {
      q: 'What happens after the website is launched?',
      a: 'We provide 30 to 90 days of free technical support and performance tuning. Afterward, we offer highly affordable monthly maintenance plans covering hosting, security updates, feature modifications, and technical backups.'
    },
    {
      q: 'How do we get started?',
      a: 'The easiest way is to click "Book Free Consultation" or use our "Free AI Website Audit" tool on this page. We will schedule a quick call to analyze your business goals and propose a tailor-made strategy.'
    }
  ];

  return (
    <div className="relative font-sans dark:text-slate-200 text-slate-800">

      {/* ================= SECTION 1: HERO SECTION ================= */}
      <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden dark:bg-[#0F172A] bg-slate-50 transition-colors duration-300">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#7C3AED]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] bg-[#06B6D4]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-6 max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06B6D4]/5 dark:bg-white/5 border border-[#06B6D4]/20 dark:border-white/10 text-[10px] uppercase tracking-widest font-bold text-[#06B6D4]"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>New Horizon. Powered by AI.</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold dark:text-white text-slate-900 leading-[1.1] tracking-tight"
            >
              Grow Your Business with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#06B6D4]">
                AI-Powered
              </span>{' '}
              Solutions
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="dark:text-slate-400 text-slate-600 text-base md:text-lg max-w-2xl leading-relaxed"
            >
              Helping small businesses build modern websites, automate marketing, and attract more customers with cutting-edge AI.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button
                onClick={onOpenConsultation}
                className="px-8 py-4 rounded-xl bg-[#7C3AED] hover:bg-[#5B21B6] text-white font-display font-bold shadow-xl shadow-purple-900/30 flex items-center gap-2 cursor-pointer transition-all duration-300"
              >
                Start Project
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onOpenAudit}
                className="px-8 py-4 rounded-xl dark:bg-white/5 bg-slate-100 hover:dark:bg-white/10 hover:bg-slate-200 dark:text-white text-slate-800 font-display font-bold border dark:border-white/10 border-slate-200 cursor-pointer flex items-center gap-2 transition-all duration-300"
              >
                Book Free Consultation
              </button>
            </motion.div>

            {/* Quick trust bullet keys */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-900 max-w-lg text-xs text-slate-400 font-mono"
            >
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-cyan-400" />
                No Code Overheads
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-purple-400" />
                24/7 AI Automation
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-400" />
                100% Custom Design
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visuals */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative w-full max-w-md aspect-square bg-gradient-to-br from-purple-900/25 to-slate-900/60 rounded-3xl border border-purple-500/20 p-6 flex flex-col justify-between shadow-2xl overflow-hidden group hover:border-purple-400/40 transition-all duration-500"
            >
              {/* Dynamic decorative visual elements */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.12),transparent_60%)] pointer-events-none" />

              {/* Floating tech tags */}
              <div className="absolute top-12 left-6 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-cyan-400 flex items-center gap-1.5 shadow-lg animate-bounce" style={{ animationDuration: '4s' }}>
                <Code className="w-3 h-3" />
                <span>NextJS 15 Coupled</span>
              </div>
              <div className="absolute top-28 right-6 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-purple-400 flex items-center gap-1.5 shadow-lg animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>
                <Sparkles className="w-3 h-3" />
                <span>Gemini Core</span>
              </div>
              <div className="absolute bottom-20 left-10 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5 shadow-lg animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>
                <LineChart className="w-3 h-3" />
                <span>ROI Strategy Max</span>
              </div>

              {/* Card Title Header */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  Live Horizon Preview
                </div>
              </div>

              {/* Large Central Hologram */}
              <div className="py-8 flex flex-col items-center justify-center space-y-4">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 p-[1px] shadow-lg shadow-purple-500/20">
                  <div className="w-full h-full bg-slate-950 rounded-2xl flex items-center justify-center">
                    <Cpu className="w-10 h-10 text-cyan-400 animate-pulse" />
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <h4 className="font-display font-extrabold text-white text-lg">
                    Nobodigonto AI
                  </h4>
                  <p className="text-xs text-slate-400 font-mono">
                    System Node: Active ৳ BDT
                  </p>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="bg-slate-950/80 border border-slate-800/60 p-3 rounded-xl flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-slate-400">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span>5.0 Star Agency</span>
                </div>
                <button
                  onClick={onOpenAudit}
                  className="px-2.5 py-1 rounded bg-purple-500/20 border border-purple-500/40 text-[10px] font-bold text-purple-300 hover:bg-purple-500 hover:text-white transition cursor-pointer"
                >
                  Test Web Audit
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* ================= SECTION 2: TRUST SECTION ================= */}
      <section className="py-12 dark:bg-[#0F172A] bg-slate-100 border-y dark:border-white/5 border-slate-200">
        <div className="container mx-auto px-6 max-w-7xl">
          <p className="text-center text-xs font-display uppercase tracking-widest dark:text-slate-400 text-slate-500 mb-8 font-bold">
            Trusted by Small Businesses and Startups
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center max-w-4xl mx-auto">
            {/* Project complete */}
            <div className="space-y-1 p-5 dark:bg-white/5 bg-white rounded-3xl border dark:border-white/10 border-slate-200 shadow">
              <div className="text-3xl md:text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#06B6D4]">
                {projectsCompleted}+
              </div>
              <div className="text-[10px] font-display dark:text-slate-400 text-slate-500 uppercase tracking-widest font-bold">
                Projects Completed
              </div>
            </div>

            {/* Satisfaction */}
            <div className="space-y-1 p-5 dark:bg-white/5 bg-white rounded-3xl border dark:border-white/10 border-slate-200 shadow">
              <div className="text-3xl md:text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] to-[#7C3AED]">
                {clientSatisfaction}%
              </div>
              <div className="text-[10px] font-display dark:text-slate-400 text-slate-500 uppercase tracking-widest font-bold">
                Client Satisfaction
              </div>
            </div>

            {/* Fast support */}
            <div className="space-y-1 p-5 dark:bg-white/5 bg-white rounded-3xl border dark:border-white/10 border-slate-200 shadow">
              <div className="text-3xl md:text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#06B6D4]">
                {supportSpeed === 100 ? '24/7' : `${supportSpeed}%`}
              </div>
              <div className="text-[10px] font-display dark:text-slate-400 text-slate-500 uppercase tracking-widest font-bold">
                Reliable Fast Support
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ================= SECTION 3: SERVICES ================= */}
      <section className="py-24 dark:bg-[#0F172A] bg-slate-50 relative border-b dark:border-slate-900 border-slate-200/50" id="home-services">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06B6D4]/5 dark:bg-white/5 border border-[#06B6D4]/20 dark:border-white/10 text-[10px] uppercase tracking-widest font-bold text-[#06B6D4]">
              Core Expertise
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold dark:text-white text-slate-900">
              AI-Driven Technical Engineering Services
            </h2>
            <p className="dark:text-slate-400 text-slate-600 text-sm md:text-base leading-relaxed">
              We eliminate technical overhead, automate human workflows, and design stunning brand assets to fuel your business growth.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group relative dark:bg-white/5 bg-white backdrop-blur-xl border dark:border-white/10 border-slate-200/60 p-8 rounded-3xl shadow transition-all duration-300 flex flex-col justify-between overflow-hidden hover:bg-slate-50 dark:hover:bg-white/10 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#7C3AED]/10 rounded-full blur-2xl group-hover:bg-[#7C3AED]/20 transition-all duration-500" />
              <div className="space-y-6">
                <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform duration-300">
                  <Code className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-display font-bold dark:text-white text-slate-900 group-hover:text-purple-300 transition-colors">
                    AI Web Development
                  </h3>
                  <p className="dark:text-slate-400 text-slate-600 text-sm leading-relaxed">
                    Modern, hyper-scalable websites built with serverless frameworks, optimized for SEO indexability, 99+ speed metrics, and peak visual conversion flow.
                  </p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('services')}
                className="mt-8 text-xs font-bold text-purple-400 group-hover:text-purple-300 flex items-center gap-1 group-hover:gap-2 transition-all duration-300 cursor-pointer align-bottom text-left"
              >
                Learn More
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Card 2 */}
            <div className="group relative dark:bg-white/5 bg-white backdrop-blur-xl border dark:border-white/10 border-slate-200/60 p-8 rounded-3xl shadow transition-all duration-300 flex flex-col justify-between overflow-hidden hover:bg-slate-50 dark:hover:bg-white/10 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#06B6D4]/10 rounded-full blur-2xl group-hover:bg-[#06B6D4]/20 transition-all duration-500" />
              <div className="space-y-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                  <LineChart className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-display font-bold dark:text-white text-slate-900 group-hover:text-cyan-300 transition-colors">
                    AI Digital Marketing
                  </h3>
                  <p className="dark:text-slate-400 text-slate-600 text-sm leading-relaxed">
                    Automated client acquisition engines targeting high-intent demographics with customized ad copies, monthly content funnels, and real-time ROAS analytical panels.
                  </p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('services')}
                className="mt-8 text-xs font-bold text-cyan-400 group-hover:text-cyan-300 flex items-center gap-1 group-hover:gap-2 transition-all duration-300 cursor-pointer align-bottom text-left"
              >
                Learn More
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Card 3 */}
            <div className="group relative dark:bg-white/5 bg-white backdrop-blur-xl border dark:border-white/10 border-slate-200/60 p-8 rounded-3xl shadow transition-all duration-300 flex flex-col justify-between overflow-hidden hover:bg-slate-50 dark:hover:bg-white/10 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all duration-500" />
              <div className="space-y-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform duration-300">
                  <Cpu className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-display font-bold dark:text-white text-slate-900 group-hover:text-indigo-300 transition-colors">
                    Business Automation
                  </h3>
                  <p className="dark:text-slate-400 text-slate-600 text-sm leading-relaxed">
                    Eliminate repetitive human work. Integrate smart AI chatbots, WhatsApp Business transaction queues, automated CRM entries, and triggerable autoresponders.
                  </p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('services')}
                className="mt-8 text-xs font-bold text-indigo-400 group-hover:text-indigo-300 flex items-center gap-1 group-hover:gap-2 transition-all duration-300 cursor-pointer align-bottom text-left"
              >
                Learn More
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>


      {/* ================= SECTION 4: WHY CHOOSE US ================= */}
      <section className="py-24 dark:bg-[#0F172A] bg-slate-50">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C3AED]/5 dark:bg-white/5 border border-[#7C3AED]/20 dark:border-white/10 text-[10px] uppercase tracking-widest font-bold text-[#7C3AED]">
              Why Choose Nobodigonto
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold dark:text-white text-slate-900">
              A Growth-Focused Engineering Paradigm
            </h2>
            <p className="dark:text-slate-400 text-slate-600 text-sm md:text-base leading-relaxed">
              Traditional development agencies are slow, expensive, and out of touch. Nobodigonto merges design craft with artificial intelligence to optimize speed and efficiency.
            </p>
          </div>

          {/* Grid (8 elements) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { t: 'AI-First Approach', d: 'Leveraging Gemini models directly to bypass asset generation bottlenecks, rendering fully contextual mockups and strategy.', icon: Sparkles, c: 'text-purple-400' },
              { t: 'Affordable Solutions', d: 'Our AI automation reduces human hourly overheads. We pass 100% of these financial savings straight to our small business clients.', icon: Zap, c: 'text-cyan-400' },
              { t: 'Rapid Turnaround', d: 'Launching high-fidelity, polished, modular landing pages in days instead of weeks, with full code optimization.', icon: Flame, c: 'text-orange-400' },
              { t: 'Premium UI Design', d: 'Glassmorphic card panels, custom color schemes, smooth navigation flows inspired by Linear and Vercel.', icon: Globe, c: 'text-indigo-400' },
              { t: 'SEO Optimized', d: 'Rigorous micro-markup formatting, dynamic XML sitemaps, and indexing requests handled automatically on deployment.', icon: Search, c: 'text-blue-400' },
              { t: 'Mobile Responsive', d: 'Pixel-perfect mobile-first coding guidelines ensure responsive layouts on any handheld viewport.', icon: Smartphone, c: 'text-emerald-400' },
              { t: 'Reliable Support', d: 'Dedicated support lines, immediate chat links, and direct hosting monitoring with 99.9% network guarantees.', icon: ShieldCheck, c: 'text-red-400' },
              { t: 'Growth Focused', d: 'We do not build hollow digital sites. We construct cohesive systems meant to generate qualified, profitable business leads.', icon: LineChart, c: 'text-yellow-400' }
            ].map((item, idx) => (
              <div key={idx} className="p-6 dark:bg-white/5 bg-white border dark:border-white/10 border-slate-200 rounded-3xl space-y-4 hover:border-cyan-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 text-left shadow-sm">
                <div className="w-10 h-10 rounded-xl dark:bg-slate-900 bg-slate-100 flex items-center justify-center border dark:border-slate-800 border-slate-200">
                  <item.icon className={`w-5 h-5 ${item.c}`} />
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-base font-display font-bold dark:text-white text-slate-900">
                    {item.t}
                  </h4>
                  <p className="dark:text-slate-400 text-slate-500 text-xs leading-relaxed">
                    {item.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= SECTION 5: HOW WE WORK (TIMELINE) ================= */}
      <section className="py-24 dark:bg-[#0F172A] bg-slate-100 border-t dark:border-white/5 border-slate-200">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06B6D4]/5 dark:bg-white/5 border border-[#06B6D4]/20 dark:border-white/10 text-[10px] uppercase tracking-widest font-bold text-[#06B6D4]">
              The Engine Cycle
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold dark:text-white text-slate-900">
              An Agile Process Built for Velocity
            </h2>
            <p className="dark:text-slate-400 text-slate-600 text-sm md:text-base leading-relaxed">
              How we translate your business goals into professional, deployed code.
            </p>
          </div>

          {/* Timeline Process */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 relative">
            {[
              { num: '01', name: 'Discovery', desc: 'Analyzing your industry, auditing competitors, and drafting structural blueprints.' },
              { num: '02', name: 'Planning', desc: 'Formulating your technical content structure, keyword metrics, and automation routes.' },
              { num: '03', name: 'Design', desc: 'Crafting high-fidelity, custom visual mockups using premium typography.' },
              { num: '04', name: 'Development', desc: 'Writing clean, optimized react components coupled with API endpoints.' },
              { num: '05', name: 'Launch', desc: 'Rigorous speed checks, live server binding, and search console registration.' },
              { num: '06', name: 'Growth', desc: 'Deploying automation pipelines, managing micro-campaigns, and monthly audits.' }
            ].map((step, idx) => (
              <div key={idx} className="relative p-6 dark:bg-white/5 bg-white border dark:border-white/10 border-slate-200 rounded-3xl space-y-4 hover:border-cyan-500/30 transition duration-300 text-left shadow-sm">
                <div className="absolute top-4 right-4 text-3xl font-display font-black dark:text-slate-800/40 text-slate-200/60 select-none">
                  {step.num}
                </div>
                <div className="w-8 h-8 rounded-full dark:bg-cyan-950 bg-cyan-100 dark:border-cyan-800 border-cyan-200 flex items-center justify-center text-xs text-[#06B6D4] font-mono font-bold shadow shadow-cyan-500/10">
                  {idx + 1}
                </div>
                <div className="space-y-1.5 pt-2">
                  <h4 className="text-base font-display font-bold dark:text-white text-slate-900">
                    {step.name}
                  </h4>
                  <p className="dark:text-slate-400 text-slate-500 text-xs leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= SECTION 6: PORTFOLIO ================= */}
      <section className="py-24 dark:bg-[#0F172A] bg-slate-50" id="home-portfolio">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C3AED]/5 dark:bg-white/5 border border-[#7C3AED]/20 dark:border-white/10 text-[10px] uppercase tracking-widest font-bold text-[#7C3AED]">
              Selected Work
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold dark:text-white text-slate-900">
              Demonstrated Lead-Generation Infrastructure
            </h2>
            <p className="dark:text-slate-400 text-slate-600 text-sm md:text-base leading-relaxed">
              A curated look at our real-world, high-converting digital integrations.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {(['All', 'Website', 'Marketing', 'Branding', 'Automation'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setPortfolioFilter(filter)}
                className={`px-5 py-2 rounded-full text-xs font-display uppercase tracking-wider transition border cursor-pointer font-semibold ${
                  portfolioFilter === filter
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white border-transparent font-bold shadow-lg shadow-purple-500/20'
                    : 'dark:bg-slate-900 bg-white dark:border-slate-800 border-slate-200 dark:text-slate-400 text-slate-500 dark:hover:text-white hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Filtered Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPortfolio.map((item) => (
              <div key={item.id} className="group relative dark:bg-white/5 bg-white border dark:border-white/10 border-slate-200/60 rounded-3xl overflow-hidden shadow transition-all duration-300 hover:shadow-2xl hover:border-purple-500/30">
                {/* Image panel */}
                <div className="aspect-video relative overflow-hidden bg-slate-950">
                  <div className="absolute inset-0 bg-gradient-to-t dark:from-slate-950 from-white/10 via-transparent to-transparent z-10 opacity-70" />
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full dark:bg-slate-950/80 bg-white/90 dark:border-slate-800 border-slate-200 text-[10px] font-mono uppercase tracking-wider text-[#7C3AED] dark:text-purple-400 font-bold">
                    {item.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 space-y-6 text-left">
                  <div className="space-y-1.5">
                    <span className="text-xs font-mono text-[#06B6D4] uppercase tracking-widest font-bold">{item.client}</span>
                    <h3 className="text-xl font-display font-bold dark:text-white text-slate-900 leading-tight">
                      {item.title}
                    </h3>
                  </div>

                  {/* Problem / Solution metric */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="dark:bg-slate-950/50 bg-slate-50 p-3.5 border dark:border-slate-800/80 border-slate-200/80 rounded-2xl space-y-1">
                      <span className="text-red-500 dark:text-red-400 font-bold font-mono">PROBLEM</span>
                      <p className="dark:text-slate-400 text-slate-500 leading-relaxed text-[11px] line-clamp-3">
                        {item.problem}
                      </p>
                    </div>
                    <div className="dark:bg-slate-950/50 bg-slate-50 p-3.5 border dark:border-slate-800/80 border-slate-200/80 rounded-2xl space-y-1">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono">SOLUTION</span>
                      <p className="dark:text-slate-400 text-slate-500 leading-relaxed text-[11px] line-clamp-3">
                        {item.solution}
                      </p>
                    </div>
                  </div>

                  {/* Metrics and Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t dark:border-slate-800 border-slate-200">
                    <div className="text-xs font-mono">
                      <span className="dark:text-slate-500 text-slate-400">Result: </span>
                      <span className="dark:text-emerald-400 text-emerald-600 font-bold">{item.result}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedProject(item)}
                        className="px-4 py-2 text-xs font-bold dark:text-slate-300 text-slate-600 dark:bg-slate-800 bg-slate-100 hover:dark:bg-slate-700 hover:bg-slate-200 rounded-lg transition cursor-pointer"
                      >
                        Case Study
                      </button>
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="px-4 py-2 text-xs font-bold text-white bg-[#06B6D4] hover:bg-[#06B6D4]/90 rounded-lg flex items-center gap-1.5 transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Preview
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= SECTION 7: TESTIMONIALS ================= */}
      <section className="py-24 dark:bg-[#0F172A] bg-slate-100 border-y dark:border-white/5 border-slate-200/80">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06B6D4]/5 dark:bg-white/5 border border-[#06B6D4]/20 dark:border-white/10 text-[10px] uppercase tracking-widest font-bold text-[#06B6D4]">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold dark:text-white text-slate-900">
              Sustained Customer Success
            </h2>
          </div>

          {/* Testimonial Panel */}
          <div className="max-w-3xl mx-auto dark:bg-white/5 bg-white border dark:border-white/10 border-slate-200 p-8 md:p-12 rounded-3xl relative shadow text-left space-y-6">
            <div className="absolute top-8 right-8 text-6xl dark:text-slate-800 text-slate-200 font-serif leading-none select-none">
              “
            </div>

            {/* Stars */}
            <div className="flex gap-1">
              {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>

            {/* Review text */}
            <p className="dark:text-white text-slate-700 text-base md:text-lg leading-relaxed italic font-sans">
              "{testimonials[activeTestimonial].review}"
            </p>

            {/* Client Bio */}
            <div className="flex items-center gap-4 pt-4 border-t dark:border-slate-800 border-slate-200">
              <img
                src={testimonials[activeTestimonial].avatar}
                alt={testimonials[activeTestimonial].name}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full border dark:border-slate-700 border-slate-200"
              />
              <div>
                <h4 className="text-sm font-bold dark:text-white text-slate-900">
                  {testimonials[activeTestimonial].name}
                </h4>
                <p className="text-xs text-slate-400">
                  {testimonials[activeTestimonial].role}, <strong className="text-[#06B6D4] font-semibold">{testimonials[activeTestimonial].company}</strong>
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex justify-end gap-2 pt-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition cursor-pointer ${
                    activeTestimonial === idx ? 'bg-[#7C3AED] scale-125' : 'dark:bg-slate-700 bg-slate-300 hover:opacity-80'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ================= SECTION 8: PRICING ================= */}
      <section className="py-24 dark:bg-[#0F172A] bg-slate-50" id="home-pricing">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C3AED]/5 dark:bg-white/5 border border-[#7C3AED]/20 dark:border-white/10 text-[10px] uppercase tracking-widest font-bold text-[#7C3AED]">
              Flexible Tiers
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-black text-white">
              Transparent, Value-Optimized Pricing
            </h2>
            <p className="text-slate-400 text-sm md:text-base">
              Predictable, flat-rate pricing to support bootstrapped startups and mature regional brands alike.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                n: 'Starter',
                p: '$299',
                d: 'Ideal for local businesses needing an elegant, premium landing page fast.',
                f: ['1 Custom React Landing Page', 'Mobile Responsive Layout', 'Google Search Console Sync', 'WhatsApp Contact Button', '30 Days Launch Support']
              },
              {
                n: 'Professional',
                p: '$599',
                d: 'Excellent for growing service agencies requiring complete brand pages.',
                f: ['Up to 5 Custom React Pages', 'Pixel-Perfect Copy & Layout', 'Enhanced On-Page Technical SEO', 'Lead Form to Email Integration', 'WhatsApp Auto-Responder API', '60 Days Launch Support'],
                pop: true
              },
              {
                n: 'Business',
                p: '$999',
                d: 'Best for modern e-commerce stores wanting seamless online checkouts.',
                f: ['Complete Headless Storefront', 'Unlimited Product Listings', 'WhatsApp Cart-Checkout Invoicing', 'AI Product Recommendations', 'Dynamic Monthly Banner Designs', '90 Days Support & Backups']
              },
              {
                n: 'Enterprise',
                p: 'Custom',
                d: 'Tailored for scale brands requiring deep custom AI databases & workflows.',
                f: ['Custom Multi-Platform System', 'Full Database CRM Integration', 'Advanced AI Customer Chatbots', 'Automated Bulk Email Pipelines', 'Dedicated Engineer SLA Account', 'Continuous Optimization']
              }
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`p-6 dark:bg-white/5 bg-white border rounded-3xl flex flex-col justify-between text-left relative shadow-sm ${
                  plan.pop
                    ? 'border-[#7C3AED] shadow-xl shadow-purple-500/10 scale-102 z-10'
                    : 'dark:border-slate-800/80 border-slate-200 hover:border-slate-300'
                }`}
              >
                {plan.pop && (
                  <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 text-[10px] font-display font-bold uppercase text-white bg-[#7C3AED] px-3 py-0.5 rounded-full border border-purple-400">
                    MOST POPULAR
                  </span>
                )}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h4 className="text-lg font-display font-bold dark:text-white text-slate-900">{plan.n}</h4>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl md:text-4xl font-display font-black dark:text-white text-slate-900">{plan.p}</span>
                      {plan.p !== 'Custom' && <span className="text-xs text-slate-500 font-mono">/one-time</span>}
                    </div>
                    <p className="text-xs dark:text-slate-400 text-slate-500 leading-relaxed min-h-[40px]">
                      {plan.d}
                    </p>
                  </div>

                  {/* Feature list */}
                  <div className="space-y-3 pt-4 border-t dark:border-slate-800 border-slate-200">
                    {plan.f.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-left">
                        <Check className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                        <span className="dark:text-slate-300 text-slate-600 leading-tight">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={onOpenConsultation}
                  className={`mt-8 w-full py-2.5 rounded-xl text-xs font-display font-bold transition cursor-pointer ${
                    plan.pop
                      ? 'bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white shadow shadow-purple-500/20'
                      : 'dark:bg-slate-850 bg-slate-100 hover:dark:bg-slate-800 hover:bg-slate-200 dark:text-slate-300 text-slate-700'
                  }`}
                >
                  Choose {plan.n}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= SECTION 9: FAQ ================= */}
      <section className="py-24 dark:bg-[#0F172A] bg-slate-100 border-t dark:border-white/5 border-slate-200" id="home-faq">
        <div className="container mx-auto px-6 max-w-3xl">
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06B6D4]/5 dark:bg-white/5 border border-[#06B6D4]/20 dark:border-white/10 text-[10px] uppercase tracking-widest font-bold text-[#06B6D4]">
              Information Desk
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold dark:text-white text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>

          {/* Accordion List */}
          <div className="space-y-4 text-left">
            {faqs.map((faq, idx) => {
              const isOpen = expandedFAQ === idx;
              return (
                <div
                  key={idx}
                  className="dark:bg-white/5 bg-white border dark:border-white/10 border-slate-200 rounded-2xl overflow-hidden transition-colors shadow-sm"
                >
                  <button
                    onClick={() => setExpandedFAQ(isOpen ? null : idx)}
                    className="w-full p-5 flex items-center justify-between text-left dark:text-white text-slate-800 font-bold hover:dark:bg-white/10 hover:bg-slate-50 cursor-pointer text-sm md:text-base gap-4"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#06B6D4]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="p-5 pt-0 border-t dark:border-slate-800 border-slate-200 text-slate-500 dark:text-slate-400 text-xs md:text-sm leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* ================= SECTION 10: CTA SECTION ================= */}
      <section className="py-24 dark:bg-[#0F172A] bg-slate-50 relative overflow-hidden text-center border-t dark:border-slate-900 border-slate-200/50">
        {/* Glow center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#7C3AED]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-6 max-w-4xl relative z-10 space-y-8">
          <div className="w-12 h-12 bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] rounded-lg flex items-center justify-center text-white mx-auto shadow-lg shadow-purple-500/20">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-[1.1]">
              Ready to Grow Your Business?
            </h2>
            <p className="dark:text-slate-300 text-slate-600 text-base md:text-lg max-w-xl mx-auto">
              Let's build something amazing together with AI. Grab your free strategy blueprint now.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] hover:brightness-110 text-white font-display font-bold shadow-lg shadow-purple-500/25 cursor-pointer"
            >
              Get Free Consultation
            </button>
            <button
              onClick={onOpenAudit}
              className="px-8 py-4 rounded-xl dark:bg-white/5 bg-slate-100 border dark:border-white/10 border-slate-200 dark:text-white text-slate-800 font-display font-bold hover:dark:bg-white/10 hover:bg-slate-200 transition cursor-pointer"
            >
              Analyze My Website URL
            </button>
          </div>
        </div>
      </section>


      {/* ================= CASE STUDY DETAIL MODAL ================= */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-slate-900 border border-purple-500/30 p-6 md:p-8 rounded-2xl shadow-2xl z-10 max-h-[90vh] overflow-y-auto text-left space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                    {selectedProject.client}
                  </span>
                  <h3 className="text-xl font-display font-extrabold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-300">
                <div className="space-y-1">
                  <span className="block text-xs font-bold text-white uppercase tracking-wider">The Challenge</span>
                  <p className="text-slate-400">{selectedProject.problem}</p>
                </div>

                <div className="space-y-1 pt-2">
                  <span className="block text-xs font-bold text-white uppercase tracking-wider">The AI Solution Strategy</span>
                  <p className="text-slate-400">{selectedProject.solution}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-850">
                  <div>
                    <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Technologies Used</span>
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {selectedProject.tech.map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono text-purple-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Quantifiable Outcome</span>
                    <span className="block text-emerald-400 font-bold text-base mt-1">
                      {selectedProject.result}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-850 flex justify-end gap-2">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs font-bold hover:bg-slate-750 transition"
                >
                  Close Case Study
                </button>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="px-5 py-2 bg-cyan-400 text-slate-950 rounded-lg text-xs font-bold hover:bg-cyan-300 transition"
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
