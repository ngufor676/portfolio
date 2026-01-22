import { useState } from 'react';
import { Menu, X } from 'lucide-react';
// Note: Removed unused import for './header.css' to avoid external style conflicts.

// The Header component handles navigation and responsiveness
export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { name: "Home", href: "#home" },
        { name: "Project", href: "#project" },
        { name: "Skills", href: "#skills" },
        { name: "Education", href: "#education" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <header className="w-full bg-[#020617]/80 backdrop-blur-md border-b border-[#7f1d1d30] sticky top-0 z-50">
            <nav className='container mx-auto flex items-center justify-between p-4 px-6 md:px-8'>

                <div className='text-xl font-black text-[#f8fafc] tracking-tighter flex items-center gap-2'>
                    <span className="text-[#7f1d1d]">PRECIOUS</span>.DEV
                </div>

                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className='md:hidden p-2 text-[#f8fafc] hover:text-[#7f1d1d] transition-colors z-50'
                    aria-label="Toggle navigation menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <ul className={`
                    absolute md:static 
                    ${isMenuOpen ? 'flex' : 'hidden md:flex'} 
                    top-0 left-0 h-screen md:h-auto 
                    w-full md:w-auto 
                    bg-[#020617] md:bg-transparent 
                    flex-col md:flex-row 
                    items-center justify-center md:justify-end
                    gap-8 md:gap-10
                    z-40 transition-all duration-300
                `}>
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <a
                                href={item.href}
                                className="text-sm font-bold uppercase tracking-widest
                                           text-[#94a3b8] hover:text-[#f8fafc]
                                           transition duration-300 relative group"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <span className="text-[#7f1d1d] opacity-0 group-hover:opacity-100 mr-1 transition-opacity">[</span>
                                {item.name}
                                <span className="text-[#7f1d1d] opacity-0 group-hover:opacity-100 ml-1 transition-opacity">]</span>
                            </a>
                        </li>
                    ))}
                    <li className="md:hidden">
                        <a href="#contact" onClick={() => setIsMenuOpen(false)} className="px-8 py-3 bg-[#7f1d1d] text-white font-bold uppercase tracking-widest text-xs">
                            Contact
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
