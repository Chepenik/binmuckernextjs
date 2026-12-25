'use client';

import React, { useState } from 'react';
import { AuditForm } from './AuditForm';
import { LoadingState } from './LoadingState';
import { AuditResults } from './AuditResults';
import type { AuditFormData, AuditReport, AuditState } from '@/types/audit';

export function AuditHero() {
  const [state, setState] = useState<AuditState>('idle');
  const [report, setReport] = useState<AuditReport | null>(null);
  const [formData, setFormData] = useState<AuditFormData | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (data: AuditFormData) => {
    setState('loading');
    setError('');
    setFormData(data);

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      // A timeout or crash can answer with an HTML page instead of JSON.
      const json = await res.json().catch(() => null);

      if (!res.ok || !json) {
        setError(json?.error || 'The audit did not finish. Please try again in a minute.');
        setState('error');
        return;
      }

      setReport(json);
      setState('success');
    } catch {
      setError('Could not reach the audit. Check your connection and try again.');
      setState('error');
    }
  };

  const handleReset = () => {
    setState('idle');
    setReport(null);
    setFormData(null);
    setError('');
  };

  return (
    <section id="audit">
      <div className="site-shell route-main audit-shell">
        {/* Section header — always visible */}
        <header className="route-hero route-hero-centered audit-hero">
          <p className="route-eyebrow">Free tool · no signup</p>
          <h1 className="route-title">See how discoverable your business really is.</h1>
          <p className="route-lede">
            Review local search, reputation, content, technical SEO, and AI readiness. Get a clear score and a prioritized next move.
          </p>
        </header>

        {/* State machine */}
        {state === 'idle' && <AuditForm initial={formData} onSubmit={handleSubmit} />}

        {state === 'loading' && <LoadingState />}

        {state === 'success' && report && formData && (
          <AuditResults 
            report={report} 
            onReset={handleReset}
            businessName={formData.businessName}
          />
        )}

        {state === 'error' && (
          <div className="audit-error" role="alert">
            <p>{error}</p>
            <div className="audit-error-actions">
              {formData && (
                <button type="button" onClick={() => handleSubmit(formData)} className="ui-button">
                  Try again
                </button>
              )}
              <button type="button" onClick={() => setState('idle')} className="ui-button-secondary">
                Edit my answers
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
