import React from 'react';
import { Copyright } from 'lucide-react';

// ====================================================================
// FOOTER COMPONENT
// ====================================================================

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-[#01040f] border-t border-[#7f1d1d20] py-12">
            <div className="container mx-auto px-4 flex flex-col items-center">
                <div className="flex items-center gap-2 mb-6">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7f1d1d]"></div>
                    <div className="h-[1px] w-12 bg-[#7f1d1d30]"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7f1d1d]"></div>
                </div>

                <p className="text-[10px] font-black text-[#7f1d1d] uppercase tracking-[0.4em] mb-4">
                    NGUFOR_SYS_TERMINAL // v2.0.4
                </p>

                <div className="flex items-center gap-6 text-[10px] font-mono text-[#94a3b8] mb-8">
                    <span>STATUS: ONLINE</span>
                    <span className="opacity-30">|</span>
                    <span>LOC: 4.0533° N, 9.7655° E</span>
                    <span className="opacity-30">|</span>
                    <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} GMT</span>
                </div>

                <div className="text-center text-[10px] text-[#475569] font-medium tracking-widest uppercase">
                    <span className="flex items-center justify-center gap-1">
                        <Copyright size={10} /> {currentYear} NGUFOR DIVINE. SECURED_TRANSMISSION
                    </span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
