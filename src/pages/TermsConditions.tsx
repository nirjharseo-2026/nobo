/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function TermsConditions() {
  return (
    <div className="relative font-sans dark:text-slate-200 text-slate-800 pt-32 pb-24 overflow-hidden bg-transparent">
      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-left space-y-8">
        <div className="space-y-2 border-b dark:border-slate-850 border-slate-150 pb-6">
          <h1 className="text-3xl md:text-4xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-tight">
            Terms and Conditions
          </h1>
          <p className="dark:text-slate-500 text-slate-450 text-xs font-mono font-bold uppercase tracking-wider">
            LAST UPDATED: JULY 18, 2026
          </p>
        </div>

        <div className="space-y-6 text-xs md:text-sm dark:text-slate-350 text-slate-650 leading-relaxed font-sans">
          <p>
            Welcome to <strong>Nobodigonto</strong>! These terms and conditions outline the rules and regulations for the use of Nobodigonto's Website, located at Gulshan-2, Dhaka 1212, Bangladesh.
          </p>

          <h3 className="text-base font-display font-bold dark:text-white text-slate-900 pt-4">
            1. Agreement to Terms
          </h3>
          <p>
            By accessing this website, we assume you accept these terms and conditions. Do not continue to use Nobodigonto if you do not agree to take all of the terms and conditions stated on this page.
          </p>

          <h3 className="text-base font-display font-bold dark:text-white text-slate-900 pt-4">
            2. Intellectual Property Rights
          </h3>
          <p>
            Unless otherwise stated, Nobodigonto and/or its licensors own the intellectual property rights for all material on Nobodigonto. All intellectual property rights are reserved. You may access this from Nobodigonto for your own personal use subjected to restrictions set in these terms and conditions.
          </p>
          <p>
            You must not:
          </p>
          <ul className="list-disc pl-6 space-y-2.5">
            <li>Republish, resell, or rent material from our portfolio nodes without explicit legal clearance.</li>
            <li>Copy, duplicate or plagiarize custom design components or text strategies.</li>
            <li>Use automated bot scripts to scrape our website data structures or query our Gemini API endpoints maliciously.</li>
          </ul>

          <h3 className="text-base font-display font-bold dark:text-white text-slate-900 pt-4">
            3. AI Service Auditing Disclaimer
          </h3>
          <p>
            Our "Free AI Website Audit" generates automated, heuristics-based guidelines for design, speed, and conversion structures. These analyses do not constitute a binding operational contract or guarantee direct ranking metrics on search indexes. All audits are supplied "as-is" without warranty.
          </p>

          <h3 className="text-base font-display font-bold dark:text-white text-slate-900 pt-4">
            4. Limitation of Liability
          </h3>
          <p>
            In no event shall Nobodigonto, nor any of its directors and engineers, be held liable for anything arising out of or in any way connected with your use of this website. Nobodigonto shall not be held liable for any indirect, consequential or special liability arising out of or in any way related to your use of this Website.
          </p>

          <h3 className="text-base font-display font-bold dark:text-white text-slate-900 pt-4">
            5. Governing Law
          </h3>
          <p>
            These Terms will be governed by and interpreted in accordance with the laws of Bangladesh, and you submit to the non-exclusive jurisdiction of the state and federal courts located in Bangladesh for the resolution of any disputes.
          </p>
        </div>
      </div>
    </div>
  );
}
