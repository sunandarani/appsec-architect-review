/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CheckCircle, HelpCircle, AlertCircle, MessageSquare, 
  Upload, FileText, Check, Paperclip, ChevronRight, ChevronDown, 
  ShieldAlert, ShieldCheck, HelpCircleIcon, AlertTriangle 
} from 'lucide-react';
import { ChecklistItem, UserChecklistState, ChecklistStatus } from '../types';

interface SecurityChecklistProps {
  items: ChecklistItem[];
  answers: Record<string, UserChecklistState>;
  onAnswerChange: (itemId: string, status: ChecklistStatus) => void;
  onCommentChange: (itemId: string, comment: string) => void;
  onUploadEvidence: (itemId: string, fileName: string, fileSize: string) => void;
  onClearEvidence: (itemId: string) => void;
}

export default function SecurityChecklist({
  items,
  answers,
  onAnswerChange,
  onCommentChange,
  onUploadEvidence,
  onClearEvidence
}: SecurityChecklistProps) {
  // Expand/collapse state for different categories
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  // Group items by category
  const categories = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ChecklistItem[]>);

  const categoryNames = Object.keys(categories).sort();

  // Initialize expanded categories if not set
  React.useEffect(() => {
    const initial: Record<string, boolean> = {};
    categoryNames.forEach((cat, index) => {
      // Default expand the first two categories, collapse others to keep it clean
      initial[cat] = index < 2;
    });
    setExpandedCategories(prev => ({ ...initial, ...prev }));
  }, [items]);

  const toggleCategory = (catName: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [catName]: !prev[catName]
    }));
  };

  const calculateCategoryProgress = (catItems: ChecklistItem[]) => {
    let completed = 0;
    let notApplicable = 0;
    catItems.forEach(item => {
      const ans = answers[item.id];
      if (ans) {
        if (ans.status === 'Complete') completed++;
        if (ans.status === 'Not Applicable') notApplicable++;
      }
    });
    const total = catItems.length;
    const answeredCount = completed + notApplicable;
    const percentage = Math.round((answeredCount / total) * 100) || 0;
    return { completed, notApplicable, total, percentage };
  };

  // Simulated file uploader handler
  const handleSimulatedUpload = (itemId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      onUploadEvidence(itemId, file.name, `${(file.size / (1024 * 1024)).toFixed(2)} MB`);
    } else {
      // In case they cancell or we need mock filename generator
      const mockNames: Record<string, string> = {
        'architecture': 'Architecture_Diagram_V3.pdf',
        'auth': 'Okta_Integration_Policy.json',
        'sso': 'Okta_Metadata.xml',
        'sast': 'SAST_Veracode_Scan_Summary.html',
        'soc2': 'SOC2_Type_II_SaaS_Audit_2025.pdf',
        'vendor': 'Vendor_Security_Assessment_Signoff.pdf',
        'sec': 'Baseline_Hardening_Audit.docx',
        'nw': 'Production_Topology_V2.png',
        'data': 'Sensitive_Data_Assets_Catalog.csv',
        'enc': 'AWS_KMS_Key_Setup_Policies.json'
      };
      
      let tag = 'supporting_evidence';
      if (itemId.includes('-A')) tag = 'architecture';
      else if (itemId.includes('-B') || itemId.includes('-C')) tag = 'sso';
      else if (itemId.includes('-C4') || itemId.includes('-D3')) tag = 'enc';
      else if (itemId.includes('-E2')) tag = 'sast';
      else if (itemId.includes('-D1') || itemId.includes('-D2')) tag = 'soc2';
      
      const generatedName = mockNames[tag] || 'Supporting_Evidence_Attachment.pdf';
      onUploadEvidence(itemId, generatedName, '1.45 MB');
    }
  };

  return (
    <div id="dynamic-checklist-section" className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div id="checklist-heading-badge" className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 id="checklist-section-title" className="text-lg font-semibold text-slate-800">2. Security Architecture Review Checklist</h2>
            <p id="checklist-section-desc" className="text-sm text-slate-500">Provide alignment answers for all categories. Required items (<span className="text-rose-500 font-bold">*</span>) require evidence.</p>
          </div>
        </div>
        <div className="flex gap-2 text-xs">
          <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md border border-emerald-150">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> Complete
          </span>
          <span className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-1 rounded-md border border-amber-150">
            <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span> Needs Help
          </span>
          <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md border border-indigo-150">
            <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block"></span> N/A
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {categoryNames.map((catName) => {
          const categoryItems = categories[catName];
          const isExpanded = expandedCategories[catName] ?? false;
          const { completed, notApplicable, total, percentage } = calculateCategoryProgress(categoryItems);

          return (
            <div 
              key={catName} 
              id={`category-${catName.replace(/\s+/g, '-').replace('.', '')}`} 
              className="border border-slate-200 rounded-lg overflow-hidden transition-all shadow-3xs hover:border-slate-300"
            >
              {/* Category Header */}
              <button
                id={`category-toggle-btn-${catName.replace(/\s+/g, '-').replace('.', '')}`}
                type="button"
                onClick={() => toggleCategory(catName)}
                className="w-full text-left px-5 py-4 bg-slate-50/70 hover:bg-slate-50/100 flex items-center justify-between transition-colors border-b border-transparent focus:outline-none"
              >
                <div className="flex items-center gap-3">
                  <span className="text-slate-400">
                    {isExpanded ? <ChevronDown className="w-5 h-5 text-slate-600" /> : <ChevronRight className="w-5 h-5 text-slate-600" />}
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-800 text-sm leading-tight">{catName}</h3>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      {total} controls in this segment
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <div className="text-xs font-semibold text-slate-700">
                      {completed + notApplicable} / {total} Aligned
                    </div>
                    {notApplicable > 0 && (
                      <span className="text-[10px] text-slate-400 font-mono">({notApplicable} N/A)</span>
                    )}
                  </div>
                  <div className="w-24 bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-355 ${percentage === 100 ? 'bg-emerald-500' : 'bg-sky-500'}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-600 w-8 text-right">
                    {percentage}%
                  </span>
                </div>
              </button>

              {/* Items List */}
              {isExpanded && (
                <div className="divide-y divide-slate-100 bg-white transition-all">
                  {categoryItems.map((item) => {
                    const answer = answers[item.id] || { itemId: item.id, status: 'Unanswered', comment: '' };
                    const isRequired = item.required;
                    const hasEvidence = !!answer.uploadedFileName;
                    const isMissingRequiredEvidence = isRequired && answer.status === 'Complete' && !hasEvidence;

                    return (
                      <div 
                        key={item.id} 
                        id={`checklist-item-row-${item.id}`} 
                        className={`p-5 transition-colors ${
                          answer.status === 'Complete' ? 'bg-emerald-50/10' :
                          answer.status === 'Needs Help' ? 'bg-amber-50/10' :
                          answer.status === 'Not Applicable' ? 'bg-indigo-50/10' : ''
                        }`}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-start gap-2.5">
                              {/* Icon Indicator for current status */}
                              <div className="mt-0.5">
                                {answer.status === 'Complete' && <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" />}
                                {answer.status === 'Needs Help' && <HelpCircle className="w-4.5 h-4.5 text-amber-500 shrink-0" />}
                                {answer.status === 'Not Applicable' && <CheckCircle className="w-4.5 h-4.5 text-indigo-400 shrink-0" />}
                                {answer.status === 'Unanswered' && (
                                  <div className="w-4.5 h-4.5 rounded-full border border-slate-300 flex items-center justify-center shrink-0">
                                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                                  </div>
                                )}
                              </div>
                              
                              <div>
                                <h4 className="text-sm font-medium text-slate-800 leading-snug">
                                  {item.title}
                                  {isRequired && (
                                    <span className="text-rose-500 font-bold ml-1" title="Required control - Evidence upload mandatory for Complete status">*</span>
                                  )}
                                </h4>
                                <div className="mt-1 flex flex-wrap items-center gap-2 text-[10.5px]">
                                  <span className="bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono font-bold">ID: {item.id}</span>
                                  {isRequired && (
                                    <span className="bg-rose-50 text-rose-700 px-1.5 py-0.5 rounded font-medium border border-rose-100">Required Control</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons for Selection */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              id={`status-complete-${item.id}`}
                              type="button"
                              onClick={() => onAnswerChange(item.id, 'Complete')}
                              className={`text-xs px-3 py-1.5 rounded-md font-medium border transition-all ${
                                answer.status === 'Complete'
                                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-3xs'
                                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              Complete
                            </button>
                            <button
                              id={`status-help-${item.id}`}
                              type="button"
                              onClick={() => onAnswerChange(item.id, 'Needs Help')}
                              className={`text-xs px-3 py-1.5 rounded-md font-medium border transition-all ${
                                answer.status === 'Needs Help'
                                  ? 'bg-amber-500 text-white border-amber-500 shadow-3xs'
                                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              Needs Help
                            </button>
                            <button
                              id={`status-na-${item.id}`}
                              type="button"
                              onClick={() => onAnswerChange(item.id, 'Not Applicable')}
                              className={`text-xs px-3 py-1.5 rounded-md font-medium border transition-all ${
                                answer.status === 'Not Applicable'
                                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-3xs'
                                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              Not Applicable
                            </button>
                          </div>
                        </div>

                        {/* Expandable Comment & Uploader drawer */}
                        <div className="mt-3.5 pl-7 border-t border-slate-50 pt-3 flex flex-col md:flex-row items-stretch justify-between gap-4">
                          {/* Comments text box */}
                          <div className="flex-1">
                            <label htmlFor={`comment-input-${item.id}`} className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 flex items-center gap-1">
                              <MessageSquare className="w-3.5 h-3.5" /> Comments / Implementation Details
                              {answer.status === 'Needs Help' && <span className="text-amber-600 font-bold">(required)</span>}
                            </label>
                            <textarea
                              id={`comment-input-${item.id}`}
                              className="w-full text-xs p-2 border border-slate-200 rounded focus:ring-1 focus:ring-sky-500 focus:border-sky-500 placeholder-slate-400 bg-slate-50/50 hover:bg-slate-50"
                              rows={2}
                              placeholder={
                                answer.status === 'Needs Help' 
                                  ? "Please detail exactly what guidance or security configuration exception is requested." 
                                  : "Detail here the technical parameters or reference links supporting this security control..."
                              }
                              value={answer.comment}
                              onChange={(e) => onCommentChange(item.id, e.target.value)}
                            />
                          </div>

                          {/* Evidence Upload Area */}
                          <div className="w-full md:w-80 flex flex-col justify-between">
                            <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 flex items-center gap-1">
                              <Paperclip className="w-3.5 h-3.5" /> Security Evidence File
                              {isRequired && answer.status === 'Complete' && <span className="text-rose-500 font-bold">(required)</span>}
                            </span>

                            {answer.uploadedFileName ? (
                              // File selection active display
                              <div className="p-2 border border-emerald-200 bg-emerald-50/30 rounded flex items-center justify-between text-xs text-slate-700 font-medium">
                                <div className="flex items-center gap-1.5 truncate">
                                  <FileText className="w-4 h-4 text-emerald-500 shrink-0 animate-pulse" />
                                  <div className="truncate">
                                    <span className="block truncate font-semibold" title={answer.uploadedFileName}>{answer.uploadedFileName}</span>
                                    <span className="text-[10px] text-slate-500">{answer.uploadedFileSize || '0.5 MB'}</span>
                                  </div>
                                </div>
                                <button
                                  id={`remove-evidence-${item.id}`}
                                  type="button"
                                  onClick={() => onClearEvidence(item.id)}
                                  className="text-[10px] text-rose-500 hover:text-rose-700 hover:underline px-1 py-0.5 font-bold"
                                >
                                  Remove
                                </button>
                              </div>
                            ) : (
                              // Upload placeholder trigger
                              <div className="relative group border border-dashed border-slate-300 rounded hover:border-sky-500 hover:bg-slate-50/50 transition-all p-2 bg-slate-50/20 text-center flex flex-col items-center justify-center">
                                <label className="cursor-pointer w-full flex items-center justify-center gap-2 py-1">
                                  <Upload className="w-4 h-4 text-slate-400 group-hover:text-sky-500 shrink-0 transition-colors" />
                                  <span className="text-xs text-slate-500 group-hover:text-sky-600 font-semibold">
                                    Upload Evidence {isRequired ? '*' : ''}
                                  </span>
                                  <input
                                    id={`file-upload-input-${item.id}`}
                                    type="file"
                                    className="hidden"
                                    onChange={(e) => handleSimulatedUpload(item.id, e)}
                                  />
                                </label>
                                <span className="text-[9px] text-slate-400">PDF, IMGs, CSV, JSON (max 10MB)</span>
                              </div>
                            )}

                            {/* Warning if complete but missing mandatory files */}
                            {isMissingRequiredEvidence && (
                              <div id={`missing-evidence-note-${item.id}`} className="mt-1 bg-rose-50 border border-rose-100 text-[10px] text-rose-600 p-1 rounded flex items-center gap-1">
                                <AlertCircle className="w-3 h-3 shrink-0" />
                                <span>Evidence is required to align as Complete.</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
