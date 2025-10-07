import React, { useMemo } from 'react';
// FIX: Changed LucideReact icon import to Atom, which is the correct component name for a technology-related icon.
import { Leaf, Database, Atom, HardHat, Bolt, Server, Code, CodeXml, Palette } from 'lucide-react';

// ====================================================================
// 1. DATA AND CONSTANTS
// ====================================================================

// Define the core technology logos, colors, and a Lucide icon for each
const LOGO_DATA = [
    { name: "Laravel", icon: Leaf, color: "text-red-600", bg: "bg-red-50" },
    { name: "MySQL", icon: Database, color: "text-blue-500", bg: "bg-blue-50" },
    // Using Atom icon for React
    { name: "React", icon: Atom, color: "text-cyan-400", bg: "bg-cyan-50" },
    { name: "Node.js", icon: Bolt, color: "text-green-600", bg: "bg-green-50" },
    { name: "Next.js", icon: Server, color: "text-black dark:text-white", bg: "bg-gray-200 dark:bg-gray-700" },
    { name: "REST API", icon: HardHat, color: "text-purple-500", bg: "bg-purple-50" },
    { name: "HTML", icon: CodeXml, color: "text-orange-500", bg: "bg-orange-50" },
    { name: "JS", icon: Code, color: "text-yellow-500", bg: "bg-yellow-50" },
    { name: "CSS", icon: Palette, color: "text-blue-600", bg: "bg-blue-50" },
];

// List of custom animation classes for randomized application
const ANIMATION_CLASSES = [
    'animate-bounce-1',
    'animate-pulse-1',
    'animate-rotate-1',
];

// ====================================================================
// 2. HELPER COMPONENTS
// ====================================================================

interface LogoItemProps {
    logo: typeof LOGO_DATA[number];
    animationClass: string;
}

/**
 * Renders a single logo item with randomized animation applied.
 */
const LogoItem: React.FC<LogoItemProps> = React.memo(({ logo, animationClass }) => {
    const Icon = logo.icon;

    // Apply a random delay to the subtle animation for a more dynamic look
    const randomDelay = useMemo(() => {
        // Generates a delay between 0s and 3s (e.g., 'animation-delay: 1.2s')
        return Math.random() * 3;
    }, []);

    return (
        <div 
            className={`flex items-center justify-center p-4 m-4 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 w-48 flex-shrink-0 ${logo.bg} dark:bg-gray-800 ${animationClass}`}
            style={{ animationDelay: `${randomDelay}s` }}
        >
            <Icon className={`w-8 h-8 mr-3 ${logo.color}`} />
            <span className={`text-lg font-semibold text-gray-800 dark:text-gray-200 whitespace-nowrap`}>
                {logo.name}
            </span>
        </div>
    );
});
LogoItem.displayName = 'LogoItem';

// ====================================================================
// 3. MAIN MARQUEE COMPONENT
// ====================================================================

const LogoMarquee: React.FC = () => {
    // Generate two copies of the logos, with a randomly selected animation class for each
    const logosWithAnimations = useMemo(() => {
        const fullList = [];
        const originalLogos = LOGO_DATA.map((logo, index) => ({
            ...logo,
            // Randomly pick an animation class
            animationClass: ANIMATION_CLASSES[Math.floor(Math.random() * ANIMATION_CLASSES.length)],
            key: `logo-orig-${index}`,
        }));

        // Duplicate the list (logos, logos) for seamless infinite scrolling
        fullList.push(...originalLogos);
        fullList.push(...originalLogos.map((logo, index) => ({
            ...logo,
            key: `logo-dup-${index}`,
        })));

        return fullList;
    }, []);


    return (
        // The outer div hides the overflow
        <div className="overflow-hidden w-full py-8 bg-gray-100 dark:bg-gray-900 border-y border-gray-300 dark:border-gray-700">
            {/* Custom CSS for Marquee and subtle individual animations */}
            <style>{`
                /* 1. Marquee Scroll Keyframes (from right to left) */
                @keyframes marquee-scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); } /* Translate by 50% since we duplicated the content */
                }

                /* 2. Individual Random Animation Keyframes */
                /* Bounce: Subtle vertical lift */
                @keyframes bounce-1 {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-3px); }
                }
                /* Pulse: Subtle shadow change */
                @keyframes pulse-1 {
                    0%, 100% { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1); }
                    50% { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1); }
                }
                /* Rotate: Subtle rotation */
                @keyframes rotate-1 {
                    0%, 100% { transform: rotate(0deg); }
                    50% { transform: rotate(0.5deg); }
                }

                /* Animation Application */
                .animate-scroll {
                    animation: marquee-scroll 60s linear infinite;
                    will-change: transform;
                }
                .animate-bounce-1 {
                    animation: bounce-1 4s ease-in-out infinite alternate;
                }
                .animate-pulse-1 {
                    animation: pulse-1 5s ease-in-out infinite alternate;
                }
                .animate-rotate-1 {
                    animation: rotate-1 6s ease-in-out infinite alternate;
                }
            `}</style>

            {/* The inner container applies the scroll animation */}
            <div className="flex animate-scroll w-[200%]">
                {logosWithAnimations.map((logo) => (
                    <LogoItem 
                        key={logo.key} 
                        logo={logo} 
                        animationClass={logo.animationClass} 
                    />
                ))}
            </div>
        </div>
    );
};

// ====================================================================
// 4. APP WRAPPER
// ====================================================================

const App: React.FC = () => {
    return (
        <div className="flex flex-col justify-center items-center p-4 dark:bg-gray-900 font-sans">
            {/* <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Infinitely Scrolling Tech Stack
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-12 text-center max-w-xl">
                Watch the logos glide by, each with a subtle, random animation for a dynamic effect.
            </p>
             */}
            {/* The Marquee Component */}
            <LogoMarquee />

            <div className="mt-12 text-center">
                {/* <p className="text-sm text-gray-500 dark:text-gray-600">
                    This component uses custom CSS keyframes within React for both the infinite horizontal scroll and the randomized, subtle individual animations.
                </p> */}
            </div>
        </div>
    );
}

export default App;
