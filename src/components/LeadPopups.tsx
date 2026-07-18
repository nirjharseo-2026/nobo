/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Sparkles,
  Search,
  FileText,
  Download,
  CheckCircle,
  AlertCircle,
  MessageCircle,
  Send,
  HelpCircle,
  Code,
  LineChart,
  Smartphone
} from 'lucide-react';

interface LeadPopupsProps {
  isAuditOpen: boolean;
  onCloseAudit: () => void;
  isConsultationOpen: boolean;
  onCloseConsultation: () => void;
  isDarkMode: boolean;
  onOpenConsultation?: () => void;
}

// Simple Custom Markdown to JSX Renderer
function StyledAuditMarkdown({ content }: { content: string }) {
  const lines = content.split('\n');
  return (
    <div className="space-y-4 font-sans text-sm md:text-base">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-2" />;

        // Headings: ### Heading or ## Heading
        if (trimmed.startsWith('###')) {
          return (
            <h4 key={idx} className="text-lg font-bold text-purple-400 mt-6 mb-2 tracking-tight flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
              {trimmed.replace(/^###\s*/, '')}
            </h4>
          );
        }
        if (trimmed.startsWith('##')) {
          return (
            <h3 key={idx} className="text-xl font-bold text-cyan-400 border-b border-slate-700/50 pb-2 mt-8 mb-4 tracking-tight">
              {trimmed.replace(/^##\s*/, '')}
            </h3>
          );
        }
        if (trimmed.startsWith('#')) {
          return (
            <h2 key={idx} className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 tracking-tight mt-8 mb-4">
              {trimmed.replace(/^#\s*/, '')}
            </h2>
          );
        }

        // Lists: - Item or * Item
        if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
          const itemText = trimmed.replace(/^[-*]\s*/, '');
          // Parse bold inline **text**
          return (
            <li key={idx} className="list-none pl-6 relative text-slate-300">
              <span className="absolute left-1 top-2.5 w-1.5 h-1.5 rounded-full bg-purple-500" />
              {renderInlineBold(itemText)}
            </li>
          );
        }

        // Bullet point lists
        if (/^\d+\./.test(trimmed)) {
          const itemText = trimmed.replace(/^\d+\.\s*/, '');
          return (
            <li key={idx} className="list-none pl-6 relative text-slate-300">
              <span className="absolute left-1 font-mono text-xs text-cyan-400 font-bold">{trimmed.match(/^\d+/)?.[0]}.</span>
              {renderInlineBold(itemText)}
            </li>
          );
        }

        // Code blocks/cards or highlights
        if (trimmed.startsWith('>') ) {
          return (
            <blockquote key={idx} className="border-l-4 border-cyan-500 bg-slate-900/60 p-4 rounded-r-lg my-4 italic text-slate-300">
              {renderInlineBold(trimmed.replace(/^>\s*/, ''))}
            </blockquote>
          );
        }

        // Standard Paragraph
        return (
          <p key={idx} className="text-slate-300 leading-relaxed">
            {renderInlineBold(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

function renderInlineBold(text: string) {
  const parts = text.split(/\*\*([\s\S]*?)\*\*/g);
  return parts.map((part, index) => {
    // Every odd index was surrounded by **
    if (index % 2 === 1) {
      return (
        <strong key={index} className="text-white font-semibold">
          {part}
        </strong>
      );
    }
    return part;
  });
}

export default function LeadPopups({
  isAuditOpen,
  onCloseAudit,
  isConsultationOpen,
  onCloseConsultation,
  isDarkMode,
  onOpenConsultation,
}: LeadPopupsProps) {
  // Website Audit Modal States
  const [auditUrl, setAuditUrl] = useState('');
  const [auditEmail, setAuditEmail] = useState('');
  const [businessType, setBusinessType] = useState('E-commerce / Retail');
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditStepIndex, setAuditStepIndex] = useState(0);
  const [auditResult, setAuditResult] = useState<string | null>(null);
  const [auditError, setAuditError] = useState<string | null>(null);

  // Exit Intent Popup States
  const [isExitIntentOpen, setIsExitIntentOpen] = useState(false);
  const [exitEmail, setExitEmail] = useState('');
  const [exitGuideDownloaded, setExitGuideDownloaded] = useState(false);
  const [exitLoading, setExitLoading] = useState(false);

  // Marketing Guide Download Modal (Triggers from other buttons)
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [guideEmail, setGuideEmail] = useState('');
  const [guideDownloaded, setGuideDownloaded] = useState(false);
  const [guideLoading, setGuideLoading] = useState(false);

  // 1-on-1 Consultation Booking Modal States
  const [consultName, setConsultName] = useState('');
  const [consultEmail, setConsultEmail] = useState('');
  const [consultPhone, setConsultPhone] = useState('');
  const [consultWebsite, setConsultWebsite] = useState('');
  const [consultSlot, setConsultSlot] = useState('Tomorrow - 3:00 PM (Dhaka Time)');
  const [consultLoading, setConsultLoading] = useState(false);
  const [consultSubmitted, setConsultSubmitted] = useState(false);
  const [consultError, setConsultError] = useState<string | null>(null);

  // Reset audit parameters on parent open
  useEffect(() => {
    if (isAuditOpen) {
      setAuditResult(null);
      setAuditError(null);
      setAuditLoading(false);
    }
  }, [isAuditOpen]);

  // Exit Intent Listener
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger when cursor leaves window from the top (usually meaning moving to address bar or tabs)
      if (e.clientY < 20) {
        const hasShownExit = localStorage.getItem('shown_exit_intent_nobodigonto');
        if (!hasShownExit) {
          setIsExitIntentOpen(true);
          localStorage.setItem('shown_exit_intent_nobodigonto', 'true');
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Multi-step loading stages for the AI website audit
  const auditSteps = [
    'Initializing secure connection to domain parameters...',
    'Analyzing Google PageSpeed benchmarks & SEO indexing schemas...',
    'Evaluating UI/UX frameworks, navigation flow & responsiveness...',
    'Mapping lead-capture forms, calls-to-action & branding density...',
    'Querying Gemini AI strategy model for growth recommendation metrics...',
    'Synthesizing personalized Digital Horizon Strategy & audit dossier...',
  ];

  useEffect(() => {
    if (!auditLoading) return;
    const interval = setInterval(() => {
      setAuditStepIndex((prev) => {
        if (prev < auditSteps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 2800);
    return () => clearInterval(interval);
  }, [auditLoading]);

  // Trigger Website Audit
  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditUrl || !auditEmail) return;

    setAuditLoading(true);
    setAuditStepIndex(0);
    setAuditResult(null);
    setAuditError(null);

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: auditUrl, email: auditEmail, businessType }),
      });

      if (!response.ok) {
        throw new Error('Failed to complete audit. Please check your credentials and try again.');
      }

      const data = await response.json();
      if (data.success) {
        setAuditResult(data.report);
      } else {
        setAuditError(data.error || 'The audit model returned an invalid structure.');
      }
    } catch (err: any) {
      setAuditError(err?.message || 'A network error occurred. Please try again.');
    } finally {
      setAuditLoading(false);
    }
  };

  // Guide Popup Submit
  const handleGuideSubmit = async (e: React.FormEvent, isExit: boolean) => {
    e.preventDefault();
    const email = isExit ? exitEmail : guideEmail;
    if (!email) return;

    if (isExit) setExitLoading(true);
    else setGuideLoading(true);

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, type: 'guide_download' }),
      });

      if (isExit) {
        setExitGuideDownloaded(true);
      } else {
        setGuideDownloaded(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setExitLoading(false);
      setGuideLoading(false);
    }
  };

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultName || !consultEmail || !consultPhone) return;
    setConsultLoading(true);
    setConsultError(null);
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: consultEmail,
          name: consultName,
          phone: consultPhone,
          website: consultWebsite,
          slot: consultSlot,
          type: 'consultation_booking'
        }),
      });
      if (!response.ok) {
        throw new Error('Failed to schedule booking. Please try again.');
      }
      setConsultSubmitted(true);
    } catch (err: any) {
      setConsultError(err?.message || 'A transmission error occurred.');
    } finally {
      setConsultLoading(false);
    }
  };

  const handleCloseAuditModal = () => {
    if (onCloseAudit) onCloseAudit();
  };

  return (
    <>
      {/* 1. Website Audit Modal */}
      <AnimatePresence>
        {isAuditOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
              onClick={handleCloseAuditModal}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-4xl bg-slate-900/90 border border-purple-500/30 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col my-8 max-h-[85vh]"
              id="audit-modal"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/20">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-white leading-tight">
                      Nobodigonto AI Audit Engine
                    </h3>
                    <p className="text-xs text-cyan-400 font-mono tracking-wider uppercase">
                      Gemini 3.5 Active Intelligence
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleCloseAuditModal}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors duration-200"
                  id="close-audit"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="p-6 md:p-8 overflow-y-auto flex-1 custom-scrollbar">
                {!auditLoading && !auditResult && !auditError && (
                  <div className="max-w-xl mx-auto space-y-6">
                    <div className="text-center space-y-2">
                      <h4 className="text-2xl font-bold text-white tracking-tight">
                        Receive a Professional Website Audit in 60 Seconds
                      </h4>
                      <p className="text-slate-400 text-sm">
                        Our proprietary AI audit engine scans your URL parameters and generates custom user experience benchmarks, SEO score analysis, and a personalized lead-generation automation plan.
                      </p>
                    </div>

                    <form onSubmit={handleAuditSubmit} className="space-y-4 pt-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                          Your Website URL
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-purple-400">
                            <Search className="w-5 h-5" />
                          </div>
                          <input
                            type="text"
                            required
                            placeholder="e.g., https://mybusiness.com"
                            value={auditUrl}
                            onChange={(e) => setAuditUrl(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 focus:border-purple-500 rounded-xl py-3 pl-11 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all font-mono text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                            Business / Industry Type
                          </label>
                          <select
                            value={businessType}
                            onChange={(e) => setBusinessType(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 focus:border-purple-500 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all text-sm"
                          >
                            <option>E-commerce / Retail</option>
                            <option>Professional Services (Agency, Law, Consulting)</option>
                            <option>Tech & SaaS Startups</option>
                            <option>Local Business (Restaurant, Gym, Salon)</option>
                            <option>Healthcare & Medical Practices</option>
                            <option>Real Estate & Construction</option>
                            <option>Non-profit & Education</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                            Deliver Report to (Email)
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="e.g., owner@mybusiness.com"
                            value={auditEmail}
                            onChange={(e) => setAuditEmail(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 focus:border-purple-500 rounded-xl py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all text-sm"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 cursor-pointer group transition-all duration-300"
                        id="submit-audit"
                      >
                        <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                        Analyze My Website & Build AI Plan
                      </button>
                    </form>

                    {/* Trust banner */}
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800 text-center text-xs text-slate-400 font-mono">
                      <div>
                        <span className="block text-cyan-400 font-bold mb-1">100% FREE</span>
                        No Credit Card Required
                      </div>
                      <div>
                        <span className="block text-cyan-400 font-bold mb-1">REAL-TIME</span>
                        Driven by Live Context
                      </div>
                      <div>
                        <span className="block text-cyan-400 font-bold mb-1">IMMEDIATE</span>
                        Actionable Tactics
                      </div>
                    </div>
                  </div>
                )}

                {/* Loading Dashboard */}
                {auditLoading && (
                  <div className="max-w-lg mx-auto py-12 flex flex-col items-center text-center space-y-6">
                    <div className="relative w-24 h-24">
                      {/* Animated Concentric Rings */}
                      <div className="absolute inset-0 rounded-full border border-purple-500/20 animate-ping" />
                      <div className="absolute -inset-2 rounded-full border-2 border-cyan-500/20 animate-pulse" />
                      <div className="absolute inset-2 rounded-full border-t-2 border-r-2 border-purple-500 animate-spin" />
                      <div className="absolute inset-4 rounded-full border-b-2 border-l-2 border-cyan-400 animate-spin" style={{ animationDirection: 'reverse' }} />
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-950 rounded-full">
                        <CpuIcon className="w-8 h-8 text-cyan-400 animate-bounce" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xl font-bold text-white tracking-tight">
                        AI Scanning Live Web Infrastructure...
                      </h4>
                      <p className="text-xs text-purple-400 font-mono uppercase tracking-wider">
                        Running node diagnostics
                      </p>
                    </div>

                    {/* Step Timeline Indicator */}
                    <div className="w-full bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-3.5 text-left font-mono text-xs">
                      {auditSteps.map((step, idx) => {
                        const isDone = idx < auditStepIndex;
                        const isCurrent = idx === auditStepIndex;
                        return (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="shrink-0">
                              {isDone ? (
                                <CheckCircle className="w-4.5 h-4.5 text-emerald-400" />
                              ) : isCurrent ? (
                                <div className="w-4.5 h-4.5 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
                              ) : (
                                <HelpCircle className="w-4.5 h-4.5 text-slate-600" />
                              )}
                            </div>
                            <span
                              className={`${
                                isDone
                                  ? 'text-slate-400 line-through'
                                  : isCurrent
                                  ? 'text-cyan-300 font-semibold animate-pulse'
                                  : 'text-slate-600'
                              }`}
                            >
                              {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Error Screen */}
                {auditError && (
                  <div className="max-w-md mx-auto py-8 text-center space-y-6">
                    <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 mx-auto border border-red-500/20">
                      <AlertCircle className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xl font-bold text-white">Analysis Interrupted</h4>
                      <p className="text-slate-400 text-sm">{auditError}</p>
                    </div>
                    <button
                      onClick={() => {
                        setAuditError(null);
                        setAuditResult(null);
                        setAuditLoading(false);
                      }}
                      className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-semibold transition"
                    >
                      Retry Analysis
                    </button>
                  </div>
                )}

                {/* Audit Results Dashboard */}
                {auditResult && (
                  <div className="space-y-6">
                    <div className="bg-slate-950/60 p-6 border border-cyan-500/30 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
                      <div>
                        <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-800 px-2 py-1 rounded">
                          AUDIT COMPLETED
                        </span>
                        <h4 className="text-2xl font-bold text-white tracking-tight mt-2">
                          Growth Strategy Dossier for: <span className="text-purple-400 font-mono font-normal text-xl">{auditUrl}</span>
                        </h4>
                        <p className="text-slate-400 text-sm mt-1">
                          Generated securely using Google Gemini 3.5 live contextual models.
                        </p>
                      </div>
                      <div className="flex gap-2.5 shrink-0">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(auditResult);
                            alert('Audit report content copied to clipboard!');
                          }}
                          className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-semibold flex items-center gap-2 transition"
                        >
                          <FileText className="w-4.5 h-4.5" />
                          Copy Report
                        </button>
                        <button
                          onClick={() => {
                            onCloseAudit();
                            if (onOpenConsultation) {
                              onOpenConsultation();
                            } else {
                              // Fallback trigger via clicking page buttons
                              const btn = document.getElementById('navbar-book-btn');
                              if (btn) btn.click();
                            }
                          }}
                          className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-cyan-500 text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-purple-500/20 hover:brightness-110 transition"
                        >
                          <Send className="w-4.5 h-4.5 animate-pulse" />
                          Claim Consultation
                        </button>
                      </div>
                    </div>

                    <div className="bg-slate-950 border border-slate-800 p-6 md:p-8 rounded-xl max-w-none shadow-inner overflow-x-auto text-left">
                      <StyledAuditMarkdown content={auditResult} />
                    </div>

                    <div className="text-center text-xs text-slate-500 italic">
                      This report evaluates high-level digital marketing heuristics and speed metrics. Book a call with our technical leads to perform a deep-code integration audit.
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Exit Intent Popup (E-Book Guide Offering) */}
      <AnimatePresence>
        {isExitIntentOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
              onClick={() => setIsExitIntentOpen(false)}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative w-full max-w-lg bg-slate-900 border-2 border-purple-500/40 rounded-2xl shadow-2xl p-6 md:p-8 text-center z-10 space-y-6"
              id="exit-intent-modal"
            >
              <button
                onClick={() => setIsExitIntentOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
                id="close-exit"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center text-white mx-auto shadow-lg shadow-purple-500/25">
                <FileText className="w-8 h-8 animate-pulse" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/40 border border-cyan-800 px-2 py-0.5 rounded">
                  EXCLUSIVE VISITOR REWARD
                </span>
                <h3 className="text-2xl font-display font-extrabold text-white">
                  Wait! Claim Your Free AI Automation Blueprint E-Book
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Before you leave, grab our elite guide: <strong className="text-white">"Small Business AI Mastery in 2026"</strong>. Learn how to cut development and marketing overheads by 60% with simple workflows.
                </p>
              </div>

              {!exitGuideDownloaded ? (
                <form onSubmit={(e) => handleGuideSubmit(e, true)} className="space-y-3.5 text-left">
                  <input
                    type="email"
                    required
                    placeholder="Enter your primary email address"
                    value={exitEmail}
                    onChange={(e) => setExitEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-purple-500 rounded-xl py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all text-sm font-mono text-center"
                  />
                  <button
                    type="submit"
                    disabled={exitLoading}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
                    id="submit-guide-exit"
                  >
                    {exitLoading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Download className="w-5 h-5" />
                        Instantly Download Blueprint (PDF)
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-4">
                  <div className="text-emerald-400 font-bold flex items-center justify-center gap-2 text-sm">
                    <CheckCircle className="w-5 h-5" />
                    Success! E-Book Dispatched to your inbox.
                  </div>
                  <a
                    href="https://arxiv.org/pdf/2303.18223" // Placeholder PDF or direct guide download link
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="block w-full text-center bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-3 px-4 rounded-lg text-sm shadow transition"
                  >
                    Open PDF Blueprint Now
                  </a>
                </div>
              )}

              <div className="text-[10px] text-slate-500 font-mono">
                We safeguard your data. No spam. Unsubscribe anytime.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2.5 1-on-1 Consultation Booking Modal */}
      <AnimatePresence>
        {isConsultationOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
              onClick={onCloseConsultation}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-xl bg-slate-900 border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col my-8 max-h-[90vh]"
              id="consultation-modal"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-900/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-cyan-500/20">
                    <MessageCircle className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold text-white leading-tight">
                      Schedule 1-on-1 AI Strategy Call
                    </h3>
                    <p className="text-[10px] text-cyan-400 font-mono tracking-wider uppercase">
                      Nobodigonto Growth Counsel
                    </p>
                  </div>
                </div>
                <button
                  onClick={onCloseConsultation}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                  id="close-consultation"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
                {!consultSubmitted ? (
                  <div className="space-y-5">
                    <div className="text-center md:text-left space-y-1">
                      <h4 className="text-xl font-bold text-white tracking-tight">
                        Lock In Your Free Horizon Counsel Session
                      </h4>
                      <p className="text-slate-400 text-xs">
                        Sit down with our technology strategists for 30 minutes. We'll map your custom web development, digital marketing, or custom AI agents blueprint with zero commitments.
                      </p>
                    </div>

                    {consultError && (
                      <div className="p-3.5 bg-red-950/40 border border-red-500/30 text-red-400 rounded-xl text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{consultError}</span>
                      </div>
                    )}

                    <form onSubmit={handleConsultSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                            Full Name
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g., Sadman Sakib"
                            value={consultName}
                            onChange={(e) => setConsultName(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2.5 px-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                            Business Email
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="e.g., owner@business.com"
                            value={consultEmail}
                            onChange={(e) => setConsultEmail(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2.5 px-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                            WhatsApp / Phone Number
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g., +880 1700-000000"
                            value={consultPhone}
                            onChange={(e) => setConsultPhone(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2.5 px-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                            Website / Social Link (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g., https://mybusiness.com"
                            value={consultWebsite}
                            onChange={(e) => setConsultWebsite(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2.5 px-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-mono"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                          Select Strategic Time Slot
                        </label>
                        <select
                          value={consultSlot}
                          onChange={(e) => setConsultSlot(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl py-2.5 px-3.5 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all text-sm"
                        >
                          <option>Tomorrow - 3:00 PM (Dhaka Time / UTC+6)</option>
                          <option>Tomorrow - 6:00 PM (Dhaka Time / UTC+6)</option>
                          <option>In 2 days - 11:00 AM (Dhaka Time / UTC+6)</option>
                          <option>In 2 days - 4:00 PM (Dhaka Time / UTC+6)</option>
                          <option>Next Monday - 10:00 AM (Dhaka Time / UTC+6)</option>
                          <option>Next Monday - 2:00 PM (Dhaka Time / UTC+6)</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        disabled={consultLoading}
                        className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold py-3 px-4 rounded-xl shadow-lg shadow-cyan-500/10 flex items-center justify-center gap-2 cursor-pointer transition duration-300"
                        id="submit-consultation-booking"
                      >
                        {consultLoading ? (
                          <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <>
                            <CheckCircle className="w-5 h-5" />
                            Book Free Strategy Session
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="text-center py-8 space-y-6 max-w-sm mx-auto">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 mx-auto border border-emerald-500/20">
                      <CheckCircle className="w-10 h-10 animate-bounce" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-2xl font-bold text-white tracking-tight">Strategy Slot Locked!</h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Excellent decision, <strong className="text-white">{consultName}</strong>. Your appointment on <strong>{consultSlot}</strong> has been secured in our primary calendars.
                      </p>
                      <p className="text-slate-400 text-xs">
                        A detailed Google Meet invite and baseline questionnaire have been dispatched to <span className="text-cyan-400 font-mono">{consultEmail}</span>.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setConsultSubmitted(false);
                        setConsultName('');
                        setConsultEmail('');
                        setConsultPhone('');
                        setConsultWebsite('');
                        onCloseConsultation();
                      }}
                      className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-semibold transition"
                    >
                      Close Window
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Floating WhatsApp CTA Button (Bengali/English responsive target) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3.5 pointer-events-none">
        {/* Help tooltip message */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: [0, 1, 1, 1], x: [20, 0, 0, 0] }}
          transition={{ delay: 5, duration: 1 }}
          className="bg-slate-900 border border-slate-700/50 text-white text-xs py-2.5 px-3.5 rounded-xl shadow-xl pointer-events-auto shrink-0 flex items-center gap-2 border-l-4 border-emerald-500 max-w-xs"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
          <span className="font-sans">
            Need fast help? Chat on <strong>WhatsApp</strong> instantly!
          </span>
        </motion.div>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/8801700000000?text=Hello%20Nobodigonto%20AI,%20I%20am%20interested%20in%20an%20AI-powered%20website%20and%20marketing%20solution."
          target="_blank"
          rel="noreferrer"
          referrerPolicy="no-referrer"
          className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 pointer-events-auto cursor-pointer relative group"
          id="whatsapp-floating-btn"
          title="Chat on WhatsApp"
        >
          <span className="absolute -inset-1 rounded-full bg-emerald-400/20 animate-ping group-hover:opacity-0" />
          <MessageCircle className="w-7 h-7" />
        </a>
      </div>
    </>
  );
}

// Icon fallbacks inside module
function CpuIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <path d="M9 1v3" />
      <path d="M15 1v3" />
      <path d="M9 20v3" />
      <path d="M15 20v3" />
      <path d="M20 9h3" />
      <path d="M20 15h3" />
      <path d="M1 9h3" />
      <path d="M1 15h3" />
    </svg>
  );
}
