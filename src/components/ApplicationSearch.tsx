/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Check, Laptop, ShieldCheck, Database } from 'lucide-react';
import { ServiceNowApp } from '../types';
import { mockServiceNowApps } from '../data/mockData';

interface ApplicationSearchProps {
  onSelectApp: (app: ServiceNowApp) => void;
  selectedApp: ServiceNowApp | null;
}

export default function ApplicationSearch({ onSelectApp, selectedApp }: ApplicationSearchProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<ServiceNowApp[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim() === '') {
      setSuggestions(mockServiceNowApps);
    } else {
      const filtered = mockServiceNowApps.filter(app =>
        app.appName.toLowerCase().includes(query.toLowerCase()) ||
        app.appId.toLowerCase().includes(query.toLowerCase()) ||
        app.businessUnit.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered);
    }
  }, [query]);

  // Click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (app: ServiceNowApp) => {
    onSelectApp(app);
    setQuery('');
    setIsOpen(false);
  };

  const getAppTypeColor = (type: string) => {
    switch (type) {
      case 'Homegrown':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'SaaS':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'COTS':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div id="service-now-search-section" className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <div id="search-icon-badge" className="p-2.5 bg-sky-50 text-sky-600 rounded-lg">
          <Search className="w-5 h-5" />
        </div>
        <div>
          <h2 id="search-section-title" className="text-lg font-semibold text-slate-800">1. ServiceNow Application Inventory</h2>
          <p id="search-section-desc" className="text-sm text-slate-500">Search and select your application using its name or ServiceNow ID.</p>
        </div>
      </div>

      <div ref={containerRef} className="relative w-full">
        <label htmlFor="app-search-input" className="block text-xs font-medium text-slate-600 mb-1.5 uppercase tracking-wider">
          Search Application Directory
        </label>
        <div className="relative">
          <input
            id="app-search-input"
            type="text"
            className="w-full pl-11 pr-10 py-3 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-slate-800 placeholder-slate-400 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all font-medium text-sm"
            placeholder="Type application name (e.g., 'Customer Portal', 'Workday', 'Salesforce')..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          {query && (
            <button
              id="clear-search-btn"
              type="button"
              onClick={() => {
                setQuery('');
                setSuggestions(mockServiceNowApps);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200 transition-colors"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Suggestion Dropdown */}
        {isOpen && (
          <div
            id="search-suggestions-dropdown"
            className="absolute z-50 left-0 right-0 mt-2 bg-white border border-slate-200 rounded-lg shadow-xl max-h-80 overflow-y-auto divide-y divide-slate-100 animate-in fade-in slide-in-from-top-2 duration-150"
          >
            <div className="px-3 py-2 bg-slate-50 text-xs font-semibold text-slate-400 uppercase tracking-wider flex justify-between items-center">
              <span>Matching Applications ({suggestions.length})</span>
              <span className="text-[10px] normal-case font-normal text-slate-400">Click to select</span>
            </div>
            {suggestions.length === 0 ? (
              <div className="px-4 py-8 text-center text-slate-500 text-sm">
                No matching applications found. Try searching for "Customer Portal", "Workday", "Reporting", etc.
              </div>
            ) : (
              suggestions.map((app) => {
                const isCurrent = selectedApp?.appId === app.appId;
                return (
                  <button
                    key={app.appId}
                    id={`suggestion-item-${app.appId}`}
                    type="button"
                    onClick={() => handleSelect(app)}
                    className={`w-full text-left px-4 py-3 flex items-center justify-between hover:bg-slate-50 transition-colors ${
                      isCurrent ? 'bg-sky-50 font-medium' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-slate-400">
                        {app.applicationType === 'Homegrown' && <ShieldCheck className="w-4 h-4 text-blue-500" />}
                        {app.applicationType === 'SaaS' && <Laptop className="w-4 h-4 text-emerald-500" />}
                        {app.applicationType === 'COTS' && <Database className="w-4 h-4 text-purple-500" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-700 text-sm">{app.appName}</span>
                          <span className="text-xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono font-medium">
                            {app.appId}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Unit: {app.businessUnit} • Stack: {app.technologyStack}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${getAppTypeColor(app.applicationType)}`}>
                        {app.applicationType}
                      </span>
                      {isCurrent && (
                        <span className="bg-sky-500 text-white p-0.5 rounded-full">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Suggested Quick Select labels */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide mr-1.5">Demo Directory Shortcuts:</span>
        {mockServiceNowApps.slice(0, 5).map((app) => {
          const isSelected = selectedApp?.appId === app.appId;
          return (
            <button
              key={app.appId}
              id={`quick-select-${app.appId}`}
              type="button"
              onClick={() => onSelectApp(app)}
              className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                isSelected
                  ? 'bg-sky-600 text-white border-sky-600 font-medium shadow-sm'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-300'
              }`}
            >
              {app.appName}
            </button>
          );
        })}
      </div>
    </div>
  );
}
