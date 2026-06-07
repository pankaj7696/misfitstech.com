import { motion } from 'framer-motion';
import { Layers, ShieldCheck, MapPin, ChevronRight } from 'lucide-react';

interface HeroProps {
  onExploreNamaafin: () => void;
  onDecryptManifesto: () => void;
}

export default function Hero({ onExploreNamaafin, onDecryptManifesto }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } },
  } as const;

  return (
    <section 
      id="hero" 
      className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden px-6 pt-28 pb-20"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-brand-indigo/5 blur-[100px] rounded-full pointer-events-none z-0" />

      {/* Main Hero Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl text-center z-10 flex flex-col items-center"
      >
        {/* Top Badge */}
        <motion.div 
          variants={itemVariants}
          className="flex items-center space-x-2 px-4 py-1.5 rounded-full bg-brand-indigo/10 border border-brand-indigo/20 text-brand-indigo font-sans text-xs font-semibold tracking-wider mb-8"
        >
          <span>TECHNOLOGY VENTURE GROUP</span>
        </motion.div>

        {/* Main Header */}
        <motion.h1 
          variants={itemVariants}
          className="text-4xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight max-w-4xl font-display"
        >
          Engineering the Future of <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue via-brand-indigo to-brand-teal">
            Enterprise FinTech
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          variants={itemVariants}
          className="text-base md:text-lg text-slate-400 max-w-2xl mb-12 font-sans font-light leading-relaxed"
        >
          Misfits Tech is a specialized technology group and venture builder. We design, build, and deploy institutional-grade financial platforms—such as our premiere Lending-as-a-Service venture, <span className="text-white hover:underline cursor-pointer font-medium" onClick={onExploreNamaafin}>namaafin.com</span>.
        </motion.p>

        {/* Call to Actions */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-20"
        >
          <button
            onClick={onExploreNamaafin}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-brand-blue hover:bg-blue-600 text-white font-sans font-semibold text-sm px-8 py-3.5 rounded-sm transition-all duration-200 cursor-pointer shadow-lg hover:shadow-brand-blue/20"
          >
            <span>Explore Ventures</span>
            <ChevronRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={onDecryptManifesto}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-transparent hover:bg-white/5 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-sans font-medium text-sm px-8 py-3.5 rounded-sm transition-all duration-200 cursor-pointer"
          >
            <span>Our Philosophy</span>
          </button>
        </motion.div>

        {/* Structural Telemetry Grid */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
        >
          {/* Card 1 */}
          <div className="clean-glass clean-glass-hover p-6 rounded-sm text-left transition-all duration-300 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded bg-brand-blue/5 border border-brand-blue/10">
                  <Layers className="w-5 h-5 text-brand-blue" />
                </div>
                <span className="text-[10px] font-sans font-bold text-slate-500 tracking-wider uppercase">Active Ventures</span>
              </div>
              <h4 className="text-base font-bold text-white mb-2">Namaafin LaaS</h4>
              <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">
                Our leading white-label lending infrastructure platform, providing modular scoring algorithms and digital debt-routing integrations.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="clean-glass clean-glass-hover p-6 rounded-sm text-left transition-all duration-300 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded bg-brand-indigo/5 border border-brand-indigo/10">
                  <ShieldCheck className="w-5 h-5 text-brand-indigo" />
                </div>
                <span className="text-[10px] font-sans font-bold text-slate-500 tracking-wider uppercase">Architecture</span>
              </div>
              <h4 className="text-base font-bold text-white mb-2">Institutional Grade</h4>
              <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">
                High-availability systems built to handle millions of credit queries, securing capital streams with bank-grade APIs and ledgers.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="clean-glass clean-glass-hover p-6 rounded-sm text-left transition-all duration-300 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded bg-brand-teal/5 border border-brand-teal/10">
                  <MapPin className="w-5 h-5 text-brand-teal" />
                </div>
                <span className="text-[10px] font-sans font-bold text-slate-500 tracking-wider uppercase">Headquarters</span>
              </div>
              <h4 className="text-base font-bold text-white mb-2">DIFC Dubai</h4>
              <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">
                Operating inside Dubai’s premier global financial gateway, perfectly positioned for Middle East, Africa, and South Asia integrations.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
