/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Clock,
  ArrowRight,
  Search,
  ArrowLeft,
} from 'lucide-react';
import { BlogPost, PageId } from '../types';

interface BlogProps {
  onNavigate: (page: PageId) => void;
  isDarkMode: boolean;
}

export default function Blog({ onNavigate, isDarkMode }: BlogProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const blogPosts: BlogPost[] = [
    {
      id: 'b1',
      title: 'How Small Businesses Can Cut Tech Costs by 60% with AI Automation',
      slug: 'how-to-cut-tech-costs-with-ai',
      excerpt: 'Struggling with slow, expensive agency contracts? Learn how integrating Gemini 3.5 models and WhatsApp webhooks eliminates manual CRM entries and client support bottleneck fatigue.',
      content: `## The Burden of Legacy Business Frameworks
Traditional small businesses globally spend upwards of 25% of their net revenue hiring design, copy, and support retainers. These legacy frameworks are slow, prone to communication fatigue, and out of sync with modern, instant customer demand.

## Enter artificial Intelligence (AI) Automation
By integrating lightweight serverless react models and conversational engines directly with tools like WhatsApp Cloud API and simple CRM tables, small brands can automate up to 75% of repetitive operational tasks:
1. **24/7 Chatbots**: Answering catalog details instantly.
2. **Automated WhatsApp Checkouts**: Disbursing invoices and payment triggers.
3. **AI Graphic Synthesis**: Generating micro-seasonal ad graphics in hours.

## A Real-World ROI Proof
GreenLife Agro, a local agricultural client, integrated our customized WhatsApp cart-checkout bot. They cut human support phone fatigue by 75% while driving sales up by 145%. Learn how Nobodigonto can engineer this exact stack for your business.`,
      category: 'Automation',
      date: 'July 15, 2026',
      author: {
        name: 'Aditya Nirjhar',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80',
        role: 'Chief Engineer'
      },
      readTime: '5 min read',
      imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
      tags: ['AI Automation', 'Small Business', 'WhatsApp Webhook']
    },
    {
      id: 'b2',
      title: 'Google AI Studio in 2026: The Ultimate Engine for Custom Apps',
      slug: 'google-ai-studio-2026-ultimate-engine',
      excerpt: 'An extensive technical review of why we utilize Google AI Studio and the Gemini SDK for server-side logic in Nobodigonto client applications.',
      content: `## Why Google AI Studio Leads the Generative Horizon
For senior full-stack developers, selecting the correct machine intelligence SDK is critical. Legacy APIs are expensive, slow, and lack modern multimodal support. 

## The Gemini 3.5 Breakthrough
We utilize Google AI Studio's latest server-side endpoints because they provide unmatched contextual speed, low operational latency, and native support for complex business-schema rendering:
- **Low Overhead**: Flat API rates allow small businesses to scale.
- **Multimodal Capabilities**: Supporting both text analyses, geolocation lookups, and visual graphics.
- **Robust Security**: The Gemini API key remains 100% server-side, guarding crucial business parameters.

## Our Implementation Approach
Nobodigonto implements custom @google/genai SDK interfaces in Node/Express backends to power real-time client website audits, customer support databases, and inventory categorization models. This represents the ultimate $10,000 SaaS capability packaged for small brands.`,
      category: 'Google AI Studio',
      date: 'July 10, 2026',
      author: {
        name: 'Aditya Nirjhar',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80',
        role: 'Chief Engineer'
      },
      readTime: '6 min read',
      imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
      tags: ['Google AI Studio', 'Gemini SDK', 'Web Development']
    },
    {
      id: 'b3',
      title: '7 Technical SEO Secrets to Rank Your Small Business Site in Bangladesh',
      slug: '7-technical-seo-secrets-bangladesh',
      excerpt: 'Local search trends are highly mobile-driven. Discover how technical schema metadata and pre-rendering static HTML can push you to page 1 on Google.',
      content: `## The Mobile-First Search Landscape in Bangladesh
Over 85% of organic search volume in Bangladesh originates from mobile devices connected to varying cellular connections. If your business website takes more than 3 seconds to load, Google will demote your listing, and clients will leave.

## The 7 Technical SEO Keys We Program:
1. **JSON-LD Schema Markup**: Explicitly telling Google who you are, what you sell, and your physical coordinates.
2. **Pre-Rendered HTML Static Pages**: Eliminating heavy client-side Javascript lags.
3. **Proper Viewport Compression**: Re-scaling visual assets into webp formats.
4. **Google Search Console Indexing Queries**: Requesting manual indexing immediately on deployment.
5. **XML Sitemap Routing**: Structuring indexable parent directory paths.
6. **HTTPS SSL Certificates**: Ensuring zero connection warning indicators.
7. **Local BDT Price Tags**: Incorporating structured microdata matching national currencies.

## The Outcome
Applying these standard parameters ensures Nobodigonto client portals rank high in organic search panels, out-indexing legacy slow templates.`,
      category: 'SEO',
      date: 'July 05, 2026',
      author: {
        name: 'Sardar Rahman',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80',
        role: 'SEO Director'
      },
      readTime: '4 min read',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      tags: ['SEO', 'Mobile Optimization', 'Google Search']
    },
    {
      id: 'b4',
      title: 'ChatGPT & Prompt Strategy: A Hack Guide for Business Owners',
      slug: 'chatgpt-prompt-strategy-business',
      excerpt: 'Unlock the real power of conversational bots. A direct, copyable list of prompt recipes to automate customer reviews, ad drafts, and campaign ideas.',
      content: `## The Common Mistake in Business AI Usage
Most business owners use ChatGPT simply as a glorified search engine, typing basic queries like "write a Facebook ad". This yields generic, uninspired, low-converting copy that looks identical to competitors.

## The Core Strategy: Contextual Priming
To get premium, high-converting copywriting, you must prime the AI model with target parameters, user values, and explicit negative constraints.

## A Copyable Prime Template:
> "Act as a senior copywriting expert specializing in local e-commerce. You are writing a Facebook ad banner copy for [Brand Name]. Our target audience is [Audience Details]. Do NOT use self-praising hype words. Keep the tone humble, helpful, and value-focused. Highlight our WhatsApp direct order link: [Link]."

## Deploying Integrated Prompts
At Nobodigonto, we integrate these structured semantic rules directly inside custom backend endpoints so our clients get immediate high-quality strategy plans at the press of a single button.`,
      category: 'ChatGPT',
      date: 'June 28, 2026',
      author: {
        name: 'Aditya Nirjhar',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80',
        role: 'Chief Engineer'
      },
      readTime: '5 min read',
      imageUrl: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80',
      tags: ['ChatGPT', 'AI Prompts', 'Marketing Copy']
    }
  ];

  const categories = ['All', 'Automation', 'Google AI Studio', 'SEO', 'ChatGPT'];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative font-sans dark:text-slate-200 text-slate-800 pt-32 pb-24 overflow-hidden bg-transparent">
      {isDarkMode && (
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[130px] pointer-events-none" />
      )}

      <div className="container mx-auto px-6 max-w-6xl relative z-10 space-y-12">
        <AnimatePresence mode="wait">
          {!selectedPost ? (
            <motion.div
              key="list-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-12"
            >
              {/* Header */}
              <div className="text-center space-y-4 max-w-2xl mx-auto">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest dark:text-cyan-400 text-cyan-600 font-bold dark:bg-cyan-950/40 bg-cyan-50 px-3 py-1 rounded-full border dark:border-cyan-850 border-cyan-100">
                  Nobodigonto Intel
                </span>
                <h1 className="text-4xl md:text-5xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-tight">
                  The Digital Horizon Blog
                </h1>
                <p className="dark:text-slate-400 text-slate-600 text-sm md:text-base leading-relaxed">
                  Actionable digital strategy, technical development analyses, and SEO insights designed to empower local founders.
                </p>
              </div>

              {/* Search and Category Filter */}
              <div className="space-y-6">
                <div className="relative max-w-md mx-auto">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none dark:text-slate-500 text-slate-400">
                    <Search className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search digital topics..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full dark:bg-slate-900 bg-white border dark:border-slate-850 border-slate-200 focus:border-purple-500 rounded-xl py-3 pl-11 pr-4 dark:text-white text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition text-sm font-mono shadow-sm"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-1.5 rounded-lg text-xs font-mono transition border cursor-pointer ${
                        activeCategory === cat
                          ? 'bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white border-transparent font-bold shadow-sm'
                          : 'dark:bg-slate-900/40 bg-white dark:border-slate-800 border-slate-200 dark:text-slate-400 text-slate-600 hover:dark:text-white hover:text-slate-900'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Blog Posts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="group dark:bg-slate-900/15 bg-white border dark:border-slate-850/85 border-slate-200 hover:dark:border-purple-500/30 hover:border-purple-300 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-video relative overflow-hidden dark:bg-slate-950 bg-slate-100">
                        <img
                          src={post.imageUrl}
                          alt={post.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-103 transition duration-500"
                        />
                        <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full dark:bg-slate-950/95 bg-white/95 border dark:border-slate-800 border-slate-200 text-[10px] font-mono dark:text-cyan-400 text-cyan-600 font-bold uppercase tracking-wider shadow-sm">
                          {post.category}
                        </span>
                      </div>

                      <div className="p-6 space-y-4">
                        <div className="flex items-center gap-4 text-[10px] font-mono dark:text-slate-500 text-slate-500 uppercase tracking-wider font-semibold">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            {post.readTime}
                          </span>
                        </div>

                        <h3 className="text-xl font-display font-bold dark:text-white text-slate-900 group-hover:dark:text-purple-300 group-hover:text-purple-600 transition duration-200 leading-snug tracking-tight">
                          {post.title}
                        </h3>
                        <p className="dark:text-slate-400 text-slate-600 text-xs md:text-sm leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0 flex items-center justify-between border-t dark:border-slate-850 border-slate-100 pt-4 mt-auto">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          referrerPolicy="no-referrer"
                          className="w-7 h-7 rounded-full border dark:border-slate-800 border-slate-200"
                        />
                        <span className="text-[11px] font-mono dark:text-slate-400 text-slate-600 font-bold">{post.author.name}</span>
                      </div>
                      <button
                        onClick={() => setSelectedPost(post)}
                        className="text-xs font-bold dark:text-purple-400 text-purple-600 hover:brightness-110 flex items-center gap-1 cursor-pointer"
                      >
                        Read Article
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            /* Reading Mode View */
            <motion.div
              key="reading-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-3xl mx-auto space-y-10 text-left"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="inline-flex items-center gap-2 text-xs font-mono dark:text-slate-400 text-slate-600 hover:dark:text-white hover:text-slate-900 px-3 py-1.5 rounded-lg dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 hover:dark:border-slate-700 hover:border-slate-300 shadow-sm transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Digital Topics
              </button>

              <div className="space-y-6">
                <span className="inline-flex items-center text-xs font-mono font-bold dark:text-cyan-400 text-cyan-600 uppercase tracking-widest dark:bg-cyan-950/40 bg-cyan-50 border dark:border-cyan-800 border-cyan-200 px-3 py-1 rounded shadow-sm">
                  {selectedPost.category}
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold dark:text-white text-slate-900 leading-tight tracking-tight">
                  {selectedPost.title}
                </h1>

                {/* Author card header */}
                <div className="flex items-center justify-between border-y dark:border-slate-850 border-slate-150 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedPost.author.avatar}
                      alt={selectedPost.author.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full border dark:border-slate-800 border-slate-200"
                    />
                    <div>
                      <h4 className="text-sm font-bold dark:text-white text-slate-900">{selectedPost.author.name}</h4>
                      <p className="text-xs dark:text-slate-400 text-slate-500 font-mono">{selectedPost.author.role}</p>
                    </div>
                  </div>
                  <div className="text-xs font-mono dark:text-slate-500 text-slate-500 text-right space-y-0.5 font-semibold">
                    <div>PUBLISHED: {selectedPost.date}</div>
                    <div>ESTIMATE: {selectedPost.readTime}</div>
                  </div>
                </div>
              </div>

              {/* Splash picture */}
              <div className="aspect-video rounded-3xl overflow-hidden border dark:border-slate-900 border-slate-200 dark:bg-slate-950 bg-slate-50 shadow-md">
                <img
                  src={selectedPost.imageUrl}
                  alt={selectedPost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Structured Article body */}
              <article className="prose dark:prose-invert max-w-none dark:text-slate-300 text-slate-700 space-y-6 leading-relaxed font-sans text-sm md:text-base">
                {selectedPost.content.split('\n').map((line, idx) => {
                  const trimmed = line.trim();
                  if (!trimmed) return <div key={idx} className="h-2" />;

                  if (trimmed.startsWith('##')) {
                    return (
                      <h3 key={idx} className="text-xl md:text-2xl font-display font-bold dark:text-white text-slate-900 pt-6 border-b dark:border-slate-850 border-slate-150 pb-2 tracking-tight">
                        {trimmed.replace(/^##\s*/, '')}
                      </h3>
                    );
                  }

                  if (trimmed.startsWith('1.') || trimmed.startsWith('2.') || trimmed.startsWith('3.')) {
                    return (
                      <li key={idx} className="list-none pl-6 relative dark:text-slate-300 text-slate-700 font-sans my-2.5 leading-relaxed">
                        <span className="absolute left-1 font-mono dark:text-cyan-400 text-cyan-600 font-bold text-xs">{trimmed.match(/^\d+/)?.[0]}.</span>
                        {trimmed.replace(/^\d+\.\s*/, '')}
                      </li>
                    );
                  }

                  return <p key={idx} className="leading-relaxed">{trimmed}</p>;
                })}
              </article>

              {/* Bottom tag block */}
              <div className="flex flex-wrap gap-2 pt-6 border-t dark:border-slate-850 border-slate-150">
                {selectedPost.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 rounded dark:bg-slate-950 bg-slate-50 border dark:border-slate-850 border-slate-200 text-xs font-mono dark:text-purple-400 text-purple-600 font-semibold shadow-sm">
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
