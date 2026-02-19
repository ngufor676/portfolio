import React from 'react';
import { Copyright } from 'lucide-react';

// ====================================================================
// FOOTER COMPONENT
// ====================================================================

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-background border-t border-white/5 py-16 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-brand-indigo to-transparent opacity-20"></div>

            <div className="container mx-auto px-6 flex flex-col items-center">
                <div className="flex items-center gap-4 mb-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-indigo animate-pulse"></div>
                    <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse"></div>
                </div>

                <div className="text-2xl font-black text-white tracking-tighter mb-4 font-outfit">
                    <span className="text-brand-indigo">PRECIOUS</span>
                    <span className="text-white/30">.</span>
                    <span className="text-brand-cyan">DEV</span>
                </div>

                <p className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.5em] mb-8 font-mono">
                    ENGINEERED_SYSTEM // BUILD_2026.4
                </p>

                <div className="flex flex-wrap justify-center items-center gap-8 text-[11px] font-mono text-foreground/40 mb-12">
                    <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-green-500"></div> CORE: OPERATIONAL</span>
                    <span className="opacity-20">|</span>
                    <span>COORDS: 4.0533° N, 9.7655° E</span>
                    <span className="opacity-20">|</span>
                    <span>TDM: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })} GMT+1</span>
                </div>

                <div className="text-center text-[10px] text-foreground/20 font-black tracking-[0.2em] uppercase">
                    <span className="flex items-center justify-center gap-2">
                        <Copyright size={12} /> {currentYear} NGUFOR PRECIOUS DIVINE // ALL_RIGHTS_RESERVED
                    </span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
