import { Users, Compass } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  focusArea: string;
  expertise: string[];
  avatarIcon: React.ReactNode;
}

export default function Team() {
  const team: TeamMember[] = [
    {
      name: 'Karan Talwar',
      role: 'Co-Founder & Chief Technologist',
      bio: 'Architect of high-performance transaction pipelines and core database engines. Karan directs the software standards and technology research across the Misfits Tech venture portfolio, leading the development of Namaafin’s core credit-routing algorithms.',
      focusArea: 'Distributed Systems & Architecture',
      expertise: ['Low-Latency APIs', 'Transaction Ledgers', 'High-Performance Go / Rust', 'System Architecture'],
      avatarIcon: <Cpu className="w-6 h-6 text-brand-blue" />,
    },
    {
      name: 'Monideep Purkayastha',
      role: 'Co-Founder & Chief Strategy Officer',
      bio: 'FinTech strategist and business architect. Monideep specializes in algorithmic credit risk, compliance frameworks, regulatory alignment, and institutional capital relations. He designs the risk-weighting parameters and capital syndication bridges for Namaafin.',
      focusArea: 'Venture Strategy & Credit Risk',
      expertise: ['Credit Models', 'Capital Structuring', 'FinTech Regulations', 'Strategic Partnerships'],
      avatarIcon: <Compass className="w-6 h-6 text-brand-indigo" />,
    },
    {
      name: 'Pankaj Badgotra',
      role: 'Co-Founder & Head of Operations',
      bio: 'Operations director and infrastructure engineer. Pankaj manages the deployment systems, security audits, cloud provisioning, and failover frameworks across Misfits Tech, guaranteeing high-availability metrics and 99.99% SLAs for enterprise customers.',
      focusArea: 'Infrastructure & Engineering Operations',
      expertise: ['DevOps & CI/CD', 'Site Reliability (SRE)', 'Kubernetes Orchestration', 'SLA Management'],
      avatarIcon: <Award className="w-6 h-6 text-brand-teal" />,
    },
  ];

  return (
    <section 
      id="team" 
      className="py-24 relative overflow-hidden px-6 border-t border-slate-900 bg-brand-bg"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/5 blur-[120px] rounded-full pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 text-left">
          <div className="max-w-xl">
            <span className="font-sans text-xs text-brand-teal font-bold uppercase tracking-widest block mb-3 flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Leadership // Partners</span>
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight font-display">
              The Founders
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-sans text-sm text-slate-400 max-w-sm">
            Three execution-focused operators combining software engineering, financial modeling, and cloud operations.
          </div>
        </div>

        {/* Team Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => {
            return (
              <div
                key={member.name}
                className="clean-glass clean-glass-hover p-6 md:p-8 rounded-sm transition-all duration-300 relative flex flex-col justify-between h-full text-left"
              >
                <div>
                  {/* Icon & Details */}
                  <div className="flex items-center space-x-3.5 mb-6">
                    <div className="p-3 rounded bg-slate-900 border border-white/5">
                      {member.avatarIcon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white font-display">
                        {member.name}
                      </h3>
                      <p className="text-xs text-brand-indigo font-medium font-sans mt-0.5">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  {/* Biography */}
                  <p className="text-xs text-slate-400 leading-relaxed font-sans font-light mb-6">
                    {member.bio}
                  </p>
                </div>

                {/* Focus & Expertise */}
                <div className="border-t border-slate-900 pt-6 mt-4">
                  <div className="text-[10px] font-sans font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Primary Focus:
                  </div>
                  <div className="text-xs text-slate-300 font-semibold mb-4 font-sans">
                    {member.focusArea}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {member.expertise.map((exp) => (
                      <span 
                        key={exp}
                        className="text-[9px] font-sans text-slate-400 bg-brand-dark border border-white/5 px-2 py-0.5 rounded-sm"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

// Add tiny helper icons that we imported/used
import { Cpu, Award } from 'lucide-react';
