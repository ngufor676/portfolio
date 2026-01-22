import React, { useMemo } from 'react';
// FIX: Changed LucideReact icon import to Atom, which is the correct component name for a technology-related icon.
import { Leaf, Database, Atom, HardHat, Bolt, Server, Code, CodeXml, Palette } from 'lucide-react';

// ====================================================================
// 1. DATA AND CONSTANTS
// ====================================================================

// Define the core technology logos, colors, and a Lucide icon for each
const LOGO_DATA = [
    { name: "Laravel", icon: Leaf },
    { name: "MySQL", icon: Database },
    { name: "React", icon: Atom },
    { name: "Node.js", icon: Bolt },
    { name: "Next.js", icon: Server },
    { name: "REST API", icon: HardHat },
    { name: "HTML", icon: CodeXml },
    { name: "JS", icon: Code },
    { name: "CSS", icon: Palette },
];

const LogoItem: React.FC<{ logo: typeof LOGO_DATA[number] }> = React.memo(({ logo }) => {
    const Icon = logo.icon;
    return (
        <div className="flex items-center gap-3 px-8 py-4 bg-[#020617] border border-[#7f1d1d20] group hover:border-[#7f1d1d50] transition-all duration-300">
            <Icon className="w-5 h-5 text-[#7f1d1d] opacity-60 group-hover:opacity-100 transition-opacity" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#94a3b8] group-hover:text-[#f8fafc] transition-colors">
                {logo.name}
            </span>
        </div>
    );
});
LogoItem.displayName = 'LogoItem';

const LogoMarquee: React.FC = () => {
    const doubledLogos = [...LOGO_DATA, ...LOGO_DATA, ...LOGO_DATA];

    return (
        <div className="overflow-hidden w-full py-12 relative">
            <style>{`
                @keyframes marquee-scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.33%); }
                }
                .animate-marquee {
                    animation: marquee-scroll 30s linear infinite;
                }
                .animate-marquee:hover {
                    animation-play-state: paused;
                }
            `}</style>

            <div className="flex animate-marquee w-fit gap-8 px-4">
                {doubledLogos.map((logo, idx) => (
                    <LogoItem key={`${logo.name}-${idx}`} logo={logo} />
                ))}
            </div>

            {/* Gradient Fades */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#020617] to-transparent z-10"></div>
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#020617] to-transparent z-10"></div>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <div className="w-full bg-[#020617]">
            <LogoMarquee />
        </div>
    );
}

export default App;

