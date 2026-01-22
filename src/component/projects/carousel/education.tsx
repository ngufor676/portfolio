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
        <section id="education" className="container mx-auto px-4 py-20 bg-[#020617]">
            <div className="max-w-6xl mx-auto border border-[#7f1d1d30] bg-[#01040f] overflow-hidden shadow-[0_0_40px_rgba(127,29,29,0.05)]">
                {/* Header Bar */}
                <div className="flex items-center justify-between p-4 bg-[#020617] border-b border-[#7f1d1d20]">
                    <div className="flex gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#7f1d1d]/60"></div>
                        <div className="w-2 h-2 rounded-full bg-[#7f1d1d]/30"></div>
                    </div>
                    <span className="text-[10px] font-black text-[#7f1d1d] uppercase tracking-[0.3em]">Academic_Audit_v2.0</span>
                    <span className="text-[10px] font-mono text-[#94a3b8]">PTR: 0x889{currentIndex}</span>
                </div>

                <div className="flex flex-col lg:flex-row">
                    {/* Visual Tab */}
                    <div className="lg:w-1/3 p-8 border-r border-[#7f1d1d10] flex flex-col justify-center items-center text-center">
                        <BookOpen className="w-16 h-16 text-[#7f1d1d] mb-6 opacity-80" />
                        <h2 className="text-xl font-black text-[#f8fafc] mb-2 leading-tight uppercase tracking-tight">{item.name}</h2>
                        <p className="text-[10px] font-bold text-[#7f1d1d] uppercase tracking-widest mb-6">{item.institution}</p>
                        <div className="px-4 py-2 border border-[#7f1d1d30] bg-[#7f1d1d10] inline-block">
                            <span className="text-[10px] text-[#f8fafc] font-mono">GPA_RAW: {item.gpa}</span>
                        </div>
                    </div>

                    {/* Data Tab */}
                    <div className="lg:w-2/3 p-10 flex flex-col justify-between">
                        <div className="space-y-8">
                            <div>
                                <h4 className="text-[10px] font-bold text-[#7f1d1d] uppercase tracking-widest mb-3">/ Entry_Summary</h4>
                                <p className="text-sm text-[#f8fafc] font-medium leading-relaxed border-l-2 border-[#7f1d1d] pl-6 italic">
                                    {item.summary}
                                </p>
                            </div>

                            <div>
                                <h4 className="text-[10px] font-bold text-[#7f1d1d] uppercase tracking-widest mb-3">/ Deep_Analysis</h4>
                                <div className={`text-xs text-[#94a3b8] leading-relaxed transition-all duration-500 overflow-hidden ${isExpanded ? 'max-h-[500px]' : 'max-h-16'}`}>
                                    {item.details}
                                </div>
                                <button onClick={() => setIsExpanded(!isExpanded)} className="mt-3 text-[10px] font-black text-[#7f1d1d] hover:underline uppercase">
                                    {isExpanded ? '[ COLLAPSE ]' : '[ READ_MORE ]'}
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-10">
                                <div>
                                    <h4 className="text-[10px] font-bold text-[#7f1d1d] uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Target size={12} /> Focus_Areas
                                    </h4>
                                    <ul className="space-y-1.5">
                                        {item.curriculum.map(c => (
                                            <li key={c} className="text-[10px] text-[#94a3b8] flex items-center gap-2">
                                                <span className="text-[#7f1d1d]/50">»</span> {c}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-bold text-[#7f1d1d] uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Star size={12} /> Key_Outcomes
                                    </h4>
                                    <ul className="space-y-1.5">
                                        {item.outcomes.map(o => (
                                            <li key={o} className="text-[10px] text-[#94a3b8] flex items-center gap-2">
                                                <span className="text-[#7f1d1d]/50">+</span> {o}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Navigation */}
                        <div className="mt-16 flex items-center justify-between pt-6 border-t border-[#7f1d1d10]">
                            <div className="flex gap-4">
                                <button onClick={prev} className="px-4 py-2 border border-[#7f1d1d30] text-[#7f1d1d] hover:bg-[#7f1d1d] hover:text-[#f8fafc] transition-all">
                                    <ChevronDown className="rotate-90" size={16} />
                                </button>
                                <button onClick={next} className="px-4 py-2 border border-[#7f1d1d30] text-[#7f1d1d] hover:bg-[#7f1d1d] hover:text-[#f8fafc] transition-all">
                                    <ChevronDown className="-rotate-90" size={16} />
                                </button>
                            </div>
                            <span className="text-[10px] font-mono text-[#94a3b8]">RECORD: {currentIndex + 1} // {EDUCATIONAL_DATA.length}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default App;
