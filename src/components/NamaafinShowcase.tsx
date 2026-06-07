import { useState } from 'react';
import { ShieldCheck, Database, Landmark, UserCheck, ArrowRight } from 'lucide-react';

interface ProductModule {
  id: string;
  name: string;
  icon: React.ReactNode;
  summary: string;
  description: string;
  features: string[];
  metrics: {
    label: string;
    value: string;
  }[];
}

export default function NamaafinShowcase() {
  const [activeModuleId, setActiveModuleId] = useState<string>('underwriting');

  const modules: ProductModule[] = [
    {
      id: 'kyc',
      name: 'Onboarding & e-KYC Portal',
      icon: <UserCheck className="w-5 h-5 text-brand-blue" />,
      summary: 'Frictionless customer onboarding and automated identity verification.',
      description: 'The front-end entry point that simplifies applications, integrates with government registries like UAE Pass, and conducts real-time anti-money laundering (AML) checks.',
      features: [
        'Biometric verification and face match check',
        'Direct connection to federal e-KYC registries',
        'Instant PEP and Sanction list screening',
        'Secure upload and OCR document processing',
      ],
      metrics: [
        { label: 'Onboarding Time', value: '< 2 minutes' },
        { label: 'Registry Match SLA', value: '99.98%' },
        { label: 'Compliance Level', value: 'Bank Grade' },
      ],
    },
    {
      id: 'underwriting',
      name: 'Algorithmic Underwriting Engine',
      icon: <Database className="w-5 h-5 text-brand-indigo" />,
      summary: 'Data-driven risk assessment and automated credit scoring.',
      description: 'The core risk assessment gateway. By connecting via banking APIs to credit bureaus (such as AECB) and utilizing alternative data classifiers, it calculates credit scores and structures credit limits within seconds.',
      features: [
        'Dynamic AECB credit report analysis',
        'Alternative data assessment modules',
        'Flexible risk-weighting parameters',
        'Custom underwriting rules manager',
      ],
      metrics: [
        { label: 'Decision Speed', value: '1.8 seconds' },
        { label: 'Alternative Data API', value: '< 50ms latency' },
        { label: 'Model Accuracy', value: '96.4% Gini Index' },
      ],
    },
    {
      id: 'liquidity',
      name: 'Liquidity & SWIFT Gateway',
      icon: <Landmark className="w-5 h-5 text-brand-teal" />,
      summary: 'Seamless connectivity between capital providers and disbursements.',
      description: 'Structures communication channels between corporate lenders, commercial banks, and borrowers. Uses ISO 20022 message parsing and direct SWIFT bridges to route capital securely.',
      features: [
        'ISO 20022 and SWIFT format validation',
        'Automated liquidity pool reserve checking',
        'Escrow account allocation rails',
        'Immediate local settlement bridges (FTS/IPP)',
      ],
      metrics: [
        { label: 'Transfer Settlement', value: 'Real-Time' },
        { label: 'Supported Standards', value: 'ISO 20022' },
        { label: 'Sync Resilience', value: 'Multi-node' },
      ],
    },
    {
      id: 'ledger',
      name: 'Smart Ledger & Repayment System',
      icon: <ShieldCheck className="w-5 h-5 text-brand-blue" />,
      summary: 'Transaction immutability and automated collections tracking.',
      description: 'The core database recording debt obligations. Manages automated repayment cron collections, maps payment links, and manages direct debits securely under central bank guidelines.',
      features: [
        'Immutable double-entry book balancing',
        'UAE Direct Debit (UAEDDS) connection',
        'Automated amortization table generators',
        'Comprehensive auditor reporting suites',
      ],
      metrics: [
        { label: 'Ledger Audit Level', value: 'SOC 2 Type II' },
        { label: 'Collections Success', value: '98.8%' },
        { label: 'Repayment Gateways', value: 'Multi-carrier' },
      ],
    },
  ];

  const activeModule = modules.find(m => m.id === activeModuleId) || modules[1];

  return (
    <section 
      id="namaafin" 
      className="py-24 relative overflow-hidden px-6 border-t border-slate-900 bg-brand-bg"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 text-left">
          <div className="max-w-2xl">
            <span className="font-sans text-xs text-brand-indigo font-bold uppercase tracking-widest block mb-3">
              Core Ventures // Portfolio
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight font-display">
              Namaafin: Lending <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-brand-teal">
                as a Service (LaaS)
              </span>
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-sans text-sm text-slate-400 max-w-sm">
            Developed and operated by Misfits Tech, <span className="text-brand-teal font-semibold">namaafin.com</span> serves as an API-first financial middleware bridging institutions and borrowers.
          </div>
        </div>

        {/* Modular Product Explorer */}
        <div className="clean-glass rounded-sm overflow-hidden p-6 md:p-10 relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column: Module Selection Buttons */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
              <div className="text-left mb-6">
                <span className="text-[10px] font-sans font-bold text-brand-blue tracking-wider uppercase">Platform Pillars</span>
                <h3 className="text-xl font-bold text-white mt-1 font-display">Modular Architecture</h3>
                <p className="text-xs text-slate-400 mt-2 font-light">
                  Namaafin streamlines credit by dividing complex banking tasks into four high-performance software modules.
                </p>
              </div>

              <div className="space-y-3">
                {modules.map((mod) => {
                  const isActive = activeModuleId === mod.id;
                  
                  return (
                    <button
                      key={mod.id}
                      onClick={() => setActiveModuleId(mod.id)}
                      className={`w-full text-left p-4 rounded-sm border transition-all duration-200 cursor-pointer flex items-center justify-between ${
                        isActive
                          ? 'bg-brand-dark border-brand-blue/40 shadow-md shadow-brand-blue/5'
                          : 'bg-transparent border-white/5 hover:border-slate-800 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center space-x-3.5">
                        <div className={`p-2 rounded ${isActive ? 'bg-brand-blue/10' : 'bg-slate-900/60'}`}>
                          {mod.icon}
                        </div>
                        <div>
                          <h4 className={`text-xs font-semibold uppercase tracking-wider ${isActive ? 'text-white' : 'text-slate-300'}`}>
                            {mod.name.split(' & ')[0]}
                          </h4>
                          <p className="text-[10px] text-slate-400 font-light mt-0.5 max-w-[220px] truncate">
                            {mod.summary}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className={`w-4 h-4 transition-transform duration-200 ${isActive ? 'text-brand-blue translate-x-1' : 'text-slate-600'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Dynamic Detail Panel */}
            <div className="lg:col-span-7 bg-brand-dark/30 border border-white/5 rounded-sm p-6 md:p-8 flex flex-col justify-between">
              
              {/* Pillar Header */}
              <div className="text-left">
                <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-6">
                  <span className="font-sans text-[10px] text-brand-indigo font-bold uppercase tracking-widest flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-indigo animate-pulse"></span>
                    <span>Component: {activeModule.id.toUpperCase()}</span>
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">INTEGRATION READY</span>
                </div>

                <h3 className="text-lg font-bold text-white font-display mb-2">{activeModule.name}</h3>
                <p className="text-xs text-slate-400 font-sans font-light leading-relaxed mb-6">
                  {activeModule.description}
                </p>

                {/* Features List */}
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 font-sans">Core Capabilities:</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-slate-400 font-sans font-light">
                  {activeModule.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-brand-indigo mr-2 select-none font-bold">•</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* SLA Telemetry Grid */}
              <div className="grid grid-cols-3 gap-4 border-t border-slate-900 pt-6 mt-8">
                {activeModule.metrics.map((metric, idx) => (
                  <div key={idx} className="text-left">
                    <div className="text-[9px] text-slate-500 font-sans uppercase font-bold tracking-wider">{metric.label}</div>
                    <div className="text-sm font-semibold text-white mt-1">{metric.value}</div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
