import React, { useState } from 'react';
import { api } from '../utils/api';

export default function Home() {
  // Service Streams Configuration Mapping
  const services = [
    {
      id: 'web_dev',
      title: 'Custom Web Engineering',
      desc: 'High-performance SPA architectures, real-time sync systems, and serverless application topology designed for immediate scale.',
      stack: 'PERN Stack, Next.js, Vercel Edge, Supabase Core Engine',
      whatsappText: 'Hi Team! I am exploring your custom web development service structures and would love to build an enterprise application. Primary Tech Profile Preference: PERN Stack.'
    },
    {
      id: 'ai_ml',
      title: 'AI/ML Integration Pipelines',
      desc: 'Production-ready LLM application fine-tuning, retrieval-augmented generation (RAG) layouts, and custom vector databases.',
      stack: 'Python, LangChain, OpenAI API, PGVector Analytics',
      whatsappText: 'Hello Solution Architect, I need a custom machine learning integration pipeline designed. Please connect me with engineering staff.'
    },
    {
      id: 'content',
      title: 'Technical Copywriting',
      desc: 'Deep architecture whitepapers, product documentation frameworks, and highly technical developer marketing copy engines.',
      stack: 'MDX Frameworks, Technical SEO, Developer Marketing Documentation',
      whatsappText: 'Hi Content Lead, I am reviewing your content production strategies and want to scale our corporate copywriting footprint.'
    }
  ];

  // Lead Ingestion Wizard Form State Machine Elements
  const [activeStep, setActiveStep] = useState(1);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submissionTrackingId, setSubmissionTrackingId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    serviceCategory: 'web_dev',
    budgetRange: '$5k - $10k',
    timeline: '1-2 Months',
    projectDescription: ''
  });

  // Native Deep Link Injections
  const handleWhatsAppTrigger = (message) => {
    const enterpriseLine = "923001234567"; // Production configuration target
    const link = `https://wa.me/${enterpriseLine}?text=${encodeURIComponent(message)}`;
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNextStep = () => {
    if (activeStep === 1 && (!formData.fullName || !formData.email)) {
      setFormError('Identity configurations and email profile markers are required.');
      return;
    }
    setFormError('');
    setActiveStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setFormError('');
    setActiveStep(prev => prev - 1);
  };

  // Dispatch Data Structure directly to Backend API Routing Ingestion Gateway
  const handleWizardSubmission = async (e) => {
    e.preventDefault();
    if (!formData.projectDescription) {
      setFormError('A granular specification summary is required to populate lead records.');
      return;
    }
    
    setSubmitting(true);
    setFormError('');
    
    try {
      const response = await api.post('/inquiries/submit', formData);
      if (response.success) {
        setSubmissionTrackingId(response.trackingId);
        setFormSubmitted(true);
      }
    } catch (err) {
      setFormError(err.message || 'Transmission pipeline degraded. Verification checks aborted.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-16 py-4">
      {/* Hero Visual Brand Typography Header */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center space-x-2 border border-brand-border bg-brand-muted/50 px-3 py-1 rounded-full">
          <span className="h-1.5 w-1.5 bg-white animate-pulse rounded-full" />
          <span className="text-[10px] tracking-widest font-mono uppercase text-brand-gray">SYSTEMS_ACTIVE_v1.0</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl uppercase font-mono">
          Next-Gen Solutions Engine.
        </h1>
        <p className="text-sm sm:text-base text-brand-gray leading-relaxed max-w-2xl">
          We synthesize highly scalable software templates, build industrial-grade AI infrastructure, and engineer tailored full-stack code bases for fast-moving organizations globally.
        </p>
      </div>

      <hr className="border-brand-border" />

      {/* Primary Service Showcase Blocks Layout */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xs tracking-widest font-mono uppercase text-brand-gray">CORE_CAPABILITIES</h2>
          <p className="text-lg font-medium text-white">Targeted Engineering Workstreams</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {services.map((svc) => (
            <div key={svc.id} className="flex flex-col justify-between border border-brand-border bg-brand-muted/30 p-6 rounded transition-all hover:bg-brand-muted/60 hover:border-white/20">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-brand-gray tracking-wider uppercase">[ {svc.id} ]</span>
                  <span className="h-1.5 w-1.5 bg-brand-border rounded-full" />
                </div>
                <h3 className="text-base font-semibold text-white tracking-tight">{svc.title}</h3>
                <p className="text-xs text-brand-gray leading-relaxed">{svc.desc}</p>
                <div className="pt-2">
                  <span className="block text-[9px] font-mono text-brand-gray uppercase tracking-wider">ARCHITECTURE STACK:</span>
                  <span className="text-[11px] text-white/80 font-mono">{svc.stack}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-brand-border">
                <button
                  onClick={() => handleWhatsAppTrigger(svc.whatsappText)}
                  className="w-full inline-flex items-center justify-center gap-2 border border-brand-border bg-brand-dark px-3 py-2 text-xs font-semibold rounded hover:bg-white hover:text-black transition-all"
                >
                  Discuss via WhatsApp →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-brand-border" />

      {/* Asynchronous Multi-Step Lead Ingestion Form Interface Container */}
      <div className="max-w-xl mx-auto border border-brand-border bg-brand-muted/20 p-8 rounded">
        <div className="mb-6 space-y-1">
          <h3 className="text-sm font-mono uppercase tracking-wider text-white">Project Procurement Ingestion Pipeline</h3>
          <p className="text-xs text-brand-gray">Submit complex operational scopes sequentially to baseline delivery matrices.</p>
        </div>

        {!formSubmitted ? (
          <form onSubmit={handleWizardSubmission} className="space-y-6">
            {/* Wizard Step Progression Bar */}
            <div className="flex items-center justify-between text-[10px] font-mono border-b border-brand-border pb-4 mb-4">
              <span className={activeStep === 1 ? 'text-white underline decoration-2 underline-offset-4' : 'text-brand-gray'}>01 // IDENTITY</span>
              <span className={activeStep === 2 ? 'text-white underline decoration-2 underline-offset-4' : 'text-brand-gray'}>02 // MATRIX</span>
              <span className={activeStep === 3 ? 'text-white underline decoration-2 underline-offset-4' : 'text-brand-gray'}>03 // SCOPE</span>
            </div>

            {formError && (
              <div className="border border-red-900 bg-red-950/40 p-3 rounded text-xs text-red-400 font-mono">
                CRITICAL_ERROR // {formError}
              </div>
            )}

            {/* Step 1: Selection of primary service vertical + personal contact identity profile */}
            {activeStep === 1 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-gray">Primary Target Stream</label>
                  <select 
                    value={formData.serviceCategory} 
                    onChange={(e) => updateField('serviceCategory', e.target.value)}
                    className="w-full border border-brand-border bg-brand-dark px-3 py-2 text-xs text-white rounded focus:border-white focus:outline-none"
                  >
                    <option value="web_dev">Web Development & Cloud Topologies</option>
                    <option value="ai_ml">Custom AI Engineering & LLM Workflows</option>
                    <option value="content">Technical Documentation Writing</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-gray">Full Identity Signature *</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.fullName} 
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className="w-full border border-brand-border bg-brand-dark px-3 py-2 text-xs text-white rounded focus:border-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-gray">Network Email Endpoint *</label>
                  <input 
                    type="email" 
                    placeholder="sarah@enterprise.com"
                    value={formData.email} 
                    onChange={(e) => updateField('email', e.target.value)}
                    className="w-full border border-brand-border bg-brand-dark px-3 py-2 text-xs text-white rounded focus:border-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-gray">Corporate Entity (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Apex Biotech Inc"
                    value={formData.company} 
                    onChange={(e) => updateField('company', e.target.value)}
                    className="w-full border border-brand-border bg-brand-dark px-3 py-2 text-xs text-white rounded focus:border-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Expected monetary budget constraints + desired calendar delivery timeline parameters */}
            {activeStep === 2 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-gray">Allocated Capital Threshold Matrix</label>
                  <select 
                    value={formData.budgetRange} 
                    onChange={(e) => updateField('budgetRange', e.target.value)}
                    className="w-full border border-brand-border bg-brand-dark px-3 py-2 text-xs text-white rounded focus:border-white focus:outline-none"
                  >
                    <option value="$5k - $10k">$5k — $10k USD Baseline Scope</option>
                    <option value="$10k - $25k">$10k — $25k USD Custom Componentry</option>
                    <option value="$25k+">$25k+ USD Enterprise Pipeline Infrastructure</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-gray">Target Calendar Delivery Window</label>
                  <select 
                    value={formData.timeline} 
                    onChange={(e) => updateField('timeline', e.target.value)}
                    className="w-full border border-brand-border bg-brand-dark px-3 py-2 text-xs text-white rounded focus:border-white focus:outline-none"
                  >
                    <option value="Urgent (< 1 Month)">Urgent (Less than 1 Month Delivery)</option>
                    <option value="1-2 Months">Standard Deployment (1-2 Months Cycle)</option>
                    <option value="Strategic Expansion">Strategic Scope (No Fixed Term Constraints)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 3: Detailed project technical specification text canvas */}
            {activeStep === 3 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-gray">Granular Scope Technical Specification Specifications *</label>
                  <textarea 
                    rows={5}
                    placeholder="Provide detailed project requirements, architecture boundaries, and user interface maps..."
                    value={formData.projectDescription} 
                    onChange={(e) => updateField('projectDescription', e.target.value)}
                    className="w-full border border-brand-border bg-brand-dark p-3 text-xs text-white rounded focus:border-white focus:outline-none font-mono"
                  />
                </div>
              </div>
            )}

            {/* Navigation Action Triggers */}
            <div className="flex justify-between items-center pt-2">
              {activeStep > 1 ? (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="border border-brand-border px-4 py-2 text-xs font-mono uppercase rounded text-brand-gray hover:text-white"
                >
                  // BACK
                </button>
              ) : <div />}

              {activeStep < 3 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="border border-brand-border bg-white text-black font-semibold px-4 py-2 text-xs font-mono uppercase rounded hover:bg-brand-gray transition-colors"
                >
                  CONTINUE // →
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className="border border-brand-border bg-white text-black font-bold px-4 py-2 text-xs font-mono uppercase rounded hover:bg-brand-gray disabled:opacity-40 transition-colors"
                >
                  {submitting ? 'EXECUTING...' : 'DISPATCH_LEAD // ⚡'}
                </button>
              )}
            </div>
          </form>
        ) : (
          /* Successful Ingestion View States */
          <div className="text-center py-6 space-y-4 font-mono animate-scaleUp">
            <div className="mx-auto h-8 w-8 rounded-full border border-white text-white flex items-center justify-center font-bold text-sm">
              ✓
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold uppercase text-white">Ingestion Pipeline Synchronized</h4>
              <p className="text-[11px] text-brand-gray max-w-xs mx-auto leading-relaxed">
                Your enterprise requirements record has been locked into our system ledger. Operations triage teams have been alerted.
              </p>
            </div>
            <div className="border border-brand-border bg-brand-dark p-3 rounded inline-block text-[10px] tracking-wider text-white">
              TRACKING_ID: <span className="font-bold underline">{submissionTrackingId}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}