/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, Check, Search, HelpCircle, Save, Send, AlertTriangle, 
  Trash2, FileCheck, CheckCircle2, ChevronRight, FileText, ArrowRight,
  RefreshCw, Info, Lock, Home, Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { ServiceNowApp, ChecklistItem, UserChecklistState, ChecklistStatus, DraftState } from './types';
import { mockServiceNowApps, homegrownChecklistTemplate, saasChecklistTemplate, cotsChecklistTemplate } from './data/mockData';

import ApplicationSearch from './components/ApplicationSearch';
import ApplicationDetails from './components/ApplicationDetails';
import SecurityChecklist from './components/SecurityChecklist';
import RequiredControlsCallout from './components/RequiredControlsCallout';
import SubmissionSummary from './components/SubmissionSummary';

export default function App() {
  const [selectedApp, setSelectedApp] = useState<ServiceNowApp | null>(null);
  
  // Checklist templates matching current app type
  const [currentChecklist, setCurrentChecklist] = useState<ChecklistItem[]>([]);
  
  // User answers state
  const [checklistAnswers, setChecklistAnswers] = useState<Record<string, UserChecklistState>>({});
  
  // Phase management: 'intake' | 'summary' | 'submitted'
  const [currentStep, setCurrentStep] = useState<'intake' | 'summary' | 'submitted'>('intake');
  
  // Overall context notes
  const [overallComments, setOverallComments] = useState('');
  
  // Last draft status message
  const [draftStatus, setDraftStatus] = useState<string | null>(null);
  const [recentDraftLoaded, setRecentDraftLoaded] = useState(false);

  // Auto-load matching checklist items when application type changes
  useEffect(() => {
    if (selectedApp) {
      let template: ChecklistItem[] = [];
      if (selectedApp.applicationType === 'Homegrown') {
        template = homegrownChecklistTemplate;
      } else if (selectedApp.applicationType === 'SaaS') {
        template = saasChecklistTemplate;
      } else if (selectedApp.applicationType === 'COTS') {
        template = cotsChecklistTemplate;
      }
      
      setCurrentChecklist(template);

      // Check if we have saved draft state for this specific app
      const draftKey = `sar_draft_${selectedApp.appId}`;
      const saved = localStorage.getItem(draftKey);
      if (saved) {
        try {
          const parsed: DraftState = JSON.parse(saved);
          setChecklistAnswers(parsed.checklistStates);
          setOverallComments(parsed.overallComments || '');
          setDraftStatus(`Loaded saved progress from ${new Date(parsed.savedAt).toLocaleTimeString()}`);
          setRecentDraftLoaded(true);
        } catch (e) {
          console.error("Failed to parse draft details", e);
          initializeAnswers(template);
        }
      } else {
        initializeAnswers(template);
        setRecentDraftLoaded(false);
      }
    } else {
      setCurrentChecklist([]);
      setChecklistAnswers({});
      setOverallComments('');
      setDraftStatus(null);
      setRecentDraftLoaded(false);
    }
  }, [selectedApp]);

  // Initializing answers
  const initializeAnswers = (checklist: ChecklistItem[]) => {
    const freshStates: Record<string, UserChecklistState> = {};
    checklist.forEach(item => {
      freshStates[item.id] = {
        itemId: item.id,
        status: 'Unanswered',
        comment: ''
      };
    });
    setChecklistAnswers(freshStates);
  };

  // State setters
  const handleAnswerChange = (itemId: string, status: ChecklistStatus) => {
    setChecklistAnswers(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId] || { itemId, status: 'Unanswered', comment: '' },
        status
      }
    }));
    setDraftStatus('You have unsaved changes...');
  };

  const handleCommentChange = (itemId: string, comment: string) => {
    setChecklistAnswers(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId] || { itemId, status: 'Unanswered', comment: '' },
        comment
      }
    }));
    setDraftStatus('You have unsaved changes...');
  };

  const handleUploadEvidence = (itemId: string, fileName: string, fileSize: string) => {
    setChecklistAnswers(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId] || { itemId, status: 'Unanswered', comment: '' },
        uploadedFileName: fileName,
        uploadedFileSize: fileSize
      }
    }));
    setDraftStatus('Evidence uploaded! Save progress to persist draft.');
  };

  const handleClearEvidence = (itemId: string) => {
    setChecklistAnswers(prev => {
      const copy = { ...prev };
      if (copy[itemId]) {
        delete copy[itemId].uploadedFileName;
        delete copy[itemId].uploadedFileSize;
      }
      return copy;
    });
    setDraftStatus('Evidence removed.');
  };

  // Draft handlers
  const saveDraft = () => {
    if (!selectedApp) return;
    const draftKey = `sar_draft_${selectedApp.appId}`;
    const draft: DraftState = {
      selectedAppId: selectedApp.appId,
      checklistStates: checklistAnswers,
      overallComments,
      savedAt: new Date().toISOString()
    };
    localStorage.setItem(draftKey, JSON.stringify(draft));
    setDraftStatus(`Draft successfully saved! (${new Date().toLocaleTimeString()})`);
    
    // Fade out status after 4 seconds
    setTimeout(() => {
      setDraftStatus(prev => prev?.includes('saved!') ? null : prev);
    }, 4000);
  };

  const clearDraft = () => {
    if (!selectedApp) return;
    if (confirm("Are you sure you want to clear your current progress and reset the checklist?")) {
      const draftKey = `sar_draft_${selectedApp.appId}`;
      localStorage.removeItem(draftKey);
      initializeAnswers(currentChecklist);
      setOverallComments('');
      setDraftStatus('Checklist reset.');
      setRecentDraftLoaded(false);
    }
  };

  // Progress metrics
  const answeredCount = (Object.values(checklistAnswers) as UserChecklistState[]).filter(a => a.status !== 'Unanswered').length;
  const completedCount = (Object.values(checklistAnswers) as UserChecklistState[]).filter(a => a.status === 'Complete').length;
  const naCount = (Object.values(checklistAnswers) as UserChecklistState[]).filter(a => a.status === 'Not Applicable').length;
  const totalCount = currentChecklist.length;
  const completionPercentage = totalCount ? Math.round(((completedCount + naCount) / totalCount) * 100) : 0;

  // Next steps click
  const proceedToSummary = () => {
    if (!selectedApp) return;
    // Auto-save draft on summary navigation to keep state secure
    saveDraft();
    setCurrentStep('summary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitSAR = () => {
    setCurrentStep('submitted');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const restartSAR = () => {
    // Clear the draft of the submitted app
    if (selectedApp) {
      localStorage.removeItem(`sar_draft_${selectedApp.appId}`);
    }
    setSelectedApp(null);
    setCurrentStep('intake');
  };

  const activeAppMetadataFieldsCount = selectedApp ? 16 : 0;

  return (
    <div id="full-app-container-div" className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased selection:bg-sky-100 selection:text-sky-900">
      
      {/* Enterprise Header */}
      <header id="enterprise-title-header" className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-2xs backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div id="app-launcher-logo-badge" className="p-2 bg-slate-900 text-sky-400 rounded-lg shadow-sm">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-extrabold bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded uppercase tracking-wider">InfoSec Gateway</span>
                <span className="text-slate-300">•</span>
                <span className="text-xs text-slate-500 font-medium">Internal Portal</span>
              </div>
              <h1 id="app-title-h1" className="text-base font-extrabold text-slate-900 tracking-tight leading-none mt-1">
                Application Architecture Review
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-xs font-semibold text-slate-700">Enterprise Intake Service</span>
              <span className="text-[10px] text-slate-400 font-mono">Ver. 2.40.1</span>
            </div>
            <div className="h-8 w-px bg-slate-200"></div>
            <span className="text-xs bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full font-bold text-slate-600">
              Logged in: sunanda.rani@gmail.com
            </span>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main id="main-content-area" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Intro description */}
        {currentStep !== 'submitted' && (
          <div id="sar-introduction-container" className="mb-6 bg-gradient-to-r from-slate-900 to-slate-800 text-slate-100 p-6 rounded-2xl shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <h2 id="intake-banner-title" className="text-xl md:text-2xl font-bold tracking-tight text-white mb-2">
                  Self-Service Security Architecture Review
                </h2>
                <p id="intake-banner-desc" className="text-xs md:text-sm text-slate-300 leading-relaxed">
                  Provide an early layout of application specifications to automatically evaluate the InfoSec core security checklist requirements. Addressing these minimum security controls up-front prevents scheduling delays when launching external projects.
                </p>
              </div>
              <div className="flex flex-col gap-1 inline-flex p-3 bg-white/5 rounded-xl border border-white/10 shrink-0 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Operational Standard</span>
                <span className="text-xl font-bold text-sky-400 font-mono">ISO 27001 / SOC 2</span>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Intake Flow Steps Tracker Header */}
        {currentStep !== 'submitted' && (
          <div id="flow-steps-tracker" className="bg-white rounded-xl border border-slate-200 p-4 mb-6 shadow-3xs flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 md:gap-4">
              {/* Step 1 indicator */}
              <div className={`flex items-center gap-2 ${selectedApp ? 'text-sky-600 font-semibold text-sm' : 'text-slate-700 font-semibold text-sm'}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono font-bold text-xs ${
                  selectedApp ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  1
                </span>
                <span>Application Selection</span>
                {selectedApp && <Check className="w-4 h-4 text-emerald-500" />}
              </div>

              <ChevronRight className="w-4 h-4 text-slate-300 hidden sm:block" />

              {/* Step 2 indicator */}
              <div className={`flex items-center gap-2 ${
                selectedApp && currentStep === 'intake' ? 'text-sky-600 font-bold text-sm' : 'text-slate-400 text-sm'
              }`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono font-bold text-xs ${
                  selectedApp && currentStep === 'intake' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  2
                </span>
                <span>Checklist Evaluation ({answeredCount} / {totalCount})</span>
              </div>

              <ChevronRight className="w-4 h-4 text-slate-300 hidden sm:block" />

              {/* Step 3 indicator */}
              <div className={`flex items-center gap-2 ${currentStep === 'summary' ? 'text-sky-600 font-bold text-sm' : 'text-slate-400 text-sm'}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono font-bold text-xs ${
                  currentStep === 'summary' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  3
                </span>
                <span>Intake Submission Summary</span>
              </div>
            </div>

            {/* Sticky Autosave / Sync indicators */}
            {selectedApp && (
              <div className="flex items-center gap-3">
                {draftStatus && (
                  <span className={`text-xs px-2.5 py-1 rounded-md max-w-72 truncate font-medium border ${
                    draftStatus.includes('saved') 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-150' 
                      : 'bg-amber-50 text-amber-700 border-amber-150'
                  }`}>
                    {draftStatus}
                  </span>
                )}
                
                <div className="flex gap-1">
                  <button
                    id="manual-save-draft-btn"
                    type="button"
                    onClick={saveDraft}
                    className="p-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 hover:border-slate-400 text-slate-700 rounded-md shadow-3xs transition-all flex items-center gap-1.5 text-xs font-bold"
                    title="Save current progress draft to LocalStorage"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Draft
                  </button>

                  <button
                    id="clear-draft-state-btn"
                    type="button"
                    onClick={clearDraft}
                    className="p-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 hover:border-rose-300 text-rose-600 rounded-md transition-all flex items-center gap-1.5 text-xs font-semibold"
                    title="Clear current progress draft"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* APP STEPS */}
        <AnimatePresence mode="wait">
          {currentStep === 'intake' && (
            <motion.div
              key="intake-stage-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {/* Screen Step 1: Enterprise Directory Search */}
              <ApplicationSearch onSelectApp={setSelectedApp} selectedApp={selectedApp} />

              {selectedApp ? (
                <div id="active-candidate-section" className="space-y-6">
                  {/* Dynamic Alert for loaded drafts */}
                  {recentDraftLoaded && (
                    <div id="draft-loaded-alert" className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex justify-between items-center text-xs text-emerald-800">
                      <div className="flex items-center gap-2 font-medium">
                        <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600" />
                        <span>A secure system draft has been automatically recovered in your browser for <strong>{selectedApp.appName}</strong>.</span>
                      </div>
                      <button 
                        id="dismiss-draft-notice"
                        type="button" 
                        onClick={() => setRecentDraftLoaded(false)}
                        className="text-[10px] uppercase font-bold text-emerald-600 hover:text-emerald-800 border border-emerald-300 hover:border-emerald-400 px-2.5 py-1 rounded-md"
                      >
                        Dismiss Notice
                      </button>
                    </div>
                  )}

                  {/* Step 2: Display ServiceNow details */}
                  <ApplicationDetails app={selectedApp} />

                  {/* Required Controls notice messages */}
                  <RequiredControlsCallout />

                  {/* Completion Stats and progress bar */}
                  <div id="checklist-visual-status-card" className="bg-white rounded-xl border border-slate-200 p-5 shadow-3xs">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                      <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Application Evaluation Completeness</span>
                        <h4 className="text-sm font-bold text-slate-700 font-mono mt-0.5">
                          {answeredCount} of {totalCount} controls evaluated ({completionPercentage}% Aligned)
                        </h4>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-xs text-right">
                          <span className="text-emerald-600 font-bold block">{completedCount} Complete</span>
                          <span className="text-indigo-600 font-medium block">{naCount} Exempt N/A</span>
                        </div>
                        <div className="w-1.5 h-8 bg-slate-200"></div>
                        <div className="text-xs">
                          <span className="text-amber-600 font-bold block">
                            {(Object.values(checklistAnswers) as UserChecklistState[]).filter(a => a.status === 'Needs Help').length} Needs Help
                          </span>
                          <span className="text-slate-400 block">{totalCount - answeredCount} Unanswered</span>
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-440 ${
                          completionPercentage === 100 ? 'bg-emerald-500' : 'bg-sky-500'
                        }`}
                        style={{ width: `${completionPercentage}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Step 3: Actual Security Checklists */}
                  <SecurityChecklist 
                    items={currentChecklist} 
                    answers={checklistAnswers}
                    onAnswerChange={handleAnswerChange}
                    onCommentChange={handleCommentChange}
                    onUploadEvidence={handleUploadEvidence}
                    onClearEvidence={handleClearEvidence}
                  />

                  {/* Sticky Continue footer bar */}
                  <div id="continue-footer-bar" className="bg-slate-100 border border-slate-200 rounded-xl p-5 shadow-sm flex items-center justify-between gap-4">
                    <div className="text-xs text-slate-500 max-w-sm sm:max-w-md">
                      <p className="font-semibold text-slate-700">Checklist Completion Status:</p>
                      <p className="mt-0.5">You can update evaluation parameters, attach files as proof, and continue edit activities as drafts at any stage before submitting.</p>
                    </div>
                    <button
                      id="proceed-to-summary-section-btn"
                      type="button"
                      onClick={proceedToSummary}
                      disabled={!selectedApp}
                      className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2 shrink-0 border border-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-sm"
                    >
                      Summarize & Pre-Validate
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                // Selected Guide State empty panel
                <div id="directory-empty-state-panel" className="border-2 border-dashed border-slate-300 rounded-2xl p-16 text-center text-slate-500 bg-white shadow-3xs">
                  <div className="p-4 bg-slate-50 border border-slate-200 inline-block rounded-full mb-4 shadow-3xs">
                    <Shield className="w-12 h-12 text-slate-400" />
                  </div>
                  <h3 className="font-extrabold text-slate-800 text-lg mb-1 leading-tight">No ServiceNow Target Application Selected</h3>
                  <p className="max-w-md mx-auto text-sm text-slate-500 mb-6">
                    Application teams must choose an active software package or digital platform record from ServiceNow to populate official operational indicators.
                  </p>
                  
                  <div className="max-w-lg mx-auto bg-slate-50/50 border border-slate-200 rounded-lg p-4 text-left divide-y divide-slate-200/50 text-xs">
                    <div className="pb-2.5">
                      <span className="font-bold text-sky-700 block mb-0.5">Homegrown / Custom-built Checklist</span>
                      <p className="text-slate-500">Evaluates APIs, identity federation SSO, secure pipelines (SAST, SCA, secrets scans), secure CI/CD, threat models, logging, and segment boundaries.</p>
                    </div>
                    <div className="py-2.5">
                      <span className="font-bold text-emerald-700 block mb-0.5">SaaS Review Checklist</span>
                      <p className="text-slate-500">Reviews vendor posture indicators (SOC 2 Type II, ISO 27001), privacy boundaries, data residencies, integration pipelines, and availability SLA metrics.</p>
                    </div>
                    <div className="pt-2.5">
                      <span className="font-bold text-purple-700 block mb-0.5">COTS Checklist</span>
                      <p className="text-slate-500">Reviews secure installation guides, on-prem network architectures, patch deployments, default password audits, and local user controls.</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {currentStep === 'summary' && (
            <motion.div
              key="validation-summary-stage"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <SubmissionSummary 
                app={selectedApp}
                items={currentChecklist}
                answers={checklistAnswers}
                overallComments={overallComments}
                onOverallCommentsChange={setOverallComments}
                onSubmit={submitSAR}
                onBack={() => {
                  setCurrentStep('intake');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </motion.div>
          )}

          {currentStep === 'submitted' && selectedApp && (
            <motion.div
              key="submission-confirmation-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl mx-auto"
            >
              <div id="submitted-success-card" className="bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
                {/* Header banner */}
                <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-8 text-center relative">
                  <div className="mx-auto w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4 border border-white/20 shadow-inner">
                    <FileCheck className="w-9 h-9 text-white animate-bounce" />
                  </div>
                  <h2 id="confirmation-title" className="text-2xl font-bold tracking-tight mb-2">Security Architecture Review (SAR) Intake Received</h2>
                  <p className="text-emerald-100 text-xs tracking-wide">
                    ServiceNow Ticket Reference ID Logged: <strong className="font-mono bg-emerald-700 px-2 py-0.5 rounded text-white ml-1">SAR-2026-009214</strong>
                  </p>
                </div>

                {/* Details layout */}
                <div className="p-8 space-y-6">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 font-bold block uppercase tracking-wider text-[9px]">Target Application</span>
                      <span className="text-sm font-extrabold text-slate-800">{selectedApp.appName} ({selectedApp.appId})</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block uppercase tracking-wider text-[9px]">Application Type</span>
                      <span className="text-xs font-semibold text-slate-700 bg-white border px-2 py-0.5 rounded-full inline-block mt-0.5">{selectedApp.applicationType}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block uppercase tracking-wider text-[9px]">Overall Alignment Score</span>
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-100 border border-emerald-250 px-2 py-0.5 rounded-full inline-block mt-0.5">
                        {completionPercentage}% Controls Met
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block uppercase tracking-wider text-[9px]">Submission Date</span>
                      <span className="text-xs font-semibold text-slate-700 bg-white border px-2 py-0.5 rounded-full inline-block mt-0.5">{new Date().toLocaleString()}</span>
                    </div>
                  </div>

                  {/* InfoSec Board Review Assist: Controls Status */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-xs space-y-4">
                    <div className="pb-3 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[10.5px] flex items-center gap-1.5">
                          <Check className="w-4.5 h-4.5 text-emerald-600" />
                          InfoSec Board Review Assist: Compliance Status
                        </h4>
                        <p className="text-[10px] text-slate-500 font-medium">
                          Quick identification of met, unmet, and help-needed controls to accelerate the engineering triage.
                        </p>
                      </div>
                      <div className="bg-emerald-100 text-emerald-900 font-bold text-[11px] px-3 py-1 rounded border border-emerald-200 text-center shrink-0">
                        {completionPercentage}% Compliance Rate
                      </div>
                    </div>

                    <div className="space-y-3">
                      {/* Controls requiring attention (Needs Help or Unanswered) */}
                      <div>
                        <span className="font-extrabold text-slate-755 block mb-2 text-[10px]">Missing or Unaligned Controls requiring review ({currentChecklist.length - (completedCount + naCount)}):</span>
                        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                          {currentChecklist.filter(item => {
                            const ans = checklistAnswers[item.id];
                            return !ans || ans.status === 'Needs Help' || ans.status === 'Unanswered';
                          }).map(item => {
                            const ans = checklistAnswers[item.id];
                            const status = ans?.status || 'Unanswered';
                            return (
                              <div key={item.id} className="bg-white border border-slate-200/85 p-2.5 rounded shadow-3xs flex items-start justify-between gap-4">
                                <div className="min-w-0">
                                  <span className="font-mono font-bold text-slate-800 block text-[11px]">{item.id}: {item.title}</span>
                                  {ans?.comment && (
                                    <p className="text-slate-500 italic mt-1 text-[11px] font-sans leading-relaxed">
                                      <strong>Team Question/Blocker:</strong> "{ans.comment}"
                                    </p>
                                  )}
                                </div>
                                <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full shrink-0 ${
                                  status === 'Needs Help' ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-slate-100 text-slate-500 border border-slate-200'
                                }`}>
                                  {status === 'Needs Help' ? 'Needs Help' : 'Unanswered'}
                                </span>
                              </div>
                            );
                          })}
                          {currentChecklist.filter(item => {
                            const ans = checklistAnswers[item.id];
                            return !ans || ans.status === 'Needs Help' || ans.status === 'Unanswered';
                          }).length === 0 && (
                            <div className="text-slate-400 italic bg-white p-3 border rounded text-center">
                              Perfect Alignment! All Security Architecture Review (SAR) control gates are fully met or exempt.
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Compliant / Met Controls */}
                      <div>
                        <span className="font-extrabold text-slate-755 block mb-1 text-[10px]">Answered / Updated Controls ({completedCount + naCount}):</span>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {currentChecklist.filter(item => {
                            const ans = checklistAnswers[item.id];
                            return ans && (ans.status === 'Complete' || ans.status === 'Not Applicable');
                          }).map(item => {
                            const ans = checklistAnswers[item.id];
                            return (
                              <span 
                                key={item.id} 
                                className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200/60 px-2 py-0.5 rounded text-[10px] font-mono font-semibold" 
                                title={item.title}
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                {item.id} ({ans.status === 'Complete' ? 'MET' : 'EXEMPT N/A'})
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider pb-1.5 border-b border-slate-100">
                      Next Compliance Milestones & Steps
                    </h4>
                    
                    <ol className="relative border-l border-slate-200 ml-3.5 space-y-5 text-xs text-slate-600">
                      <li className="relative pl-6">
                        <span className="absolute -left-[11px] top-0.5 bg-emerald-500 text-white rounded-full p-0.5 block">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <div>
                          <strong className="text-slate-800 font-bold block">1. Preliminary Security Architecture Review (SAR) Pre-Validation</strong>
                          <p className="mt-0.5 font-medium text-slate-500">The application's submitted compliance configuration details, evidence files, and stakeholder records was processed and logged safely.</p>
                        </div>
                      </li>

                      <li className="relative pl-6">
                        <span className="absolute -left-2 top-0.5 w-4 h-4 bg-sky-200 border-2 border-sky-600 rounded-full animate-pulse"></span>
                        <div>
                          <strong className="text-slate-800 font-bold block">2. InfoSec Board Allocation (3-5 Business Days)</strong>
                          <p className="mt-0.5">A dedicated Security Architect from the InfoSec team will be scheduled. The application team and support group (<span className="font-mono bg-slate-100 border px-1 rounded text-slate-600 font-bold">{selectedApp.supportGroup}</span>) will receive calendar invite details.</p>
                        </div>
                      </li>

                      <li className="relative pl-6">
                        <span className="absolute -left-1.5 top-0.5 w-3 h-3 bg-slate-200 border-2 border-slate-400 rounded-full"></span>
                        <div>
                          <strong className="text-slate-650 font-bold block">3. Risk Assessment</strong>
                          <p className="mt-0.5">Final risk review will be shared.</p>
                        </div>
                      </li>
                    </ol>
                  </div>

                  {/* Summary Checklist report */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-xs">
                    <h4 className="font-bold text-slate-800 uppercase tracking-wider mb-3 block text-[10px]">Evidence Proofs Logged:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                      {(Object.values(checklistAnswers) as UserChecklistState[]).filter(ans => ans.uploadedFileName).map(ans => (
                        <div key={ans.itemId} className="flex items-center gap-1.5 bg-white border border-slate-200 p-2 rounded shadow-3xs">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          <div className="truncate">
                            <span className="font-semibold block truncate" title={ans.uploadedFileName}>{ans.uploadedFileName}</span>
                            <span className="text-[9px] text-slate-400 font-mono">Control Ref ID: {ans.itemId}</span>
                          </div>
                        </div>
                      ))}
                      {(Object.values(checklistAnswers) as UserChecklistState[]).filter(ans => ans.uploadedFileName).length === 0 && (
                        <div className="text-slate-400 italic">No supporting evidence documents were uploaded.</div>
                      )}
                    </div>
                  </div>

                  {overallComments && (
                    <div className="text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                      <span className="text-slate-400 font-bold uppercase block tracking-wider text-[9px] mb-1">Your Submission Comments</span>
                      <p className="font-medium text-slate-700 italic">{overallComments}</p>
                    </div>
                  )}

                  {/* Operational instructions */}
                  <div className="bg-sky-50 border border-sky-100 rounded-xl p-4 flex gap-3 text-xs text-sky-850">
                    <Info className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block mb-1">Notice on Data Preservation:</span>
                      <p>You can print this page or copy your ServiceNow ticket reference number for follow-up questions. All ServiceNow integration fields, checklists, and uploaded files are saved in the central corporate database.</p>
                    </div>
                  </div>
                </div>

                {/* Footer panel buttons */}
                <div className="bg-slate-50 border-t border-slate-200 px-8 py-5 flex justify-end">
                  <button
                    id="restart-sar-btn"
                    type="button"
                    onClick={restartSAR}
                    className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all shadow-3xs hover:shadow-xs"
                  >
                    Assess Another Application
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Internal Information Footer */}
      <footer id="internal-portal-footer" className="bg-white border-t border-slate-200 py-10 mt-16 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h5 className="font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1">
                <Lock className="w-3.5 h-3.5" /> Security Review Portal
              </h5>
              <p className="leading-relaxed">
                Internal enterprise platform developed of the Information Security and Risk Management Board. All communications are classified as company confidential and subject to regulatory governance laws.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-slate-800 uppercase tracking-wider mb-3">Enterprise Quick References</h5>
              <ul className="space-y-1.5 font-medium text-slate-600">
                <li><a href="#compliance" className="hover:underline hover:text-slate-800">ISO 27001 Security Baseline Guidelines</a></li>
                <li><a href="#sso" className="hover:underline hover:text-slate-800">IAM Federated SSO Architectures</a></li>
                <li><a href="#pipelines" className="hover:underline hover:text-slate-800">Approved SAST / SCA Scan Platforms</a></li>
                <li><a href="#vrm" className="hover:underline hover:text-slate-800">Third-Party Vendor Risk Matrix</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-slate-800 uppercase tracking-wider mb-3">Contact Support Desk</h5>
              <p className="leading-relaxed mb-3">
                Need immediate help bypassing gateways, scheduling expedited reviews, or querying non-standard API integrations?
              </p>
              <div className="text-slate-700 font-semibold font-mono">
                <div>Intranet IP Loop: 10.42.190.11</div>
                <div>GVC Dial ID: #INFOSEC-SAR</div>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-100 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400">
            <span>© 2026 Enterprise Inc. All rights reserved.</span>
            <div className="flex gap-4 mt-2 sm:mt-0 font-medium">
              <span>Classified: Internal Use Only</span>
              <span>•</span>
              <span>Incident Response: +1 (800) 555-0199</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
