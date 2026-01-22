import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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
        images: [{ url: "", caption: "System Dashboard" }]
    },
    {
        id: "sfcc-002",
        name: "Enterprise SFCC E-commerce",
        desc1: "B2C Salesforce Implementation",
        desc2: "Custom cartridge development and payment integration for international scale.",
        long_desc: "Architected custom business logic within the Salesforce Commerce Cloud (SFCC) framework. Developed robust cartridges (SFRA) for multi-region checkout, inventory synchronization, and custom object attributes. Achieved 99.9% uptime during peak loads through rigorous load testing and cache layer tuning.",
        problems_faced: ["Complex SFRA business logic", "PCI-DSS compliance", "Multi-region scaling"],
        solutions: ["Custom Cartridges", "OCAPI integration", "SFRA architecture"],
        concepts_used: ["B2C Architecture", "Cartridge Design", "E-commerce scaling"],
        tools_used: ["SFCC", "SFRA", "ISML", "JavaScript"],
        link: "#",
        images: [{ url: "/img/sfcc1.png", caption: "Storefront Architecture" }]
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
        images: [{ url: "/img/shop2.png", caption: "Platform Backend" }]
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
        <div className="container mx-auto">
            <div className="bg-[#020617] border border-[#7f1d1d50] shadow-[0_0_30px_rgba(127,29,29,0.1)] rounded-sm overflow-hidden flex flex-col lg:flex-row min-h-[600px]">

                {/* Visual Section - Terminal Frame */}
                <div className="lg:w-1/2 p-1 bg-[#01040f] flex flex-col">
                    <div className="flex items-center gap-1.5 p-3 bg-[#020617] border-b border-[#7f1d1d20]">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#7f1d1d]/40"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-[#7f1d1d]/20"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-[#7f1d1d]/10"></div>
                        <span className="ml-2 text-[10px] font-bold text-[#7f1d1d] tracking-widest uppercase opacity-50">Visual_Buffer_0{currentProjectIndex + 1}</span>
                    </div>
                    <div className="flex-1 relative overflow-hidden group">
                        <img
                            src={currentProject.images[0].url}
                            alt={currentProject.name}
                            className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent"></div>
                        <div className="absolute bottom-6 left-6 right-6">
                            <h3 className="text-2xl font-black text-[#f8fafc] mb-1">
                                <a href={currentProject.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                    {currentProject.name}
                                </a>
                            </h3>
                            <p className="text-[#7f1d1d] text-xs font-bold tracking-widest uppercase">{currentProject.desc1}</p>
                        </div>
                    </div>
                </div>

                {/* Data Section - Terminal View */}
                <div className="lg:w-1/2 p-8 flex flex-col justify-between border-l border-[#7f1d1d20]">
                    <div>
                        <div className="flex items-center justify-between mb-8">
                            <span className="text-[10px] font-bold text-[#7f1d1d] tracking-tighter uppercase opacity-50">Project_Context</span>
                            <span className="text-[10px] text-[#94a3b8] font-mono">0x{currentProjectIndex + 1}A_INIT_PROC</span>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h4 className="text-[10px] font-bold text-[#7f1d1d] uppercase tracking-widest mb-2">/ Objective</h4>
                                <p className="text-sm text-[#f8fafc] leading-relaxed font-medium pl-4 border-l border-[#7f1d1d50]">{currentProject.desc2}</p>
                            </div>

                            <div>
                                <h4 className="text-[10px] font-bold text-[#7f1d1d] uppercase tracking-widest mb-2">/ Technical_Audit</h4>
                                <div className={`text-xs text-[#94a3b8] leading-relaxed transition-all duration-500 overflow-hidden ${isExpanded ? 'max-h-[500px]' : 'max-h-20'}`}>
                                    {currentProject.long_desc}
                                </div>
                                <button
                                    onClick={() => setIsExpanded(!isExpanded)}
                                    className="mt-2 text-[10px] font-black text-[#7f1d1d] uppercase hover:underline"
                                >
                                    {isExpanded ? '[ CLOSE_LOG ]' : '[ VIEW_FULL_LOG ]'}
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-8 pt-4">
                                <div>
                                    <h4 className="text-[10px] font-bold text-[#7f1d1d] uppercase tracking-widest mb-3">/ Build_Stack</h4>
                                    <div className="flex flex-wrap gap-2 text-[10px]">
                                        {currentProject.tools_used.map(t => (
                                            <span key={t} className="px-2 py-0.5 border border-[#7f1d1d30] text-[#f8fafc]">{t}</span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-bold text-[#7f1d1d] uppercase tracking-widest mb-3">/ Solved</h4>
                                    <ul className="space-y-1">
                                        {currentProject.solutions.map(s => (
                                            <li key={s} className="text-[10px] text-[#94a3b8] flex items-center gap-2">
                                                <span className="text-[#7f1d1d]">+</span> {s}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex items-center justify-between border-t border-[#7f1d1d20] pt-6">
                        <div className="flex gap-4">
                            <button onClick={prevProject} className="p-2 border border-[#7f1d1d30] hover:bg-[#7f1d1d] hover:text-[#f8fafc] transition-colors">
                                <ChevronLeft size={16} />
                            </button>
                            <button onClick={nextProject} className="p-2 border border-[#7f1d1d30] hover:bg-[#7f1d1d] hover:text-[#f8fafc] transition-colors">
                                <ChevronRight size={16} />
                            </button>
                        </div>
                        <div className="text-[10px] font-mono text-[#7f1d1d] font-bold">
                            IDX: <span className="text-[#f8fafc]">{currentProjectIndex + 1}</span> / {totalProjects}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;
