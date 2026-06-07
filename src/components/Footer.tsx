import { Cpu, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-cyber-black border-t border-slate-900 py-12 px-6 relative overflow-hidden text-slate-500 font-sans text-xs">
      
      {/* Visual Overlay */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        
        {/* Left: Branding & Copy */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <div className="flex items-center space-x-2 text-white font-mono font-bold tracking-wider">
            <Cpu className="w-4 h-4 text-cyber-cyan" />
            <span>MISFITS<span className="text-cyber-cyan font-light font-sans ml-0.5 text-[10px] tracking-widest">TECH</span></span>
          </div>
          <p className="font-light text-slate-500 text-center md:text-left mt-1 max-w-xs leading-normal">
            An elite financial technology cluster operating out of Dubai, UAE.
          </p>
          <p className="text-[10px] text-slate-600 font-mono mt-2 uppercase">
            © {currentYear} MISFITS TECH GROUP. ALL RIGHTS RESERVED.
          </p>
        </div>

        {/* Center: Portfolios & Products */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest font-bold">PORTFOLIO_NODES</span>
          <div className="flex flex-col space-y-1 items-center md:items-start">
            <a 
              href="https://namaafin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyber-cyan transition-colors duration-200 flex items-center space-x-1 font-mono text-[11px]"
            >
              <span>namaafin.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-[10px] text-slate-600 leading-normal">Lending-as-a-Service Platform</span>
          </div>
        </div>

        {/* Right: Telemetry & Cluster State */}
        <div className="flex flex-col items-center md:items-end space-y-2 text-center md:text-right">
          <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest font-bold">CLUSTER_METRICS</span>
          <div className="flex items-center space-x-2 font-mono text-[10px] bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-cyber-green animate-pulse"></span>
            <span className="text-slate-400">CLUSTER_SYNC: SECURE</span>
            <span className="text-slate-600">|</span>
            <span className="text-cyber-cyan">NODE_DIFC</span>
          </div>
          <p className="text-[9px] text-slate-600 mt-1 uppercase max-w-[200px] leading-normal">
            LICENSED UNDER SANDBOX AUTHORIZATIONS - DUBAI, UAE
          </p>
        </div>

      </div>
    </footer>
  );
}
