import React from 'react';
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
        <div className="flex items-center gap-4 px-10 py-5 glass border-white/5 rounded-2xl group hover:border-brand-indigo/30 transition-all duration-500 hover:shadow-2xl hover:shadow-brand-indigo/5">
            <Icon className="w-6 h-6 text-brand-indigo opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
            <span className="text-sm font-black uppercase tracking-[0.2em] text-foreground/40 group-hover:text-foreground transition-colors font-outfit">
                {logo.name}
            </span>
        </div>
    );
});
LogoItem.displayName = 'LogoItem';

const LogoMarquee: React.FC = () => {
    const doubledLogos = [...LOGO_DATA, ...LOGO_DATA, ...LOGO_DATA];

    return (
        <div className="overflow-hidden w-full py-16 relative">
            <style>{`
                @keyframes marquee-scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.33%); }
                }
                .animate-marquee {
                    animation: marquee-scroll 40s linear infinite;
                }
                .animate-marquee:hover {
                    animation-play-state: paused;
                }
            `}</style>

            <div className="flex animate-marquee w-fit gap-10 px-6">
                {doubledLogos.map((logo, idx) => (
                    <LogoItem key={`${logo.name}-${idx}`} logo={logo} />
                ))}
            </div>

            {/* Gradient Fades */}
            <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-background to-transparent z-10"></div>
            <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-background to-transparent z-10"></div>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <div className="w-full">
            <LogoMarquee />
        </div>
    );
}

export default App;

