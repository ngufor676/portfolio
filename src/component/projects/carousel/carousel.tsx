import React, { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown, Layers3, Settings } from 'lucide-react';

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
    images: {
        url: string;
        caption: string;
    }[];
}

const PROJECTS_DATA: IProject[] = [
    {
        id: "doc-001",
        name: "Cameroon Official Documents Portal (Doqus 237)",
        desc1: "Built a comprehensive web platform displaying official Cameroon government documents.",
        desc2: "Created a searchable database of required documents, integrated interactive maps for location services, and ensured a fully responsive design.",
        long_desc: "Built a comprehensive web platform for Cameroon's official government documents. Key features include a detailed, **searchable document directory** with acquisition procedures and **integrated interactive maps** showing where to obtain specific documents. The entire platform was designed with intuitive navigation, efficient filtering, and **full mobile optimization** for accessibility across all devices and internet speeds.",
        problems_faced: ["Handling a large, unstructured document dataset.", "Ensuring fast load times on variable internet speeds.","Managing geaspatial data in mongodb and implemetinting Maps","Increse performace  by reducing page load time."],
        solutions: ["Implemented MongoDB for flexible document storage.", "Utilized Next.js for server-side rendering and performance optimization."," Used Mapbox API for robust mapping features.","Optimized images and assets, implemented lazy loading."],
        concepts_used: ["Next.js Architecture", "Server-Side Rendering (SSR)", "Location Services Integration", "Responsive Design"],
        tools_used: ["Next.js", "Node.js", "MongoDB", "React.js", "Tailwind CSS"],
        images: [
            {
                url: "https://placehold.co/800x600/3b82f6/ffffff?text=CAMEROON+PORTAL",
                caption: "Platform's responsive homepage"
            },
        ]
    },
    {
        id: "sfcc-002",
        name: "Enterprise E-commerce Platform (SFCC)",
        desc1: "Developed a test  e-commerce site using Salesforce Commerce Cloud B2C architecture.",
        desc2: "The implementation involved custom cartridge development, and optimizing for high performance and uptime.",
        long_desc: "Successfully executed a complex Salesforce Commerce Cloud (SFCC) B2C implementation. This required **custom development of cartridges and business logic** to meet unique client requirements. We ensured seamless flow of data, **integration of multiple cartridges, catalogs, custom and system objects and attributes** using Salesforce APIs. Rigorous performance optimization resulted in **99.9% uptime** and an enhanced user experience, complemented by a comprehensive admin dashboard for inventory and order management.",
        problems_faced: ["Implementing complex custom business logic within SFCC's framework.", "Ensuring third-party payment integrations were compliant and robust."],
        solutions: ["Developed dedicated custom cartridges for unique features.", "Used SFRA architecture best practices for stability."],
        concepts_used: ["Salesforce Commerce Cloud B2C", "SFRA Architecture", "Custom Cartridges", "Payment Gateway Integration", "Performance Optimization"],
        tools_used: ["Salesforce Commerce Cloud", "SFRA", "JavaScript", "ISML", "CSS3"],
        images: [
            {
                url: "/img/sfcc1.png",
                caption: "Custom storefront implementation"
            },
            {
                url: "/img/sfcc2.png",
                caption: "Custom storefront implementation"
            }
        ]
    },
    {
        id: "2nshop-003",
        name: "2N Shop E-commerce Website",
        desc1: "Designed and built a complete, full-featured online shopping platform using the Laravel stack.",
        desc2: "Features include a sophisticated product catalog with filtering, search, and reciet generation.",
        long_desc: "This project delivered a comprehensive e-commerce solution built on the **Laravel/PHP stack**. It features a **sophisticated product catalog** with  filtering, search functionality.",
        problems_faced: ["Building a high-performance search engine with complex filtering.", "Achieving high SEO scores for product pages.","Database design and Modeling","Optimizing MySQL queries and database indexing.","Access Control"],
        solutions: ["Optimized MySQL queries and database indexing.", "Implemented a touch of Role Based Access Control"],
        concepts_used: ["MVC Pattern (Laravel)", "Advanced Filtering/Search", "Technical SEO", "Full-Stack E-commerce","ReST API","RBAC","Database Design and Modeling","System Analysis and Design","Image Optimization"],
        tools_used: ["Laravel", "PHP", "MySQL", "JavaScript", "AJAX", "CSS3","Git & Github"],
        images: [
            {
                url: "/img/shop2.png",
                caption: "Product listing page "
            },
            {
                url: "/img/shop3.png",
                caption: "Product listing page "
            },
            {
                url: "/img/shop4.png",
                caption: "Product listing page "
            }
        ]
    }
];
// ====================================================================
// 2. MAIN PROJECT SLIDER COMPONENT
// ====================================================================

const App: React.FC = () => {
    // State to track which project is currently displayed
    const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
    // State to handle the "Read More" collapse functionality
    const [isExpanded, setIsExpanded] = useState(false);

    const totalProjects = PROJECTS_DATA.length;
    const currentProject = PROJECTS_DATA[currentProjectIndex];
    
    // Derived state: A clean, flat array of all image URLs for the current project.
    const imagesToFade = useMemo(() => 
        currentProject.images.map(img => img.url), 
        [currentProject]
    );

    // State for the image carousel within the current project
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Memoize the current image URL for display
    const currentImageUrl = useMemo(() => {
        // Use the URL from the derived imagesToFade array
        const url = imagesToFade[currentImageIndex];
        return url || 'https://placehold.co/800x600/cccccc/333333?text=NO+IMAGE';
    }, [imagesToFade, currentImageIndex]);


    const toggleExpansion = () => setIsExpanded(!isExpanded);

    const goToProject = (index: number) => {
        // Reset expanded state AND image index when switching projects
        setIsExpanded(false); 
        setCurrentImageIndex(0); // <-- Important: reset image carousel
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

    const nextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % imagesToFade.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex - 1 + imagesToFade.length) % imagesToFade.length);
    };


    
    // Logic to handle the fading carousel loop
    useEffect(() => {
        // Reset index when project changes to prevent out-of-bounds error if new project has fewer images
        setCurrentImageIndex(0); 

        const interval = setInterval(() => {
            setCurrentImageIndex(prevIndex => 
                (prevIndex + 1) % imagesToFade.length
            );
        }, 5000); // Change image every 5 seconds (5000ms)

        // Cleanup: Clear interval when component unmounts or dependencies change
        return () => clearInterval(interval);
    }, [imagesToFade.length, currentProjectIndex]); // Added currentProjectIndex as dependency
    
    // Log the current images list
    console.log("Images for current project:", imagesToFade);

    // Helper component for the feature/tool badges
    const Badge: React.FC<{ text: string }> = ({ text }) => (
        <span className="inline-block bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full mr-2 mb-2 transition-transform hover:scale-105 shadow-md">
            {text}
        </span>
    );
    
    // Helper component for a list item
    const BulletItem: React.FC<{ text: string, color: string }> = ({ text, color }) => (
        <li className="flex items-start mb-2">
            <div className={`w-2 h-2 rounded-full mr-3 mt-1 ${color}`}></div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{text}</p>
        </li>
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8 font-inter">
            <div className="max-w-7xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-2">
                        My Projects
                    </h1>
                    <p className="text-lg text-gray-500 dark:text-gray-400">
                        In-depth exploration of key professional projects.
                    </p>
                </header>

                {/* Project Card Container */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 ease-in-out">
                    <div className="flex flex-col lg:flex-row">
                        
                        {/* Left Side: Image Carousel & Controls - FIXED HEIGHT FOR STABILITY */}
                        <div className="lg:w-1/2 relative dark:bg-gray-800 h-96 sm:h-[500px] overflow-hidden">
                            {/* Main Image */}
                            <img 
                                src={currentImageUrl} 
                                loading='lazy'
                                alt={currentProject.images[currentImageIndex]?.caption || currentProject.name}
                                // IMPORTANT: Use h-full to fill the fixed container height (h-96/sm:h-[500px])
                                // Changed duration to 700ms for a smoother fade
                                className="w-full h-full object-contain transition-opacity duration-700 ease-in-out"
                                key={currentImageUrl} // Key change is necessary for React to re-render the <img> and trigger the CSS transition
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://placehold.co/800x600/cccccc/333333?text=NO+IMAGE';
                                }}
                            />
                            {/* Overlay and Text Container (ABSOLUTE position to prevent content shift) */}
                            <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/60 to-transparent">
                                <h2 className="text-3xl font-bold text-white drop-shadow-lg mb-1">{currentProject.name}</h2>
                                <p className="text-sm text-gray-200">{currentProject.desc1}</p>
                                <p className="text-xs text-indigo-300 mt-1">
                                    Image {currentImageIndex + 1} of {imagesToFade.length}
                                </p>
                            </div>

                            {/* Image Navigation Controls */}
                            {imagesToFade.length > 1 && (
                                <>
                                    {/* ChevronLeft: Added top-1/2 and transform for perfect vertical centering */}
                                    <button 
                                        onClick={prevImage}
                                        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 p-3 rounded-full text-white hover:bg-opacity-75 transition hidden md:inline duration-300 z-10"
                                        aria-label="Previous Image"
                                    >
                                        <ChevronLeft size={24} />
                                    </button>
                                    {/* ChevronRight: Ensure vertical centering is applied */}
                                    <button 
                                        onClick={nextImage}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 p-3 rounded-full text-white hover:bg-opacity-75 transition hidden md:inline duration-300 z-10"
                                        aria-label="Next Image"
                                    >
                                        <ChevronRight size={24} />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Right Side: Project Details & Navigation */}
                        <div className="lg:w-1/2 p-6 sm:p-10 flex flex-col justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                                    <Layers3 className="w-6 h-6 mr-2 text-indigo-500" />
                                    Project Details
                                </h3>

                                <p className="text-gray-700 dark:text-gray-300 mb-6 border-l-4 border-indigo-400 pl-4 italic">
                                    {currentProject.desc2}
                                </p>

                                {/* Long Description (Expandable) */}
                                <div className="mb-6">
                                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Description</h4>
                                    <div 
                                        className={`overflow-hidden transition-max-height duration-500 ease-in-out ${isExpanded ? 'max-h-full' : 'max-h-24'}`}
                                        style={{ maxHeight: isExpanded ? '1000px' : '96px' }} // Fallback for transition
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
                                
                                {/* Problems and Solutions */}
                                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Challenges</h4>
                                        <ul className="list-disc list-inside space-y-1 pl-0">
                                            {currentProject.problems_faced.map((p, i) => (
                                                <BulletItem key={`p-${i}`} text={p} color="bg-red-500" />
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Solutions</h4>
                                        <ul className="list-disc list-inside space-y-1 pl-0">
                                            {currentProject.solutions.map((s, i) => (
                                                <BulletItem key={`s-${i}`} text={s} color="bg-green-500" />
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Concepts and Tools */}
                                <div className="mb-8">
                                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                                        <Settings className="w-5 h-5 mr-2 text-indigo-500" />
                                        Tech Stack & Concepts
                                    </h4>
                                    <div className="flex flex-wrap">
                                        {currentProject.concepts_used.map((c, i) => <Badge key={`c-${i}`} text={c} />)}
                                        {currentProject.tools_used.map((t, i) => <Badge key={`t-${i}`} text={t} />)}
                                    </div>
                                </div>

                            </div>

                            {/* Project Navigation at the bottom */}
                            <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-700">
                                <button 
                                    onClick={prevProject} 
                                    className="flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 font-medium transition duration-200"
                                >
                                    <ChevronLeft className="w-5 h-5 mr-1" />
                                    Previous Project
                                </button>
                                <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                                    Project {currentProjectIndex + 1} of {totalProjects}
                                </span>
                                <button 
                                    onClick={nextProject} 
                                    className="flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 font-medium transition duration-200"
                                >
                                    Next Project
                                    <ChevronRight className="w-5 h-5 ml-1" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;

// import React, { useState, useMemo, useEffect } from 'react';
// import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown, Layers3, Settings } from 'lucide-react';

// // ====================================================================
// // 1. DATA STRUCTURE AND SAMPLE DATA
// // ====================================================================

// /**
//  * Interface defining the structure for a single portfolio project.
//  * NOTE: The 'images' array is used, but only the first image is displayed 
//  * on the left side to carousel the *entire project card* content.
//  */
// interface IProject {
//     id: string;
//     name: string;
//     desc1: string;
//     desc2: string;
//     long_desc: string;
//     problems_faced: string[];
//     solutions: string[];
//     concepts_used: string[];
//     tools_used: string[];
//     images: {
//         url: string;
//         caption: string;
//     }[];
// }

// const PROJECTS_DATA: IProject[] = [
//     {
//         id: "doc-001",
//         name: "Cameroon Official Documents Portal (Doqus 237)",
//         desc1: "Built a comprehensive web platform displaying official Cameroon government documents.",
//         desc2: "Created a searchable database of required documents, integrated interactive maps for location services, and ensured a fully responsive design.",
//         long_desc: "Built a comprehensive web platform for Cameroon's official government documents. Key features include a detailed, **searchable document directory** with acquisition procedures and **integrated interactive maps** showing where to obtain specific documents. The entire platform was designed with intuitive navigation, efficient filtering, and **full mobile optimization** for accessibility across all devices and internet speeds.",
//         problems_faced: ["Handling a large, unstructured document dataset.", "Ensuring fast load times on variable internet speeds."],
//         solutions: ["Implemented MongoDB for flexible document storage.", "Utilized Next.js for server-side rendering and performance optimization."],
//         concepts_used: ["Next.js Architecture", "Server-Side Rendering (SSR)", "Location Services Integration", "Responsive Design"],
//         tools_used: ["Next.js", "Node.js", "MongoDB", "React.js", "Tailwind CSS"],
//         images: [
//             {
//                 url: "https://placehold.co/800x600/3b82f6/ffffff?text=CAMEROON+PORTAL",
//                 caption: "Platform's responsive homepage"
//             },
//         ]
//     },
//     {
//         id: "sfcc-002",
//         name: "Enterprise E-commerce Platform (SFCC)",
//         desc1: "Developed a full-featured enterprise e-commerce site using Salesforce Commerce Cloud B2C architecture.",
//         desc2: "The implementation involved custom cartridge development, integrating multiple payment gateways, and optimizing for high performance and uptime.",
//         long_desc: "Successfully executed a complex Salesforce Commerce Cloud (SFCC) B2C implementation. This required **custom development of cartridges and business logic** to meet unique client requirements. We ensured seamless **integration of multiple payment gateways and shipping providers** using Salesforce APIs. Rigorous performance optimization resulted in **99.9% uptime** and an enhanced user experience, complemented by a comprehensive admin dashboard for inventory and order management.",
//         problems_faced: ["Implementing complex custom business logic within SFCC's framework.", "Ensuring third-party payment integrations were compliant and robust."],
//         solutions: ["Developed dedicated custom cartridges for unique features.", "Used SFRA architecture best practices for stability."],
//         concepts_used: ["Salesforce Commerce Cloud B2C", "SFRA Architecture", "Custom Cartridges", "Payment Gateway Integration", "Performance Optimization"],
//         tools_used: ["Salesforce Commerce Cloud", "SFRA", "JavaScript", "ISML", "CSS3"],
//         images: [
//             {
//                 url: "/img/shop3.png",
//                 caption: "Custom storefront implementation"
//             }
//         ]
//     },
//     {
//         id: "2nshop-003",
//         name: "2N Shop E-commerce Website",
//         desc1: "Designed and built a complete, full-featured online shopping platform using the Laravel stack.",
//         desc2: "Features include a sophisticated product catalog with advanced filtering, search, and integrated SEO optimizations.",
//         long_desc: "This project delivered a comprehensive e-commerce solution built on the **Laravel/PHP stack**. It features a **sophisticated product catalog** with advanced filtering, powerful search functionality, and a recommendation engine to boost sales. A key focus was **technical SEO optimization** to achieve improved search rankings and drive organic traffic, ensuring a strong foundation for long-term growth.",
//         problems_faced: ["Building a high-performance search engine with complex filtering.", "Achieving high SEO scores for product pages."],
//         solutions: ["Optimized MySQL queries and database indexing.", "Implemented best practices for technical SEO and clean URLs."],
//         concepts_used: ["MVC Pattern (Laravel)", "Advanced Filtering/Search", "Technical SEO", "Full-Stack E-commerce"],
//         tools_used: ["Laravel", "PHP", "MySQL", "JavaScript", "AJAX", "CSS3"],
//         images: [
//             {
//                 url: "/img/shop3.png",
//                 caption: "Product listing page "
//             },
//             {
//                 url: "/img/shop4.png",
//                 caption: "Product listing page "
//             }
//         ]
//     }
// ];
// // ====================================================================
// // 2. MAIN PROJECT SLIDER COMPONENT
// // ====================================================================

// const App: React.FC = () => {
//     // State to track which project is currently displayed
//     const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
//     // State to handle the "Read More" collapse functionality
//     const [isExpanded, setIsExpanded] = useState(false);

//     const totalProjects = PROJECTS_DATA.length;
//     const currentProject = PROJECTS_DATA[currentProjectIndex];
    
//     // Memoize the current image URL for performance
//     const currentImageUrl = useMemo(() => 
//         currentProject.images[1]?.url || 'https://placehold.co/800x600/cccccc/333333?text=NO+IMAGE', 
//         [currentProject]
//     );

//     const toggleExpansion = () => setIsExpanded(!isExpanded);

//     const goToProject = (index: number) => {
//         // Reset expanded state when switching projects for fresh view
//         setIsExpanded(false); 
//         setCurrentProjectIndex(index);
//     };

//     const nextProject = () => {
//         const nextIndex = (currentProjectIndex + 1) % totalProjects;
//         goToProject(nextIndex);
//     };

//     const prevProject = () => {
//         const prevIndex = (currentProjectIndex - 1 + totalProjects) % totalProjects;
//         goToProject(prevIndex);
//     };

    
//     const [currentImageIndex, setCurrentImageIndex] = useState(0);
//     // State for the Read More/Less feature, initially set to false (collapsed)

//     const nextImage = () => {
//         setCurrentImageIndex((prevIndex) => (prevIndex + 1) % totalProjects);
//     };

//     const prevImage = () => {
//         setCurrentImageIndex((prevIndex) => (prevIndex - 1 + totalProjects) % totalProjects);
//     };

//     const goToImage = (index: number) => {
//         setCurrentImageIndex(index);
//     };
//     const imagesToFade = currentProject.images.flat().map(img => img.url);
    
//     console.log(imagesToFade);
//     // Logic to handle the fading carousel loop
//     useEffect(() => {
//         const interval = setInterval(() => {
//             setCurrentImageIndex(prevIndex => 
//                 (prevIndex + 1) % imagesToFade.length
//             );
//         }, 5000); // Change image every 5 seconds (5000ms)

//         return () => clearInterval(interval);
//     }, [imagesToFade.length]);



//     return (
//         <div className="min-h-screen  flex flex-col items-center justify-center p-4 font-['Inter'] relative">

//             {/* Content Wrapper for the Project Card and Navigation Arrows */}
//             <div className="relative w-full max-w-6xl">
                
//                 {/* Project Card (The main content that carousels) */}
//                 {/* Key prop ensures the entire component transitions smoothly when the index changes */}
//                 <div key={currentProject.id} className="w-full h-auto md:h-[85vh] mx-auto rounded-xl shadow-2xl flex flex-col md:flex-row bg-white overflow-hidden 
//                     transition-opacity duration-700 ease-in-out">
                    
//                     {/* 1. IMAGE DISPLAY CONTAINER (LEFT SIDE) */}
//                     <div className="md:w-1/2 w-full relative overflow-hidden h-96 md:h-full bg-white flex items-center justify-center">
//                         <img 
//                             src={currentImageUrl} 
//                             alt={currentProject.name + " screenshot"} 
//                             loading="lazy"

                        
//                             className='w-full h-full absolute inset-0 object-contain transition-opacity duration-500 ease-in-out' 
//                             onError={(e) => { 
//                                 (e.target as HTMLImageElement).onerror = null; 
//                                 (e.target as HTMLImageElement).src = `https://placehold.co/800x600/fecaca/991b1b?text=ERROR+LOADING+IMAGE`;
//                             }}
//                         />
//                     </div>
// <div className="md:w-1/2 w-full relative overflow-hidden h-96 md:h-full bg-white">
                    
//                     {/* Render all project, using opacity to fade between them */}
//                     {imagesToFade.map((imgSrc, index) => (
//                         <img 
//                             key={index}
//                             src={imgSrc} 
//                             style={{ 
//                                 // Control opacity for smooth fade effect
//                                 opacity: index === currentImageIndex ? 1 : 0,
//                                 // Ensure the visible image is on top
//                                 zIndex: index === currentImageIndex ? 10 : 1
//                             }}
//                             alt={`Slide ${index + 1}`} 
//                             className='w-full h-full object-contain 
//                                 absolute inset-0 transition-opacity duration-1500 ease-in-out' 
//                         />
//                     ))}
//                 </div>
//                     {/* 2. TEXT/CONTENT CONTAINER (RIGHT SIDE) */}
//                     <div className="md:w-1/2 w-full flex flex-col justify-center items-start px-8 py-8 md:p-12 space-y-4">
                        
//                         {/* Project Title Block */}
//                         <div className="flex items-center text-purple-600 space-x-3 mb-2 md:mb-4">
//                             <Layers3 className="w-8 h-8 p-1 bg-purple-100 rounded-lg" />
//                             <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-gray-800">
//                                 {currentProject.name}
//                             </h1>
//                         </div>
                        
//                         {/* Project Description (Long) */}
//                         <div className="overflow-y-auto max-h-48 md:max-h-64 pr-2 text-gray-700 text-md md:text-lg leading-relaxed">
//                              {/* The main project narrative goes here */}
//                             <p>{currentProject.long_desc}</p>
                            
//                             {/* Detailed Sections (Collapsible on Mobile, always visible on Desktop) */}
//                             <div className={`mt-4 space-y-3 ${isExpanded ? 'block' : 'hidden md:block'}`}>
//                                 <h3 className="font-bold text-lg text-purple-700 mt-6">Key Concepts:</h3>
//                                 <ul className="list-disc list-inside text-sm pl-4 space-y-1">
//                                     {currentProject.concepts_used.map((c, i) => <li key={i}>{c}</li>)}
//                                 </ul>

//                                 <h3 className="font-bold text-lg text-purple-700 mt-6">Tools Utilized:</h3>
//                                 <ul className="list-disc list-inside text-sm pl-4 space-y-1">
//                                     {currentProject.tools_used.map((t, i) => <li key={i}>{t}</li>)}
//                                 </ul>
//                             </div>
//                         </div>

//                         {/* Read More/Less Toggle Button (Mobile Only) */}
//                         <button 
//                             onClick={toggleExpansion} 
//                             className="flex items-center text-purple-600 font-semibold text-sm hover:text-purple-800 transition-colors duration-200 inline md:hidden"
//                             aria-expanded={isExpanded}
//                         >
//                             {isExpanded ? 'Read Less' : 'Read More Details'}
//                             {isExpanded ? (
//                                 <ChevronUp className="w-5 h-5 ml-1" />
//                             ) : (
//                                 <ChevronDown className="w-5 h-5 ml-1" />
//                             )}
//                         </button>
                        
//                         {/* Action Button */}
//                         <button className="mt-4 flex items-center bg-purple-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-[1.02]">
//                             <Settings className="w-5 h-5 mr-2" />
//                             View Full Case Study
//                         </button>
//                     </div>
//                 </div>

//                 {/* PROJECT NAVIGATION ARROWS (Placed next to the card for good UX) */}
//                 <button
//                     onClick={prevProject}
//                     className="absolute left-[-40px] top-1/2 transform -translate-y-1/2 p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-lg transition-all duration-300 z-20 hidden md:block"
//                     aria-label="Previous Project"
//                 >
//                     <ChevronLeft size={24} />
//                 </button>

//                 <button
//                     onClick={nextProject}
//                     className="absolute right-[-40px] top-1/2 transform -translate-y-1/2 p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-lg transition-all duration-300 z-20 hidden md:block"
//                     aria-label="Next Project"
//                 >
//                     <ChevronRight size={24} />
//                 </button>
//             </div>

//             {/* CENTRERED DOT NAVIGATION (As requested, below the card) */}
//             <div className="flex justify-center items-center space-x-3 mt-8">
//                 {PROJECTS_DATA.map((project, index) => (
//                     <button
//                         key={project.id}
//                         onClick={() => goToProject(index)}
//                         className={`w-4 h-4 rounded-full transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-purple-400 ${
//                             index === currentProjectIndex ? 'bg-purple-600 scale-110' : 'bg-gray-400 hover:bg-gray-500'
//                         }`}
//                         aria-label={`Go to project ${index + 1}: ${project.name}`}
//                     />
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default App;



// import React, { useState, useEffect } from 'react';
// import "./carousel.css";
// // Chevron icons are removed as they are no longer needed for a simple fader.

// // --- 1. Image Data (using the specified public/photo.jpg asset) ---
// // We repeat the image path to create distinct slides for the fade loop.
// const imagesToFade = [
//     "/photo.jpg", 
//     "/img/shop5.png", 
//     "/img/shop3.png", 
//     "/img/shop4.png" 
// ];

// // --- 2. Simple Image Fader Component (Handles the continuous fading loop) ---
// function SimpleImageFader({ images }) {
//     const [currentImageIndex, setCurrentImageIndex] = useState(0);

//     // Auto-cycle through the background images with a fade effect
//     useEffect(() => {
//         const interval = setInterval(() => {
//             // Loop through the image array indices
//             setCurrentImageIndex(prev => (prev + 1) % images.length);
//         }, 3000); // Change image every 3 seconds
//         return () => clearInterval(interval);
//     }, [images.length]);

//     return (
//         <div className="relative w-[100%] max-w-6xl h-[100vh] mx-auto rounded-3xl overflow-hidden shadow-2xl flex flex-row">
//             {images.map((imgSrc, index) => (

//                 <img key={index}src={imgSrc} 
//                 style={{ 
//                         // Use the image source for the background

//                         // Control opacity for smooth fade effect
//                         opacity: index === currentImageIndex ? 1 : 0,
//                         // Ensure the visible image is on top
//                         zIndex: index === currentImageIndex ? 10 : 1
//                     }}
//                 alt="" className='w-full h-[100vh] max-w-xl md:w-2/4 flex
//                 absolute inset-0 transition-opacity duration-1500 ease-in-out
//                 rounded-3xl shadow-xl '  />

//             ))}
            
//             {/* Text Overlay for content and visual contrast */}
//             <div className="flex project absolute inset-0 z-20 flex flex-col justify-center items-center p-8">
//                  <h1 className=" md:text-4xl font-extrabold text-purple-400 text-center tracking-tight drop-shadow-lg">
//                     Simple Fading Carousel
//                 </h1>
//                 <p className="mt-4  text-center max-w-xl">
//                     The background image is 
//                     The digital landscape is constantly bringing new possibilities, yet navigating its complexities can often be time-consuming and challenging. That's where I step in. I offer services in building, maintaining, and architecting using various tools and technologies to build digital solutions that empower you to thrive and grow in this modern era of technology.fading in and out on a loop. This version uses only '/photo.jpg' as requested.
//                 </p>
//             </div>
//         </div>
//     );
// }


// // --- 3. App Wrapper ---
// export default function App() {
//     return (
//         <div className="min-h-screen font-sans p-4 flex flex-col items-center justify-center">
//             <h1 className="text-center text-4xl font-bold mb-10 text-gray-700">Image Fading Demo</h1>
//             {/* Render the SimpleImageFader */}
//             <SimpleImageFader images={imagesToFade} />

//         </div>
//     );
// }
