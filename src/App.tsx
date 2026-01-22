import Header from './component/header/header';
import Quotes from './component/quotes/quotes';
import Carousel from './component/projects/carousel/carousel';
import Logo from './component/projects/carousel/logo';
import Contact from './component/contact/contact';
import Education from './component/projects/carousel/education';
import { Github, Linkedin, Mail, PhoneCall } from 'lucide-react';
import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';
import './App.css'
import Footer from './component/footer/footer';
import { Analytics } from "@vercel/analytics/react"

type TypingTextProps = {
    text: string;
    speed?: number;
    className?: string;
};

const TypingText: React.FC<TypingTextProps> = ({ text, speed = 75, className }) => {
    const [displayedText, setDisplayedText] = useState('');
    const [cursorVisible, setCursorVisible] = useState(true);

    useEffect(() => {
        let currentText = '';
        let index = 0;
        const intervalId = setInterval(() => {
            if (index < text.length) {
                currentText += text[index];
                setDisplayedText(currentText);
                index++;
            } else {
                clearInterval(intervalId);
            }
        }, speed);
        return () => clearInterval(intervalId);
    }, [text, speed]);

    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setCursorVisible(prev => !prev);
        }, 500);
        if (displayedText.length === text.length) {
            clearInterval(cursorInterval);
            setCursorVisible(false);
        }
        return () => clearInterval(cursorInterval);
    }, [displayedText, text.length]);

    return (
        <h1 className={className}>
            <span className="text-[#7f1d1d] opacity-70">{"$ "}</span>
            {displayedText}
            {displayedText.length < text.length && (
                <span
                    className={`inline-block w-2 h-8 ml-1 bg-[#7f1d1d] ${cursorVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-200`}
                >
                    &nbsp;
                </span>
            )}
        </h1>
    );
};


function App() {

    return (
        <div className="min-h-screen w-full bg-[#020617] text-[#f8fafc]">
            <Header />
            <Analytics />

            <section id="home" className="py-20 md:py-32 relative overflow-hidden">
                {/* Background Accent */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#7f1d1d10] to-transparent pointer-events-none" />

                <div className="container mx-auto px-4 sm:px-8">
                    <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">

                        {/* Image Section */}
                        <div className="w-full md:w-2/5 flex justify-center">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1 }}
                                className="relative group"
                            >
                                <div className="absolute -inset-1 bg-[#7f1d1d] rounded-3xl opacity-25 group-hover:opacity-50 transition duration-500 blur-sm"></div>
                                <img
                                    src="/photo.jpg"
                                    loading='lazy'
                                    alt="Ngufor Precious"
                                    className='relative w-full max-w-sm h-auto rounded-2xl border-2 border-[#7f1d1d50] shadow-2xl object-cover grayscale hover:grayscale-0 transition-all duration-700'
                                />
                                <div className="absolute bottom-4 left-4 bg-[#020617] px-4 py-2 border border-[#7f1d1d] text-xs font-bold tracking-widest text-[#7f1d1d] uppercase">
                                    Laravel Developer | Software Engineer
                                </div>
                            </motion.div>
                        </div>

                        {/* Text/Content Section */}
                        <div className="w-full md:w-3/5 text-center md:text-left">
                            <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7f1d1d15] border border-[#7f1d1d30]">
                                <span className="w-2 h-2 rounded-full bg-[#7f1d1d] animate-pulse"></span>
                                <span className="text-xs font-bold text-[#7f1d1d] tracking-widest uppercase">System Online</span>
                            </div>

                            <TypingText
                                text="NGUFOR PRECIOUS DIVINE"
                                speed={70}
                                className='text-4xl sm:text-5xl lg:text-6xl font-black text-[#f8fafc] tracking-tighter mb-6 leading-tight'
                            />

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 1 }}
                            >
                                <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8 text-sm font-bold tracking-widest uppercase">
                                    <span className="text-[#7f1d1d]">&lt;Laravel /&gt;</span>
                                    <span className="text-[#f8fafc] opacity-50">|</span>
                                    <span className="text-[#7f1d1d]">&lt;NextJs /&gt;</span>
                                    <span className="text-[#f8fafc] opacity-50">|</span>
                                    <span className="text-[#7f1d1d]">&lt;Node.js /&gt;</span>
                                </div>

                                <p className="text-lg text-[#94a3b8] max-w-2xl mx-auto md:mx-0 leading-relaxed mb-10 border-l-2 border-[#7f1d1d] pl-6 italic">
                                    "Architecture is not just about building; it's about creating digital ecosystems that scale. I bridge the gap between complex logic and seamless user experiences."
                                </p>

                                <div className='flex justify-center md:justify-start gap-8 mb-12'>
                                    <a href="mailto:cwill3072@gmail.com" className='text-[#94a3b8] hover:text-[#7f1d1d] transition-colors scale-110 hover:scale-125 duration-300'><Mail size={24} /></a>
                                    <a href="https://linkedin.com/in/ngufor-precious-divine-ngu-6b99b3254/" className='text-[#94a3b8] hover:text-[#7f1d1d] transition-colors scale-110 hover:scale-125 duration-300'><Linkedin size={24} /></a>
                                    <a href="https://github.com/ngufor237/doqus237" className='text-[#94a3b8] hover:text-[#7f1d1d] transition-colors scale-110 hover:scale-125 duration-300'><Github size={24} /></a>
                                    <a href="https://wa.me/237676573436" className='text-[#94a3b8] hover:text-[#7f1d1d] transition-colors scale-110 hover:scale-125 duration-300'><PhoneCall size={24} /></a>
                                </div>

                                <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                                    <a href="#contact" className="px-10 py-4 bg-[#7f1d1d] text-[#f8fafc] font-black uppercase tracking-widest text-sm hover:bg-[#991b1b] transition-all duration-300 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(127,29,29,0.3)]">
                                        Initialize Contact
                                    </a>
                                    <a href="#project" className="px-10 py-4 border-2 border-[#7f1d1d] text-[#f8fafc] font-black uppercase tracking-widest text-sm hover:bg-[#7f1d1d10] transition-all duration-300">
                                        View Repositories
                                    </a>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="border-y border-[#7f1d1d20]">
                <Quotes />
            </div>

            <section id="project" className='py-24 bg-[#01040f]'>
                <div className="container mx-auto px-4 sm:px-8 mb-12">
                    <h2 className="text-3xl font-black tracking-tight text-[#f8fafc] flex items-center gap-4">
                        <span className="text-[#7f1d1d]">#</span> SELECTED_PROJECTS
                        <div className="h-px flex-1 bg-[#7f1d1d20]"></div>
                    </h2>
                </div>
                <Carousel />
            </section>

            <section id="skills" className='py-24'>
                <div className="container mx-auto px-4 sm:px-8 mb-12">
                    <h2 className="text-3xl font-black tracking-tight text-[#f8fafc] flex items-center gap-4">
                        <span className="text-[#7f1d1d]">#</span> CORE_STACK
                        <div className="h-px flex-1 bg-[#7f1d1d20]"></div>
                    </h2>
                </div>
                <Logo />
            </section>

            <section id="education" className='py-24 bg-[#01040f]'>
                <div className="container mx-auto px-4 sm:px-8 mb-12">
                    <h2 className="text-3xl font-black tracking-tight text-[#f8fafc] flex items-center gap-4">
                        <span className="text-[#7f1d1d]">#</span> CERTIFICATIONS
                        <div className="h-px flex-1 bg-[#7f1d1d20]"></div>
                    </h2>
                </div>
                <Education />
            </section>

            <section id="contact" className='py-24'>
                <div className="container mx-auto px-4 sm:px-8 mb-12">
                    <h2 className="text-3xl font-black tracking-tight text-[#f8fafc] flex items-center gap-4 text-center md:text-left">
                        <span className="text-[#7f1d1d]">#</span> ESTABLISH_CONNECTION
                        <div className="h-px flex-1 bg-[#7f1d1d20]"></div>
                    </h2>
                </div>
                <Contact />
            </section>

            <Footer />
        </div>
    )
}

export default App
