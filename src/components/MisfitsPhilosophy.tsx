import { Shield, Sparkles, Cpu } from 'lucide-react';

export default function MisfitsPhilosophy() {
  const principles = [
    {
      icon: <Cpu className="w-5 h-5 text-brand-blue" />,
      title: 'Clarity Over Complexity',
      description: 'We believe software should be lean and elegant. We write clean, compile-efficient code, deliberately removing the organizational layers and software bloat that slow enterprise projects down.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-brand-indigo" />,
      title: 'Engineered for Velocity',
      description: 'Institutional-grade transactions demand sub-millisecond execution. We architect database engines and messaging clusters capable of handling massive concurrent scaling with absolute stability.',
    },
    {
      icon: <Shield className="w-5 h-5 text-brand-teal" />,
      title: 'Compliance as Code',
      description: 'We natively embed regulatory frameworks, audit trails, and banking standards directly into our platforms, bridging legal compliance with high-performance software integrations.',
    },
  ];

  return (
    <section 
      id="philosophy" 
      className="py-24 relative overflow-hidden px-6 border-t border-slate-900 bg-brand-bg glow-overlay-indigo"
    >
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-brand-indigo/5 blur-[120px] rounded-full pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Manifesto Copy */}
          <div className="lg:col-span-6 text-left">
            <span className="font-sans text-xs text-brand-indigo font-bold uppercase tracking-widest block mb-3">
              Corporate Philosophy // Ethos
            </span>
            
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-8 font-display">
              The Misfits <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-indigo to-brand-teal">
                Manifesto
              </span>
            </h2>

            <div className="space-y-6 text-slate-400 font-sans font-light text-sm md:text-base leading-relaxed">
              <p>
                In the financial technology space, complexity is frequently manufactured to justify administrative structures. Systems are bloated, transaction speeds are throttled, and legacy systems block agility.
              </p>
              <p>
                We do not fit in because <strong className="text-white font-medium">we refuse to accept this friction</strong>. As a venture builder group, Misfits Tech operates under a singular philosophy: write bulletproof, elegant software that executes without compromise.
              </p>
              <p>
                Under our umbrella, <strong className="text-brand-indigo font-medium">namaafin.com</strong> serves as a living proof of this concept. It abstracts away Swift protocols, banking regulations, and credit models into clean, unified APIs.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 mt-10 border-t border-slate-900 pt-8">
              <div>
                <div className="text-brand-indigo font-display font-bold text-2xl md:text-3xl">0</div>
                <div className="text-[9px] text-slate-500 font-sans tracking-widest mt-1 uppercase font-bold">Bureaucracy Layers</div>
              </div>
              <div>
                <div className="text-white font-display font-bold text-2xl md:text-3xl">100%</div>
                <div className="text-[9px] text-slate-500 font-sans tracking-widest mt-1 uppercase font-bold">Ownership in Code</div>
              </div>
              <div>
                <div className="text-brand-teal font-display font-bold text-2xl md:text-3xl">&lt;2.0s</div>
                <div className="text-[9px] text-slate-500 font-sans tracking-widest mt-1 uppercase font-bold">Credit Decision SLA</div>
              </div>
            </div>
          </div>

          {/* Right Side: Structured Values Grid */}
          <div className="lg:col-span-6 w-full space-y-6 text-left">
            {principles.map((pr, idx) => (
              <div 
                key={idx} 
                className="clean-glass clean-glass-hover p-6 rounded-sm transition-all duration-300 relative overflow-hidden"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 rounded bg-slate-900 border border-white/5 mt-0.5">
                    {pr.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2 font-display">{pr.title}</h3>
                    <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">
                      {pr.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
