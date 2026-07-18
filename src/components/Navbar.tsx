/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Sparkles, MessageSquare } from 'lucide-react';
import { PageId, Route } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenConsultation: () => void;
}

export default function Navbar({
  currentPage,
  onNavigate,
  isDarkMode,
  onToggleTheme,
  onOpenConsultation,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const routes: Route[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'case-studies', label: 'Case Studies' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleRouteClick = (id: PageId) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 dark:bg-[#0F172A]/85 bg-white/85 backdrop-blur-md border-b dark:border-slate-900/60 border-slate-200/60">
      <div className="container mx-auto px-6 max-w-7xl h-20 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleRouteClick('home')}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
          id="logo-btn"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Sparkles className="w-4 h-4 text-white group-hover:rotate-12 transition-transform duration-300" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-none">
              Nobodigonto
            </h1>
            <p className="text-[9px] font-mono tracking-widest text-[#06B6D4] uppercase leading-none mt-1 font-bold">
              Powered by AI
            </p>
          </div>
        </button>

        {/* Desktop Route Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {routes.map((route) => (
            <button
              key={route.id}
              onClick={() => handleRouteClick(route.id)}
              className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider font-semibold transition cursor-pointer ${
                currentPage === route.id
                  ? 'dark:text-white text-slate-900 dark:bg-slate-900 bg-slate-100 border dark:border-slate-800 border-slate-200'
                  : 'dark:text-slate-400 text-slate-500 dark:hover:text-white hover:text-slate-900 hover:bg-slate-100/50 dark:hover:bg-slate-900/40'
              }`}
            >
              {route.label}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg dark:bg-slate-900 bg-slate-100 border dark:border-slate-800 border-slate-200 dark:text-slate-300 text-slate-600 dark:hover:text-white hover:text-slate-900 transition cursor-pointer"
            id="theme-toggle-desktop"
            title="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-4.5 h-4.5 text-yellow-400" /> : <Moon className="w-4.5 h-4.5 text-cyan-500" />}
          </button>

          {/* Book Call */}
          <button
            onClick={onOpenConsultation}
            className="px-6 py-2.5 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white rounded-full font-display font-semibold text-xs tracking-wider transition-all duration-300 hover:brightness-110 active:scale-95 shadow-lg shadow-purple-500/10 cursor-pointer"
            id="contact-consult-btn-desktop"
          >
            Start Project
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg dark:bg-slate-900 bg-slate-100 border dark:border-slate-800 border-slate-200 dark:text-slate-300 text-slate-600 dark:hover:text-white hover:text-slate-900 cursor-pointer"
            id="theme-toggle-mobile"
          >
            {isDarkMode ? <Sun className="w-4.5 h-4.5 text-yellow-400" /> : <Moon className="w-4.5 h-4.5 text-cyan-500" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg dark:bg-slate-900 bg-slate-100 border dark:border-slate-800 border-slate-200 dark:text-slate-400 text-slate-600 dark:hover:text-white hover:text-slate-900 cursor-pointer"
            id="mobile-menu-toggle"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden dark:bg-[#0F172A] bg-white border-b dark:border-slate-900 border-slate-200 text-left overflow-hidden z-30"
          >
            <div className="px-6 py-6 space-y-3 flex flex-col">
              {routes.map((route) => (
                <button
                  key={route.id}
                  onClick={() => handleRouteClick(route.id)}
                  className={`py-2.5 px-4 rounded-xl text-xs font-mono uppercase tracking-wider text-left transition ${
                    currentPage === route.id
                      ? 'dark:text-white text-slate-900 dark:bg-slate-900 bg-slate-100 font-bold border dark:border-slate-800 border-slate-200'
                      : 'dark:text-slate-400 text-slate-600 dark:hover:text-white hover:text-slate-900 dark:hover:bg-slate-900/40 hover:bg-slate-100/40'
                  }`}
                >
                  {route.label}
                </button>
              ))}
              <div className="pt-4 border-t dark:border-slate-900 border-slate-200">
                <button
                  onClick={() => {
                    onOpenConsultation();
                    setIsOpen(false);
                  }}
                  className="w-full text-center py-3 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white rounded-full font-display font-semibold text-xs tracking-wider shadow cursor-pointer"
                >
                  Book Free Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
