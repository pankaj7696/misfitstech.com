import { useState } from 'react';
import { Send, MapPin, Mail, Globe, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    organization: '',
    email: '',
    message: '',
  });
  const [submitStatus, setSubmitStatus] = useState<'IDLE' | 'SENDING' | 'SUCCESS'>('IDLE');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setSubmitStatus('SENDING');

    setTimeout(() => {
      setSubmitStatus('SUCCESS');
      setFormState({ name: '', organization: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section 
      id="contact" 
      className="py-24 relative overflow-hidden px-6 border-t border-slate-900 bg-brand-bg"
    >
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-teal/5 blur-[120px] rounded-full pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-16 max-w-xl">
          <span className="font-sans text-xs text-brand-indigo font-bold uppercase tracking-widest block mb-3">
            Contact // Inquiry
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight font-display">
            Get in Touch
          </h2>
          <p className="text-slate-400 text-sm mt-4 font-sans font-light">
            If you want to collaborate on a financial system or discuss custom fintech requirements, send our operations team an inquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Contact Form */}
          <div className="lg:col-span-7">
            <div className="clean-glass p-6 md:p-8 rounded-sm relative">
              {submitStatus !== 'SUCCESS' ? (
                <form onSubmit={handleSubmit} className="space-y-6 text-left">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name field */}
                    <div className="flex flex-col space-y-2">
                      <label className="font-sans text-xs font-semibold text-slate-400 tracking-wider">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Satoshi Nakamoto"
                        disabled={submitStatus === 'SENDING'}
                        className="bg-brand-dark/40 border border-slate-800 focus:border-brand-blue rounded-sm px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-colors duration-200 font-sans"
                      />
                    </div>

                    {/* Organization field */}
                    <div className="flex flex-col space-y-2">
                      <label className="font-sans text-xs font-semibold text-slate-400 tracking-wider">
                        Organization
                      </label>
                      <input
                        type="text"
                        name="organization"
                        value={formState.organization}
                        onChange={handleInputChange}
                        placeholder="e.g. Capital Corp Ltd"
                        disabled={submitStatus === 'SENDING'}
                        className="bg-brand-dark/40 border border-slate-800 focus:border-brand-blue rounded-sm px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-colors duration-200 font-sans"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col space-y-2">
                    <label className="font-sans text-xs font-semibold text-slate-400 tracking-wider">
                      Business Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="e.g. partner@capitalcorp.com"
                      disabled={submitStatus === 'SENDING'}
                      className="bg-brand-dark/40 border border-slate-800 focus:border-brand-blue rounded-sm px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-colors duration-200 font-sans"
                    />
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col space-y-2">
                    <label className="font-sans text-xs font-semibold text-slate-400 tracking-wider">
                      Inquiry Details
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="Describe your architecture requirements..."
                      disabled={submitStatus === 'SENDING'}
                      className="bg-brand-dark/40 border border-slate-800 focus:border-brand-blue rounded-sm px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-colors duration-200 resize-none font-sans"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitStatus === 'SENDING'}
                    className={`w-full flex items-center justify-center space-x-2 bg-brand-blue hover:bg-blue-600 text-white font-sans font-semibold text-xs py-4 rounded-sm shadow-lg hover:shadow-brand-blue/15 transition-all duration-200 cursor-pointer ${
                      submitStatus === 'SENDING' ? 'opacity-60 cursor-not-allowed' : ''
                    }`}
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitStatus === 'SENDING' ? 'Sending Request...' : 'Submit Inquiry'}</span>
                  </button>
                  
                </form>
              ) : (
                <div className="py-12 flex flex-col items-center text-center space-y-6">
                  <CheckCircle className="w-14 h-14 text-brand-teal" />
                  <div>
                    <h3 className="text-xl font-display font-bold text-white tracking-wide">
                      Inquiry Received
                    </h3>
                    <p className="text-slate-400 text-xs mt-2 max-w-sm font-sans font-light">
                      Thank you. Your message has been successfully routed to our partnership office. Our team will review your requirements and reach out to you within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitStatus('IDLE')}
                    className="font-sans text-xs text-brand-blue border border-brand-blue/30 bg-brand-blue/5 px-5 py-2 hover:bg-brand-blue/15 transition-all duration-200"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Geolocation Info */}
          <div className="lg:col-span-5 w-full">
            <div className="clean-glass p-6 md:p-8 rounded-sm text-left">
              <h3 className="text-white font-display text-sm font-bold tracking-wide mb-6">
                Dubai Headquarters
              </h3>

              <div className="space-y-6">
                
                {/* Physical address */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 rounded bg-brand-blue/5 border border-brand-blue/10 mt-1">
                    <MapPin className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs text-white uppercase font-bold tracking-wider">Office Coordinates</h4>
                    <p className="text-slate-400 text-xs mt-1.5 font-sans font-light leading-relaxed">
                      DIFC Dubai, <br />
                      Dubai International Financial Centre, <br />
                      United Arab Emirates
                    </p>
                  </div>
                </div>

                {/* Email details */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 rounded bg-brand-indigo/5 border border-brand-indigo/10 mt-1">
                    <Mail className="w-5 h-5 text-brand-indigo" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs text-white uppercase font-bold tracking-wider">Electronic Mail</h4>
                    <p className="text-slate-400 text-xs mt-1.5 font-sans font-light leading-relaxed">
                      contact@misfitstech.com
                    </p>
                  </div>
                </div>

                {/* Corporate info */}
                <div className="flex items-start space-x-4 border-t border-slate-900 pt-6">
                  <div className="p-2.5 rounded bg-brand-teal/5 border border-brand-teal/10 mt-1">
                    <Globe className="w-5 h-5 text-brand-teal" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs text-white uppercase font-bold tracking-wider">Operational Jurisdiction</h4>
                    <p className="text-slate-400 text-xs mt-1.5 font-sans font-light leading-relaxed">
                      Operating in accordance with Sandbox Licensing regulations inside the Dubai Financial District.
                    </p>
                  </div>
                </div>

                {/* Simplified aesthetic visual map block */}
                <div className="relative h-28 border border-white/5 bg-slate-900/30 rounded-sm overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px]"></div>
                  
                  {/* Glowing center indicator */}
                  <div className="absolute w-12 h-12 rounded-full border border-brand-blue/15 animate-ping"></div>
                  <div className="absolute w-8 h-8 rounded-full border border-brand-blue/20"></div>
                  <div className="absolute w-2 h-2 rounded-full bg-brand-blue shadow-[0_0_8px_#3b82f6]"></div>
                  
                  <span className="absolute bottom-2 left-3 font-sans text-[8px] text-slate-500 uppercase tracking-widest font-semibold">
                    DIFC NODE LOCK
                  </span>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
