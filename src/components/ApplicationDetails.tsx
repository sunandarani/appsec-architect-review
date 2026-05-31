/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Building2, User, Key, Shield, AlertTriangle, Globe, 
  Layers, Settings, RefreshCw, Layers2, Server, HelpCircle 
} from 'lucide-react';
import { ServiceNowApp } from '../types';

interface ApplicationDetailsProps {
  app: ServiceNowApp;
}

export default function ApplicationDetails({ app }: ApplicationDetailsProps) {
  // Classification badge color styling
  const getDataClassStyle = (classification: string) => {
    switch (classification.toLowerCase()) {
      case 'restricted':
        return 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/10';
      case 'confidential':
        return 'bg-amber-50 text-amber-700 border-amber-200 ring-amber-500/10';
      case 'internal':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/10';
      case 'public':
        return 'bg-blue-50 text-blue-700 border-blue-200 ring-blue-500/10';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  // Criticality badge color styling
  const getCriticalityStyle = (criticality: string) => {
    switch (criticality.toLowerCase()) {
      case 'critical':
        return 'bg-red-500 text-white font-semibold ring-red-500/25';
      case 'high':
        return 'bg-amber-500 text-white font-semibold ring-amber-500/25';
      case 'medium':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'low':
        return 'bg-slate-100 text-slate-600 border-slate-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  // Hosting Model coloring
  const getHostingStyle = (hostingModel: string) => {
    if (hostingModel.toLowerCase().includes('saas')) {
      return 'bg-teal-50 text-teal-700 border-teal-200';
    }
    if (hostingModel.toLowerCase().includes('aws') || hostingModel.toLowerCase().includes('cloud') || hostingModel.toLowerCase().includes('gcp') || hostingModel.toLowerCase().includes('azure')) {
      return 'bg-sky-50 text-sky-700 border-sky-200';
    }
    return 'bg-yellow-50 text-yellow-800 border-yellow-200';
  };

  // Type color
  const getAppTypeStyle = (type: string) => {
    switch (type) {
      case 'Homegrown':
        return 'bg-blue-600 text-white';
      case 'SaaS':
        return 'bg-emerald-600 text-white';
      case 'COTS':
        return 'bg-purple-600 text-white';
      default:
        return 'bg-slate-600 text-white';
    }
  };

  return (
    <div id={`app-details-container-${app.appId}`} className="bg-slate-50/50 rounded-xl border border-slate-200 p-6 mb-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5 border-b border-slate-100 pb-4">
        <div id="details-header-info">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-xs font-mono font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
              {app.appId}
            </span>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full shadow-xs ${getAppTypeStyle(app.applicationType)}`}>
              {app.applicationType} Application
            </span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${getHostingStyle(app.hostingModel)}`}>
              {app.hostingModel}
            </span>
          </div>
          <h2 id="details-app-name" className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            {app.appName}
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-1 bg-white border border-slate-150 px-2.5 py-1.5 rounded-md shadow-2xs">
            <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
            ServiceNow Sync: {app.lastUpdated}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card: Business Controls */}
        <div id="card-business-criticality" className="bg-white p-4 rounded-lg border border-slate-200 shadow-3xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 mb-2">
              <AlertTriangle className="w-3.5 h-3.5 text-slate-400" /> Criticality & Impact
            </span>
            <div id="badge-criticality-val" className="flex items-center gap-2 mb-2">
              <span className={`text-xs uppercase px-2 py-1 rounded inline-block font-mono tracking-wider ${getCriticalityStyle(app.businessCriticality)}`}>
                {app.businessCriticality} Criticality
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">Determines recovery priorities and assessment rigor.</p>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-50 text-[11px] text-slate-500">
            <strong>Business Unit:</strong> {app.businessUnit}
          </div>
        </div>

        {/* Card: Data Sensitivity */}
        <div id="card-data-sensitivity" className="bg-white p-4 rounded-lg border border-slate-200 shadow-3xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 mb-2">
              <Shield className="w-3.5 h-3.5 text-slate-400" /> Data Protection
            </span>
            <div id="badge-classification-val" className="flex items-center gap-2 mb-2">
              <span className={`text-xs uppercase px-2 py-1 rounded inline-block border font-mono tracking-wider ${getDataClassStyle(app.dataClassification)}`}>
                {app.dataClassification} Data
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium font-sans">Mandates encryption standards and access loops.</p>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-50 text-[11px] text-slate-500">
            <strong>Internet Facing:</strong> <span className={`font-semibold ${app.internetFacing === 'Yes' ? 'text-amber-600' : 'text-slate-600'}`}>{app.internetFacing}</span>
          </div>
        </div>

        {/* Card: Ownership */}
        <div id="card-ownership" className="bg-white p-4 rounded-lg border border-slate-200 shadow-3xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 mb-2">
              <User className="w-3.5 h-3.5 text-slate-400" /> Key Stakeholders
            </span>
            <div className="space-y-1.5 text-xs text-slate-700">
              <div className="truncate">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Business Owner</span>
                <span className="font-semibold">{app.businessOwner}</span>
              </div>
              <div className="truncate">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Technical Owner</span>
                <span className="font-semibold">{app.technicalOwner}</span>
              </div>
              {app.productOwner && (
                <div className="truncate">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Product Owner</span>
                  <span className="font-semibold">{app.productOwner}</span>
                </div>
              )}
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-50 text-[11px] text-slate-500">
            <strong>Support Group:</strong> {app.supportGroup}
          </div>
        </div>

        {/* Card: Tech & Identity */}
        <div id="card-tech-identity" className="bg-white p-4 rounded-lg border border-slate-200 shadow-3xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 mb-2">
              <Building2 className="w-3.5 h-3.5 text-slate-400" /> Systems & Identity
            </span>
            <div className="space-y-1.5 text-xs text-slate-700">
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Auth Method</span>
                <span className="font-semibold text-sky-700">{app.authenticationMethod}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Environment</span>
                <span className="font-medium bg-slate-100 text-slate-600 px-1 py-0.5 rounded text-[10px]">{app.environment}</span>
              </div>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-50 text-[11px] text-slate-500 truncate">
            <strong>Tech Stack:</strong> <span className="font-mono text-[10px]" title={app.technologyStack}>{app.technologyStack}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
