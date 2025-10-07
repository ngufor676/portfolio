import React from 'react';
import { Copyright } from 'lucide-react'; 

// ====================================================================
// FOOTER COMPONENT
// ====================================================================

const Footer: React.FC = () => {
    
    // Navigation items (reused from the header)
    const navItems = [
        { name: "Home", href: "#home" },
        { name: "Project", href: "#project" },
        { name: "Skills", href: "#skills" },
        { name: "Education", href: "#education" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        // The Footer with purple shadow and border on top
        <footer className="w-full shadow-xl shadow-purple-700/50 border-t-4 border-purple-800 rounded-t-lg mt-1 py-6 md:py-8">
            
            {/* Footer Container */}
            <div className='container mx-auto flex flex-col md:flex-row items-center justify-between p-4'>
                
                {/* Logo/Title */}
                <div className='text-2xl font-extrabold text-purple-800 tracking-wider mb-4 md:mb-0'>
                    NGUFOR DIVINE
                </div>

                {/* Navigation Links List (Always visible, responsive wrapping) */}
                <ul className="flex flex-wrap justify-center md:justify-end space-x-0 sm:space-x-8 space-y-2 sm:space-y-0 max-w-2xl">
                    {navItems.map((item) => (
                        <li key={item.name} className='w-1/2 sm:w-auto text-center'>
                            <a 
                                href={item.href} 
                                className="text-sm font-semibold block 
                                            text-purple-600 hover:text-purple-900 
                                            transition duration-150 
                                            p-2 rounded-md hover:bg-purple-50"
                            >
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Copyright Section */}
            <div className="container mx-auto mt-6 pt-4 border-t border-purple-200 text-center">
                <p className="text-sm text-gray-600 flex items-center justify-center">
                    <Copyright size={14} className="mr-1 text-purple-600" />
                    {new Date().getFullYear()} Ngufor Divine. All rights reserved.
                </p>
            </div>
        </footer>
    );
}

// ====================================================================
// APP COMPONENT (for demonstration purposes)
// ====================================================================

export default function App() {
    return (
        <div className=" flex flex-col font-sans">

            <Footer />
        </div>
    );
}
