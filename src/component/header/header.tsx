import  { useState } from 'react';
import { Menu, X } from 'lucide-react';
import "./header.css";
// The main App component incorporates the header logic and responsiveness
export default function App() {
    // State to manage the visibility of the mobile menu dropdown
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { name: "Home", href: "#home" },
        { name: "Project", href: "#project" },
        { name: "Skills", href: "#skills" },
        { name: "Education", href: "#education" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <div className="nav-items ">
            {/* The Header with purple shadow and border */}
            <header className="w-full  shadow-xl shadow-purple-700/50 border-b-4 border-purple-800 rounded-b-lg sticky top-0 z-20">
                
                {/* Navigation Container - ensures the logo and menu items are spaced out */}
                <nav className='container mx-auto flex items-center justify-between p-4'>
                    
                    {/* Logo/Title Placeholder */}
                    <div className='text-2xl font-extrabold text-purple-800 tracking-wider'>
                        NGUFOR DIVINE
                    </div>

                    {/* Mobile Menu Button (Hamburger) - visible only on screens smaller than 'md' */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className='md:hidden p-2 rounded-lg text-purple-600 hover:bg-purple-100 transition duration-150'
                        aria-label="Toggle navigation menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    {/* Navigation Links List */}
                    <ul className={`
                        absolute md:static 
                        ${isMenuOpen ? 'block' : 'hidden'} 
                        md:flex md:flex-row 
                        top-[76px] right-0 
                        w-full md:w-auto 
                        md:bg-transparent 
                        flex flex-col md:flex-row 
                        space-y-4 md:space-y-0 md:space-x-8
                        p-6 md:p-0 
                        shadow-md md:shadow-none 
                        z-10 rounded-b-lg border-b md:border-b-0 border-purple-200
                    `}>
                        {navItems.map((item) => (
                            <li key={item.name} className='md:ml-0'>
                                <a 
                                    href={item.href} 
                                    className="text-lg font-semibold block 
                                               text-purple-600 hover:text-purple-900 
                                               transition duration-150 
                                               p-2 rounded-md hover:bg-purple-50 md:hover:bg-transparent"
                                    onClick={() => setIsMenuOpen(false)} // Close menu on click for better mobile UX
                                >
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>
        </div>
    );
}
