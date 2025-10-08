import Header from './component/header/header';
import Quotes from './component/quotes/quotes';
import Carousel from './component/projects/carousel/carousel';
import Logo from './component/projects/carousel/logo';
import Contact from './component/contact/contact';
import Education from './component/projects/carousel/education';
import { Github, Linkedin, Mail,PhoneCall } from 'lucide-react';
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
    
    // Typing Logic
    useEffect(() => {
        let currentText = '';
        let index = 0;
        const intervalId = setInterval(() => {
            if (index < text.length) {
                currentText += text[index];
                setDisplayedText(currentText);
                index++;
            } else {
                // Stop typing once complete
                clearInterval(intervalId);
            }
        }, speed);

        return () => clearInterval(intervalId);
    }, [text, speed]);

    // Cursor Blink Logic
    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setCursorVisible(prev => !prev);
        }, 500); // Blink every 500ms
        
        // Stop blinking once text is complete
        if (displayedText.length === text.length) {
             clearInterval(cursorInterval);
             setCursorVisible(false); // Hide cursor once typing is done
        }
        
        return () => clearInterval(cursorInterval);
    }, [displayedText, text.length]);


    return (
        <h1 className={className}>
            {displayedText}
            {/* The blinking cursor effect */}
            {displayedText.length < text.length && (
                // Tailwind classes for cursor: inline-block, width, height, margin, color, and conditional opacity
                 <span 
                     className={`inline-block w-1 h-8 ml-1 bg-purple-800 ${cursorVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
                 >
                     &nbsp;
                 </span>
            )}
        </h1>
    );
};


function App() {

    return (
        // The main container ensures min-h-screen for overall scrollability
        <div className="min-h-screen w-full"> 
            {/* Fix: Directly embed Header without a wrapper div. 
                The sticky class is already applied inside the Header component. */}
            <Header />
            <Analytics />
            {/* Added py-16 for consistent section spacing */}
            <section id="home" className="py-16"> 
                <div className="container mx-auto px-4 sm:px-8 text-gray-700 ">
                    {/* The layout is flex-col (vertical stack) on mobile and flex-row (horizontal) on desktop (md:) */}
                    <div className="flex flex-col md:flex-row items-center md:items-start space-y-10 md:space-y-0 md:space-x-16">
                        
                        {/* Image Section (w-full on mobile, md:w-1/3 on desktop) */}
                        <div className="w-full md:w-1/3 flex justify-center">
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1.5}} // Reduced duration for faster load
                                className="w-full flex justify-center"
                            >
                                <img 
                                    src="/photo.jpg"
                                    loading='lazy'
                                    alt="Ngufor precious" 
                                    // Applied responsive size: max-w-xs on mobile, w-64 for md, rounded-full on larger screens
                                    className='w-full max-w-xs md:w-80 h-auto rounded-3xl shadow-2xl object-cover' 
                                />
                            </motion.div>
                        </div>
                        
                        {/* Text/Content Section (w-full on mobile, md:w-2/3 on desktop) */}
                        <div className="w-full md:w-2/3 text-center md:text-left">
                            <TypingText 
                                text="NGUFOR PRECIOUS DIVINE" 
                                speed={70} 
                                // Added responsive font sizes: text-3xl on mobile, text-5xl on medium screens
                                className='text-3xl sm:text-4xl md:text-5xl font-extrabold text-purple-800 tracking-tight mb-4' 
                            />
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1}} // Reduced duration for faster load
                            >
                                <p className="text-xl text-gray-600 mb-6 font-medium">
                                    Web Developer | Laravel, React, Node.js
                                </p>
                                <p className="text-gray-500 max-w-3xl mx-auto md:mx-0 leading-relaxed mb-8">
                                    The digital landscape is constantly bringing new possibilities, 
                                    yet navigating its complexities can often be time-consuming and challenging. 
                                    That's where I step in. I offer services in building, maintaining, and architecting
                                    using various tools and technologies to build
                                    digital solutions that empower you to thrive and grow in this modern era of technology.
                                </p>
                                {/* Social Links Container: Centered on mobile, left-aligned on desktop */}
                                <div className='flex justify-center md:justify-start gap-6 mb-8'>
                                    {/* Added hover effects for interaction */}
                                    <a href="mailto:cwill3072@gmail.com" className='text-red-600 hover:text-red-800 transition-colors'><Mail size={30}/></a>
                                    <a href="https://linkedin.com/in/ngufor-precious-divine-ngu-6b99b3254/" className='text-blue-600 hover:text-blue-800 transition-colors'><Linkedin size={30}/></a>
                                    <a href="https://github.com/ngufor237/doqus237" className='text-gray-800 hover:text-gray-900 transition-colors'><Github size={30}/></a>
                                    <a href="https://wa.me/237676573436" className='text-green-600 hover:text-green-800 transition-colors'><PhoneCall size={30}/></a>
                                </div>
                                {/* CTA Button */}
                                <a href="#contact" className="mt-4 inline-block px-8 py-3 bg-purple-600 text-white font-bold rounded-full shadow-lg hover:bg-purple-700 transition duration-300 transform hover:scale-105">
                                    Get In Touch
                                </a>
                            </motion.div>
                            
                        </div>
                    </div>
                </div>
            </section>
            
            <Quotes/>
            {/* Added py-16 for consistent section spacing */}
            <div id="project" className='py-16'> 
                <Carousel/>
            </div>
            {/* Added py-16 for consistent section spacing */}
            <div id="skills" className='py-16'> 
                <Logo/>
            </div>
            {/* Added py-16 for consistent section spacing */}
            <div id="education" className='py-16'> 
                <Education/>
            </div>
            {/* Added py-16 for consistent section spacing */}
            <div id="contact" className='py-16'> 
                <Contact/>
            </div>
            <Footer />

        </div> // Replaced fragment with div
    )
}

export default App
