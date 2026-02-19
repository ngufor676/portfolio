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
        <header className="w-full glass sticky top-0 z-50 border-b border-white/5">
            <nav className='container mx-auto flex items-center justify-between p-4 px-6 md:px-8'>

                <div className='text-2xl font-black text-[#f8fafc] tracking-tighter flex items-center gap-2 font-outfit'>
                    <span className="text-brand-indigo">PRECIOUS</span>
                    <span className="text-white/50">.</span>
                    <span className="text-brand-cyan">DEV</span>
                </div>

                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className='md:hidden p-2 text-[#f8fafc] hover:text-brand-indigo transition-colors z-50'
                    aria-label="Toggle navigation menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <ul className={`
                    absolute md:static 
                    ${isMenuOpen ? 'flex' : 'hidden md:flex'} 
                    top-0 left-0 h-screen md:h-auto 
                    w-full md:w-auto 
                    bg-background md:bg-transparent 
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
                                           text-foreground/60 hover:text-brand-cyan
                                           transition duration-300 relative group"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-cyan group-hover:w-full transition-all duration-300"></span>
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href="#contact" onClick={() => setIsMenuOpen(false)} className="px-6 py-2 bg-brand-indigo text-white font-bold uppercase tracking-widest text-xs rounded-full hover:bg-brand-indigo/80 transition-all shadow-lg shadow-brand-indigo/20">
                            Hire Me
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
