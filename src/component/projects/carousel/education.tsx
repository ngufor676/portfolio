import React, { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown, Layers3, BookOpen, Star, Zap } from 'lucide-react';

// ====================================================================
// 1. DATA STRUCTURE AND SAMPLE DATA (Renamed for Educational Content)
// ====================================================================

/**
 * Interface defining the structure for a single academic/project entry.
 */
interface IEducationEntry {
    id: string;
    name: string;
    desc1: string; // Short summary/Subtitle
    desc2: string; // Key takeaway
    long_desc: string; // Full content for expansion
    problems_faced: string[]; // Challenges/Topics Covered
    solutions: string[]; // Key Results/Skills Gained
    concepts_used: string[]; // Relevant Coursework/Focus Areas
    tools_used: string[]; // Technologies/Certifications
    images: {
        url: string;
        caption: string;
    }[];
}

const EDUCATIONAL_DATA: IEducationEntry[] = [
    {
        id: "btech-001",
        name: "B.Tech in Computer Engineering (Software Engineering)",
        desc1: "Institut Universitaire de la Côte (Affiliated to the University of Buea)",
        desc2: "Achieved Second Class Honours (Upper Division) with a Cumulative GPA of 3.40/4.0.",
        long_desc: "This comprehensive four-year program provided a robust foundation in modern software development methodologies. The curriculum emphasized practical application of **design patterns, full-stack web development, database management**, and **system analysis**. Successfully completed capstone projects requiring the integration of multiple technologies, preparing me for complex, real-world engineering challenges. The focus was on building **scalable, maintainable, and efficient software solutions**.",
        problems_faced: [
            "Mastering complex data structures and optimizing algorithms.",
            "Applying theoretical design patterns (e.g., MVC, Singleton, Factory) in practical group projects.",
            "Designing and implementing secure, normalized relational databases.",
            "Collaborating effectively in large-scale team software development environments."
        ],
        solutions: [
            "Successfully completed over 20 programming projects in languages like Java, Python, and JavaScript.",
            "Developed strong skills in **System Analysis and Design**, translating user requirements into technical specifications.",
            "Gained proficiency in using version control systems (Git) and Agile development methodologies.",
            "Completed the degree with a high academic standing, reflecting strong technical comprehension."
        ],
        concepts_used: [
            "Object-Oriented Programming (OOP)", 
            "Design Patterns", 
            "Algorithms & Data Structures", 
            "Advanced Web Development", 
            "Database Management", 
            "UI/UX Design",
            "Cloud Computing Fundamentals"
        ],
        tools_used: [
            "Java", "Python", "JavaScript", "SQL/MySQL", "MongoDB", "Git", "React", "Node.js"
        ],
        images: [
            {
                url: "/img/education.png",
                caption: "University of Buea Attestation"
            },
        ]
    },
    {
        id: "cert-002",
        name: "Current & Future Studies",
        desc1: "Targeting high-value, enterprise-level cloud and e-commerce platforms.",
        desc2: "Studying for the AWS Cloud Practitioner and Salesforce Commerce Cloud Developer to get intoduction into Cloud.",
        long_desc: "I am currently expanding my expertise through dedicated study for industry-leading certifications. The **AWS Cloud Practitioner** path is solidifying my understanding of core cloud services, security, architecture, and pricing. Simultaneously, the **Salesforce Commerce Cloud Developer** certification focuses on advanced e-commerce logic, custom cartridge development, and B2C solutions, building on my existing e-commerce development background. This dual focus ensures a well-rounded skillset across cloud infrastructure and specialized enterprise application development.",
        problems_faced: [
            "Balancing full-stack development work with intensive certification study.",
            "Mastering the specific architectural patterns of multi-tenant cloud platforms like AWS and SFCC.",
            "Integrating security best practices into all development and deployment pipelines."
        ],
        solutions: [
            "Utilizing a structured study plan (daily 2-hour sessions) to efficiently cover complex material.",
            "Applying concepts immediately through personal AWS sandbox experiments and local SFCC development environments.",
            "Focusing on scenario-based learning to improve troubleshooting and architectural decision-making."
        ],
        concepts_used: [
            "Cloud Fundamentals", "Serverless Computing", "AWS Services (S3, EC2, Lambda)",
            "SFCC Custom Cartridges", "SFRA Development Model", "E-commerce APIs"
        ],
        tools_used: [
            "AWS", "Salesforce Commerce Cloud", "VS Code", "Certification Study Guides"
        ],
        images: [
            {
                url: "/img/aws.png",
                caption: "Future focused skill development"
            },
        ]
    },
    // Adding back the previous project data with an updated focus to fit the educational/experience theme

];

// ====================================================================
// 2. MAIN PROJECT SLIDER COMPONENT
// ====================================================================

const App: React.FC = () => {
    // State to track which project is currently displayed
    const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
    // State to handle the "Read More" collapse functionality
    const [isExpanded, setIsExpanded] = useState(false);

    const totalProjects = EDUCATIONAL_DATA.length;
    const currentProject = EDUCATIONAL_DATA[currentProjectIndex];
    
    // Derived state: A clean, flat array of all image URLs for the current project.
    const imagesToFade = useMemo(() => 
        currentProject.images.map(img => img.url), 
        [currentProject]
    );

    // State for the image carousel within the current project
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Memoize the current image URL for display
    const currentImageUrl = useMemo(() => {
        const url = imagesToFade[currentImageIndex];
        // Custom placeholder if no image URL exists
        return url || 'https://placehold.co/800x600/cccccc/333333?text=NO+IMAGE';
    }, [imagesToFade, currentImageIndex]);


    const toggleExpansion = () => setIsExpanded(!isExpanded);

    const goToProject = (index: number) => {
        // Reset expanded state AND image index when switching projects
        setIsExpanded(false); 
        setCurrentImageIndex(0); 
        setCurrentProjectIndex(index);
    };

    const nextProject = () => {
        const nextIndex = (currentProjectIndex + 1) % totalProjects;
        goToProject(nextIndex);
    };

    const prevProject = () => {
        const prevIndex = (currentProjectIndex - 1 + totalProjects) % totalProjects;
        goToProject(prevIndex);
    };

    // Auto-carousel effect for images within the project entry
    useEffect(() => {
        // Reset index when project changes
        setCurrentImageIndex(0); 

        // Clear previous interval if project changes
        const interval = setInterval(() => {
            setCurrentImageIndex(prevIndex => 
                (prevIndex + 1) % imagesToFade.length
            );
        }, 5000); // Change image every 5 seconds (5000ms)

        // Cleanup function
        return () => clearInterval(interval);
    }, [imagesToFade.length, currentProjectIndex]); 
    
    // Helper component for the feature/tool badges (using a slightly warmer palette)
    const Badge: React.FC<{ text: string }> = ({ text }) => (
        <span className="inline-block bg-teal-100 text-teal-800 text-xs font-semibold px-3 py-1 rounded-full mr-2 mb-2 transition-transform hover:scale-105 shadow-md dark:bg-teal-900 dark:text-teal-300">
            {text}
        </span>
    );
    
    // Helper component for a list item
    const BulletItem: React.FC<{ text: string, color: string }> = ({ text, color }) => (
        <li className="flex items-start mb-2">
            <div className={`w-2 h-2 rounded-full mr-3 mt-1.5 flex-shrink-0 ${color}`}></div>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-snug">{text}</p>
        </li>
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8 font-inter">
            <div className="max-w-7xl mx-auto">
                <header className="text-center mb-10">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-2">
                        Academic Profile & Case Studies
                    </h1>
                    <p className="text-lg text-gray-500 dark:text-gray-400">
                        Showcasing my B.Tech curriculum mastery and professional application.
                    </p>
                </header>

                {/* Project Card Container */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 ease-in-out">
                    <div className="flex flex-col lg:flex-row">
                        
                        {/* Left Side: Image Carousel & Key Academic Info - FIXED HEIGHT FOR STABILITY */}
                        <div className="lg:w-1/2 relative dark:bg-gray-800 h-96 sm:h-[550px] overflow-hidden">
                            {/* Main Image */}
                            <img 
                                src={currentImageUrl} 
                                loading='lazy'
                                alt={currentProject.images[currentImageIndex]?.caption || currentProject.name}
                                // Adjusted to 'object-cover' for better visual filling, but set to 'object-contain' 
                                // to respect aspect ratio and prevent cropping on placehold.co images.
                                className="w-full h-full object-contain transition-opacity duration-700 ease-in-out"
                                key={currentImageUrl} 
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://placehold.co/800x600/cccccc/333333?text=NO+IMAGE';
                                }}
                            />
                            {/* Overlay and Text Container (ABSOLUTE position to prevent content shift) */}
                            <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/60 to-transparent">
                                <span className="text-xs font-medium text-amber-300 mb-1 flex items-center">
                                    <Star className='w-4 h-4 mr-1'/> GPA: 3.40 / 4.0 
                                </span>
                                <h2 className="text-3xl font-bold text-white drop-shadow-lg mb-1">{currentProject.name}</h2>
                                <p className="text-sm text-gray-200">{currentProject.desc1}</p>
                                <p className="text-xs text-teal-300 mt-1">
                                    View: {currentImageIndex + 1} of {imagesToFade.length}
                                </p>
                            </div>

                            {/* Project Navigation Controls (Vertical for the main entries) */}
                            <div className="absolute top-1/2 right-4 transform -translate-y-1/2 flex flex-col space-y-2 z-10">
                                <button 
                                    onClick={prevProject} 
                                    className="bg-indigo-600 p-2 rounded-full text-white hover:bg-indigo-700 transition duration-300 shadow-lg"
                                    aria-label="Previous Entry"
                                >
                                    <ChevronUp size={20} />
                                </button>
                                <div className="text-white text-center text-sm font-semibold p-1">
                                    {currentProjectIndex + 1}/{totalProjects}
                                </div>
                                <button 
                                    onClick={nextProject} 
                                    className="bg-indigo-600 p-2 rounded-full text-white hover:bg-indigo-700 transition duration-300 shadow-lg"
                                    aria-label="Next Entry"
                                >
                                    <ChevronDown size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Right Side: Entry Details */}
                        <div className="lg:w-1/2 p-6 sm:p-10 flex flex-col justify-start">
                            <div className="mb-4">
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                                    <Layers3 className="w-6 h-6 mr-2 text-indigo-500" />
                                    Entry Focus
                                </h3>

                                <p className="text-gray-700 dark:text-gray-300 mb-6 border-l-4 border-teal-400 pl-4 italic rounded-sm">
                                    {currentProject.desc2}
                                </p>

                                {/* Long Description (Expandable) */}
                                <div className="mb-6">
                                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Detailed Summary</h4>
                                    <div 
                                        className={`overflow-hidden transition-max-height duration-500 ease-in-out`}
                                        style={{ maxHeight: isExpanded ? '1000px' : '96px' }} // 96px is roughly 4 lines of text
                                    >
                                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                            {currentProject.long_desc}
                                        </p>
                                    </div>
                                    <button 
                                        onClick={toggleExpansion} 
                                        className="mt-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 flex items-center"
                                        aria-expanded={isExpanded}
                                    >
                                        {isExpanded ? (
                                            <>Read Less <ChevronUp className="w-4 h-4 ml-1" /></>
                                        ) : (
                                            <>Read More <ChevronDown className="w-4 h-4 ml-1" /></>
                                        )}
                                    </button>
                                </div>
                                
                                {/* Challenges and Solutions */}
                                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center"><Zap className='w-4 h-4 mr-2 text-red-500'/>Challenges/Topics</h4>
                                        <ul className="list-disc list-inside space-y-1 pl-0">
                                            {currentProject.problems_faced.map((p, i) => (
                                                <BulletItem key={`p-${i}`} text={p} color="bg-red-500" />
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center"><Star className='w-4 h-4 mr-2 text-green-500'/>Key Results/Skills</h4>
                                        <ul className="list-disc list-inside space-y-1 pl-0">
                                            {currentProject.solutions.map((s, i) => (
                                                <BulletItem key={`s-${i}`} text={s} color="bg-green-500" />
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Concepts and Tools */}
                                <div className="mb-4">
                                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                                        <BookOpen className="w-5 h-5 mr-2 text-indigo-500" />
                                        Coursework & Technologies
                                    </h4>
                                    <div className="flex flex-wrap">
                                        {currentProject.concepts_used.map((c, i) => <Badge key={`c-${i}`} text={c} />)}
                                        {currentProject.tools_used.map((t, i) => <Badge key={`t-${i}`} text={t} />)}
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                 {/* Bottom Navigation for Mobile */}
                 <div className="lg:hidden flex justify-between items-center mt-6">
                    <button 
                        onClick={prevProject} 
                        className="flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 font-medium transition duration-200"
                    >
                        <ChevronLeft className="w-5 h-5 mr-1" />
                        Previous
                    </button>
                    <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                        Entry {currentProjectIndex + 1} of {totalProjects}
                    </span>
                    <button 
                        onClick={nextProject} 
                        className="flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 font-medium transition duration-200"
                    >
                        Next
                        <ChevronRight className="w-5 h-5 ml-1" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default App;
