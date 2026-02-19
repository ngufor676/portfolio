import React, { useState } from 'react';
import { ChevronUp, ChevronDown, BookOpen, Star, Target } from 'lucide-react';

interface IEducationEntry {
    id: string;
    name: string;
    institution: string;
    gpa: string;
    summary: string;
    details: string;
    curriculum: string[];
    outcomes: string[];
    stack: string[];
}

const EDUCATIONAL_DATA: IEducationEntry[] = [
    {
        id: "btech-001",
        name: "Software Engineering / Computer Engineering",
        institution: "Institut Universitaire de la Côte",
        gpa: "3.40 / 4.0",
        summary: "Second Class Honours (Upper Division). Focused on systems architecture and scalable development.",
        details: "Comprehensive four-year program emphasizing design patterns, full-stack methodologies, and system analysis. Capstone focus on building production-ready digital ecosystems.",
        curriculum: ["Data Structures", "Algorithms", "Advanced Web", "MVC Patterns", "DB Normalization"],
        outcomes: ["Requirement Translation", "System Design", "Agile Execution", "Full-stack Proficiency"],
        stack: ["Java", "Python", "React", "Node.js", "MySQL", "Git"]
    },
    {
        id: "cert-002",
        name: "Enterprise Architecture & Cloud",
        institution: "AWS / Salesforce Practitioner Path",
        gpa: "In Progress",
        summary: "Specialization in Multi-tenant Cloud Infrastructure and B2C Scalability.",
        details: "Deep dive into AWS core services (Lambda, S3, EC2) and Salesforce Commerce Cloud (SFCC) cartridge architecture. Focus on high-availability and security.",
        curriculum: ["Serverless Architecture", "SFRA Model", "OCAPI/APIs", "Cloud Security"],
        outcomes: ["Cloud Migration", "Cartridge Design", "Infrastructure Optimization"],
        stack: ["AWS", "SFCC", "Lambda", "TypeScript"]
    }
];

const App: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isExpanded, setIsExpanded] = useState(false);
    const item = EDUCATIONAL_DATA[currentIndex];

    const next = () => {
        setIsExpanded(false);
        setCurrentIndex((prev) => (prev + 1) % EDUCATIONAL_DATA.length);
    };
    const prev = () => {
        setIsExpanded(false);
        setCurrentIndex((prev) => (prev - 1 + EDUCATIONAL_DATA.length) % EDUCATIONAL_DATA.length);
    };

    return (
        <section id="education" className="container mx-auto px-6 py-24">
            <div className="max-w-6xl mx-auto glass rounded-[2.5rem] overflow-hidden border-white/10 shadow-3xl">
                {/* Header Bar */}
                <div className="flex items-center justify-between p-6 bg-white/[0.02] border-b border-white/5">
                    <div className="flex gap-2">
                        <div className="w-2 h-2 rounded-full bg-brand-indigo animate-pulse"></div>
                        <div className="w-2 h-2 rounded-full bg-brand-cyan/40"></div>
                    </div>
                    <span className="text-[10px] font-black text-foreground/40 uppercase tracking-[0.4em]">Academic_Intelligence_v2.1</span>
                    <span className="text-[10px] font-mono text-brand-indigo">REF: 0x889{currentIndex}</span>
                </div>

                <div className="flex flex-col lg:flex-row">
                    {/* Visual Tab */}
                    <div className="lg:w-1/3 p-12 border-r border-white/5 flex flex-col justify-center items-center text-center bg-white/[0.01]">
                        <div className="w-24 h-24 rounded-3xl glass flex items-center justify-center mb-8 border-white/10 shadow-xl">
                            <BookOpen className="w-10 h-10 text-brand-indigo" />
                        </div>
                        <h2 className="text-2xl font-black text-white mb-3 font-outfit uppercase tracking-tight">{item.name}</h2>
                        <p className="text-[10px] font-black text-brand-cyan uppercase tracking-widest mb-8">{item.institution}</p>
                        <div className="px-6 py-3 glass border-brand-indigo/20 bg-brand-indigo/5 rounded-full">
                            <span className="text-xs text-foreground/80 font-black tracking-widest font-mono">GPA :: {item.gpa}</span>
                        </div>
                    </div>

                    {/* Data Tab */}
                    <div className="lg:w-2/3 p-12 md:p-16 flex flex-col justify-between">
                        <div className="space-y-12">
                            <div>
                                <h4 className="text-[10px] font-black text-brand-indigo uppercase tracking-widest mb-4 opacity-70">/ EXECUTIVE_SUMMARY</h4>
                                <p className="text-xl text-foreground font-outfit leading-relaxed border-l-4 border-brand-indigo pl-8 italic">
                                    {item.summary}
                                </p>
                            </div>

                            <div>
                                <h4 className="text-[10px] font-black text-brand-indigo uppercase tracking-widest mb-4 opacity-70">/ DEEP_CORE_ANALYSIS</h4>
                                <div className={`text-sm text-foreground/50 leading-relaxed font-light ${isExpanded ? '' : 'line-clamp-3'}`}>
                                    {item.details}
                                </div>
                                <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 text-[10px] font-black text-brand-cyan hover:text-brand-magenta transition-colors uppercase tracking-tight">
                                    {isExpanded ? '[ COLLAPSE_DATA ]' : '[ ACCESS_FULL_ENTRY ]'}
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-12 pt-8 border-t border-white/5">
                                <div>
                                    <h4 className="text-[10px] font-black text-brand-indigo uppercase tracking-widest mb-5 flex items-center gap-3">
                                        <Target size={14} className="text-brand-magenta" /> CORE_FOCUS
                                    </h4>
                                    <ul className="space-y-3">
                                        {item.curriculum.map(c => (
                                            <li key={c} className="text-[11px] text-foreground/40 flex items-center gap-3 font-medium">
                                                <div className="w-1 h-1 rounded-full bg-brand-cyan/50"></div> {c}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black text-brand-indigo uppercase tracking-widest mb-5 flex items-center gap-3">
                                        <Star size={14} className="text-brand-magenta" /> MILESTONES
                                    </h4>
                                    <ul className="space-y-3">
                                        {item.outcomes.map(o => (
                                            <li key={o} className="text-[11px] text-foreground/40 flex items-center gap-3 font-medium">
                                                <div className="w-1 h-1 rounded-full bg-brand-indigo/50"></div> {o}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Navigation */}
                        <div className="mt-16 flex items-center justify-between pt-10 border-t border-white/5">
                            <div className="flex gap-4">
                                <button onClick={prev} className="p-4 glass rounded-xl hover:bg-brand-indigo hover:text-white transition-all shadow-lg hover:shadow-brand-indigo/20">
                                    <ChevronUp className="rotate-0" size={20} />
                                </button>
                                <button onClick={next} className="p-4 glass rounded-xl hover:bg-brand-indigo hover:text-white transition-all shadow-lg hover:shadow-brand-indigo/20">
                                    <ChevronDown className="rotate-0" size={20} />
                                </button>
                            </div>
                            <span className="text-[10px] font-black font-mono text-foreground/20 italic">RECORD_ENTRY: 0{currentIndex + 1} // 0{EDUCATIONAL_DATA.length}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default App;
