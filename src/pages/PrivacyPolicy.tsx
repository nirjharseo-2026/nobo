/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="relative font-sans dark:text-slate-200 text-slate-800 pt-32 pb-24 overflow-hidden bg-transparent">
      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-left space-y-8">
        <div className="space-y-2 border-b dark:border-slate-850 border-slate-150 pb-6">
          <h1 className="text-3xl md:text-4xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-tight">
            Privacy Policy
          </h1>
          <p className="dark:text-slate-500 text-slate-450 text-xs font-mono font-bold uppercase tracking-wider">
            LAST UPDATED: JULY 18, 2026
          </p>
        </div>

        <div className="space-y-6 text-xs md:text-sm dark:text-slate-350 text-slate-650 leading-relaxed font-sans">
          <p>
            At <strong>Nobodigonto</strong>, accessible from https://nobodigonto.ai and our associated subdomains, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Nobodigonto and how we use it.
          </p>

          <h3 className="text-base font-display font-bold dark:text-white text-slate-900 pt-4">
            1. Consent
          </h3>
          <p>
            By using our website, you hereby consent to our Privacy Policy and agree to its terms. If you do not agree with any of these guidelines, please restrict your access to our portal nodes.
          </p>

          <h3 className="text-base font-display font-bold dark:text-white text-slate-900 pt-4">
            2. Information We Collect
          </h3>
          <p>
            The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information:
          </p>
          <ul className="list-disc pl-6 space-y-2.5">
            <li>
              <strong>Intake Metadata</strong>: When you submit our project contact forms or register for a free website audit, we collect your Name, Email, Phone number, Business sector, and requirements description.
            </li>
            <li>
              <strong>Audit Domain Parameters</strong>: When you use our instant AI Audit Engine, we record your website URL parameters to run automated performance, schema indexing, and UX checks.
            </li>
            <li>
              <strong>Cookies and Web Logs</strong>: We track basic browser cookies and Google Analytics/Microsoft Clarity parameters to optimize page speed benchmarks.
            </li>
          </ul>

          <h3 className="text-base font-display font-bold dark:text-white text-slate-900 pt-4">
            3. How We Use Your Information
          </h3>
          <p>
            We use the collected metadata to:
          </p>
          <ul className="list-disc pl-6 space-y-2.5">
            <li>Provide, operate, and maintain our web nodes and auditing widgets.</li>
            <li>Improve, personalize, and expand our digital products.</li>
            <li>Analyze and understand how visitors interact with our subpages.</li>
            <li>Develop new AI-driven features, services, and automation routes.</li>
            <li>Communicate with you regarding project intakes, calendars, or support issues.</li>
          </ul>

          <h3 className="text-base font-display font-bold dark:text-white text-slate-900 pt-4">
            4. Data Security & Gemini SDK Privacy
          </h3>
          <p>
            All website audits and data processing parameters handled by the Gemini 3.5 API are proxies through secure backend servers. Your private emails or phone logs are never sent to external third-party marketing brokers or shared with public artificial intelligence training buckets.
          </p>

          <h3 className="text-base font-display font-bold dark:text-white text-slate-900 pt-4">
            5. Contact Information
          </h3>
          <p>
            If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact our legal leads at: <strong>nirjhar.seo@gmail.com</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
