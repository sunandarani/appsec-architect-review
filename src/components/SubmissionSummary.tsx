/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Building, User, AlertTriangle, CheckSquare, FileWarning, 
  HelpCircle, MessageSquare, ShieldAlert, Send, FileCheck, Check 
} from 'lucide-react';
import { ServiceNowApp, ChecklistItem, UserChecklistState } from '../types';

interface SubmissionSummaryProps {
  app: ServiceNowApp | null;
  items: ChecklistItem[];
  answers: Record<string, UserChecklistState>;
  overallComments: string;
  onOverallCommentsChange: (text: string) => void;
  onSubmit: () => void;
  onBack: () => void;
}

export default function SubmissionSummary({
  app,
  items,
  answers,
  overallComments,
  onOverallCommentsChange,
  onSubmit,
  onBack
}: SubmissionSummaryProps) {
  if (!app) {
    return (
      <div id="no-app-summary-view" className="text-center py-10 bg-white border rounded-xl">
        <p className="text-slate-500">Please select an application to view the submission summary.</p>
      </div>
    );
  }

  // Calculate stats
  const totalItems = items.length;
  const answersList = Object.values(answers);
  const answeredCount = answersList.filter(ans => ans.status !== 'Unanswered').length;
  const completedCount = answersList.filter(ans => ans.status === 'Complete').length;
  const naCount = answersList.filter(ans => ans.status === 'Not Applicable').length;
  const needsHelpList = items.filter(item => answers[item.id]?.status === 'Needs Help');
  
  // Required items missing evidence count
  const missingEvidenceList = items.filter(item => {
    const ans = answers[item.id];
    return item.required && ans?.status === 'Complete' && !ans.uploadedFileName;
  });

  // Calculate true completion: (Complete + N/A) / Total items
  const completionPercentage = Math.round(((completedCount + naCount) / totalItems) * 100) || 0;

  // Validation Check Rules:
  const isAppSelected = !!app.appId;
  const isAppTypeAvailable = !!app.applicationType;
  const isBusinessOwnerPopulated = !!app.businessOwner;
  const isTechnicalOwnerPopulated = !!app.technicalOwner;
  const isDataClassificationPopulated = !!app.dataClassification;
  
  // Required items must be answered (not unanswered)
  const unansweredRequiredItems = items.filter(item => {
    const ans = answers[item.id];
    return item.required && (!ans || ans.status === 'Unanswered');
  });
  const allRequiredAnswered = unansweredRequiredItems.length === 0;

  // Evidence must be uploaded for required items that are marked Complete
  const allEvidenceUploaded = missingEvidenceList.length === 0;

  // Items marked as Needs Help should include comments
  const needsHelpWithMissingComments = needsHelpList.filter(item => {
    const ans = answers[item.id];
    return !ans?.comment || ans.comment.trim().length === 0;
  });
  const allNeedsHelpHaveComments = needsHelpWithMissingComments.length === 0;

  // Can submit?
  const isValidToSubmit = 
    isAppSelected && 
    isAppTypeAvailable && 
    isBusinessOwnerPopulated && 
    isTechnicalOwnerPopulated && 
    isDataClassificationPopulated && 
    allRequiredAnswered && 
    allEvidenceUploaded && 
    allNeedsHelpHaveComments;

  return (
    <div id="submission-summary-wrapper" className="space-y-6">
      <div className="bg-slate-950 text-white rounded-xl p-6 shadow-md border border-slate-900">
        <h2 id="summary-section-title" className="text-xl font-bold tracking-tight mb-2">3. Review Security Architecture Review (SAR) Submission Summary</h2>
        <p className="text-xs text-slate-400">
          A <strong>Security Architecture Review (SAR)</strong> is the formal evaluation of your application's security posture. Double-check imported metadata fields and resolve any blocking validation indicators before submitting your initial intake to InfoSec.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Key Information & Stats */}
        <div className="lg:col-span-2 space-y-6">
          {/* Metadata Card */}
          <div id="summary-metadata-card" className="bg-white border text-sm border-slate-200 rounded-xl p-6 shadow-3xs">
            <h3 className="font-semibold text-slate-800 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
              <Building className="w-4 h-4 text-slate-500" />
              ServiceNow Imported Metadata
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 rounded-lg">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Application Name</span>
                <span className="font-bold text-slate-800">{app.appName}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Application IDs</span>
                <span className="font-mono font-bold text-slate-800">{app.appId}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Application Type</span>
                <span className="font-semibold text-sky-700">{app.applicationType}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Hosting Model</span>
                <span className="font-semibold text-slate-700">{app.hostingModel}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Business Criticality</span>
                <span className="font-semibold text-amber-750">{app.businessCriticality}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Data Classification</span>
                <span className="font-semibold text-rose-700">{app.dataClassification}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Business Owner</span>
                <span className="font-semibold text-slate-700">{app.businessOwner}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Technical Owner</span>
                <span className="font-semibold text-slate-700">{app.technicalOwner}</span>
              </div>
            </div>
          </div>

          {/* Actionable items list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Needs Help Section */}
            <div id="summary-help-section" className="bg-white border border-slate-200 rounded-xl p-5 shadow-3xs">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5 text-amber-600">
                <HelpCircle className="w-4.5 h-4.5 text-amber-500" />
                Needs Help Items ({needsHelpList.length})
              </h4>
              
              {needsHelpList.length === 0 ? (
                <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-lg">No checklist items currently flagged as "Needs Help". All controls are clear of active blocker requests.</p>
              ) : (
                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {needsHelpList.map(item => {
                    const ans = answers[item.id];
                    return (
                      <div key={item.id} className="p-2.5 bg-amber-50/50 border border-amber-150 rounded text-xs">
                        <span className="font-semibold text-slate-800 block mb-1 font-mono text-[11px]">{item.id}: {item.title}</span>
                        <div className="text-slate-600 p-1 bg-white border border-slate-200/50 rounded font-sans italic text-[11px]">
                          <strong>Comment:</strong> {ans?.comment ? ans.comment : <span className="text-rose-500 font-bold font-sans not-italic">Comments missing!</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Missing Evidence Section */}
            <div id="summary-evidence-section" className="bg-white border border-slate-200 rounded-xl p-5 shadow-3xs">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5 text-red-600">
                <FileWarning className="w-4.5 h-4.5 text-rose-500" />
                Missing Required Evidence ({missingEvidenceList.length})
              </h4>
              
              {missingEvidenceList.length === 0 ? (
                <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-lg">All completed controls have corresponding evidence files attached. Perfect alignment!</p>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {missingEvidenceList.map(item => (
                    <div key={item.id} className="p-2.5 bg-rose-50 border border-rose-100 rounded text-xs flex justify-between items-center gap-1">
                      <div>
                        <span className="font-bold text-slate-800 font-mono text-[11px] block">{item.id}</span>
                        <span className="text-[11px] text-slate-600 font-sans block">{item.title}</span>
                      </div>
                      <span className="text-[10px] bg-rose-200 text-rose-800 font-bold px-1.5 py-0.5 rounded shrink-0">Upload Missing</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Submission Notes and comments */}
          <div id="overall-comments-textarea-div" className="bg-white border border-slate-200 rounded-xl p-6 shadow-3xs">
            <label htmlFor="overall-comments-input" className="font-semibold text-slate-800 text-sm mb-1.5 flex items-center gap-1.5">
              <MessageSquare className="w-4.5 h-4.5 text-slate-500" />
              Final Summary Comments or Notes
            </label>
            <p className="text-xs text-slate-500 mb-2.5">
              Please include any additional context, planned go-live dates, or specific areas of concern you want the InfoSec review pod to cover.
            </p>
            <textarea
              id="overall-comments-input"
              className="w-full text-xs p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 sm:text-sm"
              rows={4}
              placeholder="Enter comprehensive notes for the Security Architecture Review review pod..."
              value={overallComments}
              onChange={(e) => onOverallCommentsChange(e.target.value)}
            />
          </div>
        </div>

        {/* Right column: Validation and Call To Action */}
        <div className="space-y-6">
          {/* Completion Meter Ring */}
          <div id="stat-meter-card" className="bg-white border border-slate-200 rounded-xl p-6 text-center shadow-3xs flex flex-col items-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Company Security Compliance Meter</span>
            <span className="text-[10px] text-slate-500 mb-4 block leading-tight">
              Calculates the <strong>% of Controls Met</strong>. Remediating controls up-front makes it significantly easier for InfoSec review pods to verify alignment on missing controls.
            </span>
            
            <div className="relative w-36 h-36 flex items-center justify-center">
              {/* Outer SVG circle */}
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r="58"
                  className="stroke-slate-100 fill-none"
                  strokeWidth="12"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="58"
                  className={`fill-none transition-all duration-550 ${
                    completionPercentage === 100 ? 'stroke-emerald-500' : 'stroke-sky-500'
                  }`}
                  strokeWidth="12"
                  strokeDasharray={`${2 * Math.PI * 58}`}
                  strokeDashoffset={`${2 * Math.PI * 58 * (1 - completionPercentage / 100)}`}
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-extrabold text-slate-900 leading-none">{completionPercentage}%</span>
                <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wide">Controls Met</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full mt-6 pt-5 border-t border-slate-100 text-xs">
              <div>
                <span className="text-slate-400 text-[10px] block font-bold uppercase">Answered Controls</span>
                <span className="text-lg font-bold text-slate-800">{answeredCount} of {totalItems}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block font-bold uppercase">N/A Exemptions</span>
                <span className="text-lg font-bold text-slate-700">{naCount}</span>
              </div>
            </div>
          </div>

          {/* Validation Rules Checklist Card */}
          <div id="validation-checklist-card" className="bg-white border border-slate-200 rounded-xl p-6 shadow-3xs">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-4 pb-2 border-b border-slate-100">
              Security Architecture Review (SAR) Gateway Validation Checks
            </h4>

            <ul className="space-y-3.5 text-xs text-slate-700">
              {/* Rule 1: Application Select */}
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 shrink-0">
                  {isAppSelected ? (
                    <span className="bg-emerald-500 text-white rounded-full p-0.5 block"><Check className="w-3 h-3" /></span>
                  ) : (
                    <span className="bg-rose-500 text-white rounded-full p-0.5 block"><AlertTriangle className="w-3 h-3" /></span>
                  )}
                </span>
                <div>
                  <span className={isAppSelected ? 'text-slate-700' : 'text-rose-600 font-semibold'}>Application Selection</span>
                  <p className="text-[10px] text-slate-400 leading-tight">Must select a candidate tool from directory</p>
                </div>
              </li>

              {/* Rule 2: Owners populated */}
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 shrink-0">
                  {(isBusinessOwnerPopulated && isTechnicalOwnerPopulated) ? (
                    <span className="bg-emerald-500 text-white rounded-full p-0.5 block"><Check className="w-3 h-3" /></span>
                  ) : (
                    <span className="bg-rose-500 text-white rounded-full p-0.5 block"><AlertTriangle className="w-3 h-3" /></span>
                  )}
                </span>
                <div>
                  <span className={(isBusinessOwnerPopulated && isTechnicalOwnerPopulated) ? 'text-slate-700' : 'text-rose-600 font-semibold'}>Key Stakeholders Available</span>
                  <p className="text-[10px] text-slate-400 leading-tight">Owners must be auto-populated</p>
                </div>
              </li>

              {/* Rule 3: Data Classification */}
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 shrink-0">
                  {isDataClassificationPopulated ? (
                    <span className="bg-emerald-500 text-white rounded-full p-0.5 block"><Check className="w-3 h-3" /></span>
                  ) : (
                    <span className="bg-rose-500 text-white rounded-full p-0.5 block"><AlertTriangle className="w-3 h-3" /></span>
                  )}
                </span>
                <div>
                  <span className={isDataClassificationPopulated ? 'text-slate-700' : 'text-rose-600 font-semibold'}>Data Segment Identifiers</span>
                  <p className="text-[10px] text-slate-400 leading-tight">Requires official classification levels</p>
                </div>
              </li>

              {/* Rule 4: Required Checklist Items Answered */}
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 shrink-0">
                  {allRequiredAnswered ? (
                    <span className="bg-emerald-500 text-white rounded-full p-0.5 block"><Check className="w-3 h-3" /></span>
                  ) : (
                    <span className="bg-rose-500 text-white rounded-full p-0.5 block"><AlertTriangle className="w-3 h-3" /></span>
                  )}
                </span>
                <div className="w-full min-w-0">
                  <span className={allRequiredAnswered ? 'text-slate-700' : 'text-rose-600 font-semibold'}>Required Controls Answered</span>
                  {allRequiredAnswered ? (
                    <p className="text-[10px] text-slate-400 leading-tight">All critical items aligned or addressed</p>
                  ) : (
                    <div className="mt-1 space-y-1.5">
                      <p className="text-[10px] text-rose-500 font-semibold leading-tight">
                        {unansweredRequiredItems.length} required control(s) still unanswered:
                      </p>
                      <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                        {unansweredRequiredItems.map(item => (
                          <div key={item.id} className="text-[10px] bg-rose-50 border border-rose-100/75 rounded p-2 flex flex-col gap-0.5 text-slate-800">
                            <span className="font-mono font-bold text-rose-700">{item.id}</span>
                            <span className="leading-tight font-medium text-slate-600">{item.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </li>

              {/* Rule 5: Required Evidence attached */}
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 shrink-0">
                  {allEvidenceUploaded ? (
                    <span className="bg-emerald-500 text-white rounded-full p-0.5 block"><Check className="w-3 h-3" /></span>
                  ) : (
                    <span className="bg-rose-500 text-white rounded-full p-0.5 block"><AlertTriangle className="w-3 h-3" /></span>
                  )}
                </span>
                <div>
                  <span className={allEvidenceUploaded ? 'text-slate-700' : 'text-rose-600 font-semibold'}>Proof & Verification Files</span>
                  {allEvidenceUploaded ? (
                    <p className="text-[10px] text-slate-400 leading-tight">No missing attachments for Completed gates</p>
                  ) : (
                    <p className="text-[10px] text-rose-500 font-medium leading-tight">
                      Missing {missingEvidenceList.length} evidence file(s) on Completed controls
                    </p>
                  )}
                </div>
              </li>

              {/* Rule 6: Attention items comment verification */}
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 shrink-0">
                  {allNeedsHelpHaveComments ? (
                    <span className="bg-emerald-500 text-white rounded-full p-0.5 block"><Check className="w-3 h-3" /></span>
                  ) : (
                    <span className="bg-rose-500 text-white rounded-full p-0.5 block"><AlertTriangle className="w-3 h-3" /></span>
                  )}
                </span>
                <div>
                  <span className={allNeedsHelpHaveComments ? 'text-slate-700' : 'text-rose-600 font-semibold'}>Needs Help Comment Logs</span>
                  {allNeedsHelpHaveComments ? (
                    <p className="text-[10px] text-slate-400 leading-tight">All flagged elements specify requirements</p>
                  ) : (
                    <p className="text-[10px] text-rose-500 font-medium leading-tight">
                      {needsHelpWithMissingComments.length} flagged active item(s) are missing comment notes
                    </p>
                  )}
                </div>
              </li>
            </ul>
          </div>

          {/* Action buttons list */}
          <div className="space-y-2.5">
            {isValidToSubmit ? (
              <button
                id="submit-sar-form-btn"
                type="button"
                onClick={onSubmit}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit Security Architecture Review (SAR) Intake
              </button>
            ) : (
              <div className="space-y-2">
                <button
                  id="submit-sar-form-btn-disabled"
                  type="button"
                  disabled
                  className="w-full py-3.5 bg-slate-200 text-slate-400 cursor-not-allowed font-bold rounded-lg border border-slate-300/45 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit SAR Review (Resolve Warnings)
                </button>
                <p id="submission-blocked-hint" className="text-[10px] text-rose-500 text-center font-semibold">
                  Intake forms cannot be sent with missing required controls, files, or flagged comment notes.
                </p>
              </div>
            )}

            <button
              id="back-to-checklist-btn"
              type="button"
              onClick={onBack}
              className="w-full py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-lg text-xs font-bold transition-all"
            >
              Back to Checklist Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
