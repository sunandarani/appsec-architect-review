/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, ShieldCheck, ExternalLink, HelpCircle } from 'lucide-react';

export default function RequiredControlsCallout() {
  return (
    <div id="required-controls-callout-wrapper" className="space-y-4 mb-6">
      {/* Notice Message Card */}
      <div id="regulatory-controls-notice-card" className="bg-sky-50 border border-sky-200 rounded-xl p-5 shadow-3xs">
        <div className="flex gap-3">
          <div className="mt-0.5 p-1 bg-sky-100 text-sky-600 rounded">
            <ShieldCheck className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 id="controls-notice-title" className="font-bold text-slate-800 text-sm leading-tight mb-1">
              Security Architecture Review (SAR) Gateway Minimum Alignment Controls Notice
            </h4>
            <p id="controls-notice-body" className="text-xs text-slate-600 leading-relaxed">
              Based on the selected application type, the security controls listed below must be reviewed and met before the application can proceed through the Security Architecture Review (SAR) process. Please complete the checklist, upload required evidence, and resolve any critical gaps before submission. If you still have questions or need clarification, please reach out to the InfoSec team.
            </p>
          </div>
        </div>
      </div>

      {/* InfoSec Help Card */}
      <div id="infosec-helpdesk-card" className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex gap-3">
            <div className="mt-0.5 p-1.5 bg-slate-800 text-slate-300 rounded">
              <HelpCircle className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <h4 id="help-card-title" className="font-bold text-slate-100 text-sm leading-tight flex items-center gap-1.5">
                Need Help or Security Guidance?
              </h4>
              <p id="help-card-body" className="text-xs text-slate-300 mt-1">
                Contact the InfoSec team for guidance on your Security Architecture Review (SAR) requirements, security controls, risk exceptions, or evidence expectations.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <a 
              id="help-email-anchor"
              href="mailto:infosec-sar@enterprise.inc" 
              className="px-3.5 py-1.5 bg-sky-500 hover:bg-sky-600 text-slate-950 rounded-lg text-xs font-bold transition-all inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              Email InfoSec
            </a>
            <a 
              id="help-confluence-btn"
              href="#wiki-guide"
              className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 hover:border-slate-600 rounded-lg text-xs font-bold transition-all inline-flex items-center gap-1.5"
            >
              Wiki Guide
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
