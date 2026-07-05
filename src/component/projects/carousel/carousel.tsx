import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

// ====================================================================
// 1. DATA STRUCTURE AND SAMPLE DATA
// ====================================================================

/**
 * Interface defining the structure for a single portfolio project.
 * NOTE: The 'images' array is used, but only the first image is displayed 
 * on the left side to carousel the *entire project card* content.
 */
interface IProject {
    id: string;
    name: string;
    desc1: string;
    desc2: string;
    long_desc: string;
    problems_faced: string[];
    solutions: string[];
    concepts_used: string[];
    tools_used: string[];
    link: string;
    images: {
        url: string;
        caption: string;
    }[];
}

const PROJECTS_DATA: IProject[] = [
    {
        id: "ici-004",
        name: "plateau237 Dashboard",
        desc1: "Laravel-Powered Food Ecosystem",
        desc2: "Advanced management system for culinary platforms.",
        long_desc: "A robust backend system built with Laravel, featuring a comprehensive admin interface powered by Filament. Integrated Spatie for granular RBAC, Cloudinary for high-performance image handling, and optimized MySQL schemas for rapid data retrieval. The system serves as a central hub for managing food listings, orders, and user interactions with extreme efficiency.",
        problems_faced: ["Complex user permissions", "Dynamic image scaling", "Reliable database migrations"],
        solutions: ["Filament Admin panels", "Spatie permissions", "Cloudinary SDK integration"],
        concepts_used: ["RBAC", "CMS Design", "Asset Management", "MVC"],
        tools_used: ["Laravel", "Filament", "Cloudinary", "Spatie", "MySQL"],
        link: "https://plateau237.onrender.com",
        images: [{ url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200", caption: "plateau237 Hub" }]
    },
    {
        id: "afriq-005",
        name: "Afriqstyle Fashion",
        desc1: "Next.js + Laravel E-commerce",
        desc2: "Premium fashion marketplace with futuristic UI.",
        long_desc: "A high-end fashion platform utilizing Next.js for a lightning-fast frontend experience and Laravel as a powerful API backend. Features immersive visual storytelling, seamless checkout flows, and specialized inventory management. Focused on delivering a high-quality, responsive interface for African fashion enthusiasts globally.",
        problems_faced: ["High-resolution image performance", "Real-time inventory sync", "Responsive fashion layouts"],
        solutions: ["Next.js Image optimization", "RESTful Laravel API", "Tailwind styling"],
        concepts_used: ["Headless E-commerce", "SSR", "API Design", "UX Architecture"],
        tools_used: ["Next.js", "Laravel", "Tailwind", "Radix UI", "PostgreSQL"],
        link: "https://afriqstyle.vercel.app",
        images: [{ url: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=1200", caption: "Afriqstyle Experience" }]
    },
    {
        id: "doc-001",
        name: "Doqus 237 Portal",
        desc1: "Official Cameroon Documents Platform",
        desc2: "Unified repository for government procedures and document acquisition.",
        long_desc: "A high-performance portal managing thousands of government documents. Implemented with Next.js for SSR, it features intelligent search, geospatial mapping via Mapbox, and aggressive asset optimization. The system architecture focuses on low-latency delivery across varied connectivity standards in Cameroon.",
        problems_faced: ["High-volume unstructured data", "Low connectivity optimization", "Geospatial indexing"],
        solutions: ["SSR with Next.js", "MongoDB aggregation", "Mapbox integration"],
        concepts_used: ["SSR", "Indexing", "Geomapping", "PWA"],
        tools_used: ["Next.js", "Node.js", "MongoDB", "Tailwind"],
        link: "https://doqus237.vercel.app",
        images: [{ url: "https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&q=80&w=1200", caption: "System Dashboard" }]
    },
    {
        id: "2nshop-003",
        name: "2N Shop Ecosystem",
        desc1: "Full-stack Laravel E-commerce",
        desc2: "Comprehensive retail solution with RBAC and advanced search.",
        long_desc: "A modular e-commerce engine built on the Laravel stack. Features include a custom search engine optimized via MySQL indexing, a granular Role-Based Access Control (RBAC) system, and a headless-ready API architecture. Prioritized technical SEO and system-wide analytic tracking.",
        problems_faced: ["Query performance at scale", "Granular RBAC", "Technical SEO"],
        solutions: ["Advanced MySQL Indexing", "Laravel Permissions", "Headless API"],
        concepts_used: ["MVC", "RBAC", "DB Design", "RESTful API"],
        tools_used: ["Laravel", "PHP", "MySQL", "Git"],
        link: "https://shop.2ncorporate.com",
        images: [{ url: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=1200", caption: "Platform Backend" }]
    }
];

const App: React.FC = () => {
    const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
    const [isExpanded, setIsExpanded] = useState(false);
    const totalProjects = PROJECTS_DATA.length;
    const currentProject = PROJECTS_DATA[currentProjectIndex];

    const nextProject = () => setCurrentProjectIndex((prev) => (prev + 1) % totalProjects);
    const prevProject = () => setCurrentProjectIndex((prev) => (prev - 1 + totalProjects) % totalProjects);

    return (
        <div className="container mx-auto px-6">
            <div className="glass rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row min-h-[600px] border-white/10 shadow-2xl">

                {/* Visual Section */}
                <div className="lg:w-1/2 relative group overflow-hidden">
                    <img
                        src={currentProject.images[0].url || "/project-placeholder.jpg"}
                        alt={currentProject.name}
                        className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-105 group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>

                    <div className="absolute top-8 left-8">
                        <div className="px-4 py-1 rounded-full glass border-white/10 text-[10px] font-black tracking-widest uppercase text-brand-indigo">
                            Visual.Asset.0{currentProjectIndex + 1}
                        </div>
                    </div>

                    <div className="absolute bottom-12 left-12 right-12">
                        <motion.div
                            key={currentProject.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3 className="text-4xl md:text-5xl font-black text-white mb-4 font-outfit">
                                {currentProject.name}
                            </h3>
                            <div className="flex gap-3">
                                <span className="text-brand-cyan text-xs font-bold tracking-widest uppercase px-3 py-1 glass rounded-full border-brand-cyan/20">
                                    {currentProject.desc1}
                                </span>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Data Section */}
                <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-between bg-white/[0.02]">
                    <div className="space-y-12">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-foreground/40 uppercase tracking-[0.3em]">Project.Intelligence</span>
                            <div className="flex gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-indigo animate-ping"></span>
                                <span className="text-[10px] text-brand-indigo font-mono">0x{currentProjectIndex + 1}A_STABLE</span>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div>
                                <h4 className="text-[10px] font-black text-brand-indigo uppercase tracking-widest mb-4 opacity-70">/ THE_MISSION</h4>
                                <p className="text-xl text-foreground/90 font-outfit leading-snug">{currentProject.desc2}</p>
                            </div>

                            <motion.div
                                key={currentProject.id + "desc"}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <h4 className="text-[10px] font-black text-brand-indigo uppercase tracking-widest mb-4 opacity-70">/ SYSTEM_SPECS</h4>
                                <div className={`text-sm text-foreground/60 leading-relaxed font-light ${isExpanded ? '' : 'line-clamp-3'}`}>
                                    {currentProject.long_desc}
                                </div>
                                <button
                                    onClick={() => setIsExpanded(!isExpanded)}
                                    className="mt-4 text-[10px] font-black text-brand-cyan uppercase tracking-tighter hover:text-brand-magenta transition-colors"
                                >
                                    {isExpanded ? '[ COLLAPSE_LOG ]' : '[ DECRYPT_PROTOCOL ]'}
                                </button>
                            </motion.div>

                            <div className="grid grid-cols-2 gap-12 border-t border-white/5 pt-8">
                                <div>
                                    <h4 className="text-[10px] font-black text-brand-indigo uppercase tracking-widest mb-4 opacity-70">/ TECHNOLOGY</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {currentProject.tools_used.map(t => (
                                            <span key={t} className="px-3 py-1 glass border-white/10 text-[10px] text-foreground/70 rounded-md">{t}</span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black text-brand-indigo uppercase tracking-widest mb-4 opacity-70">/ INTEGRATIONS</h4>
                                    <ul className="space-y-2">
                                        {currentProject.solutions.map(s => (
                                            <li key={s} className="text-[10px] text-foreground/50 flex items-center gap-3">
                                                <div className="w-1 h-1 rounded-full bg-brand-magenta"></div> {s}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 flex items-center justify-between border-t border-white/5 pt-10">
                        <div className="flex gap-4 items-center">
                            <div className="flex gap-2">
                                <button onClick={prevProject} className="p-4 glass rounded-xl hover:bg-brand-indigo hover:text-white transition-all shadow-lg hover:shadow-brand-indigo/20">
                                    <ChevronLeft size={20} />
                                </button>
                                <button onClick={nextProject} className="p-4 glass rounded-xl hover:bg-brand-indigo hover:text-white transition-all shadow-lg hover:shadow-brand-indigo/20">
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                            {currentProject.link && currentProject.link !== "#" && (
                                <a
                                    href={currentProject.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-4 glass border-brand-indigo/30 text-brand-indigo font-black text-[10px] uppercase tracking-[0.3em] rounded-xl hover:bg-brand-indigo hover:text-white transition-all ml-2"
                                >
                                    View Live Uplink
                                </a>
                            )}
                        </div>
                        <div className="text-[10px] font-black font-mono text-foreground/30">
                            NODE_IDX: <span className="text-brand-magenta font-black">{currentProjectIndex + 1}</span> / {totalProjects}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;
