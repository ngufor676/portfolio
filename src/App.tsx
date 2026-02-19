import Header from './component/header/header';
import Quotes from './component/quotes/quotes';
import Carousel from './component/projects/carousel/carousel';
import Logo from './component/projects/carousel/logo';
import Contact from './component/contact/contact';
import Education from './component/projects/carousel/education';
import { Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { Analytics } from "@vercel/analytics/react"
import Footer from './component/footer/footer';

function App() {

    return (
        <div className="min-h-screen w-full bg-[#020617] text-[#f8fafc]">
            <Header />
            <Analytics />

            <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden py-24">
                {/* Immersive Background Effects */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-indigo/20 blur-[120px] rounded-full animate-blob"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-cyan/20 blur-[120px] rounded-full animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('/grid.svg')] opacity-10 pointer-events-none"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">

                        {/* Text Content */}
                        <div className="flex-1 text-center lg:text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 mb-8">
                                    <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse shadow-[0_0_10px_#06b6d4]"></span>
                                    <span className="text-[10px] font-black tracking-[0.2em] uppercase text-brand-cyan">Available for innovation</span>
                                </div>

                                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-[1.1] font-outfit">
                                    <span className="block opacity-50">CRAFTING</span>
                                    <span className="text-gradient">DIGITAL SYSTEMS</span>
                                </h1>

                                <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mb-12 leading-relaxed">
                                    Software Engineer & Systems Architect specializing in
                                    <span className="text-foreground font-semibold"> high-performance backends </span>
                                    and
                                    <span className="text-foreground font-semibold"> futuristic interfaces</span>.
                                </p>

                                <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-12">
                                    <a href="mailto:cwill3072@gmail.com" className="p-3 glass rounded-xl hover:text-brand-indigo transition-all hover:scale-110"><Mail /></a>
                                    <a href="https://linkedin.com/in/ngufor-precious-divine-ngu-6b99b3254/" className="p-3 glass rounded-xl hover:text-brand-cyan transition-all hover:scale-110"><Linkedin /></a>
                                    <a href="https://github.com/ngufor237/doqus237" className="p-3 glass rounded-xl hover:text-brand-magenta transition-all hover:scale-110"><Github /></a>
                                </div>

                                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
                                    <a href="#contact" className="w-full sm:w-auto px-10 py-4 bg-brand-indigo rounded-full font-black uppercase tracking-widest text-sm hover:translate-y-[-4px] transition-all shadow-xl shadow-brand-indigo/25">
                                        Exploration
                                    </a>
                                    <a href="#project" className="w-full sm:w-auto px-10 py-4 glass rounded-full font-black uppercase tracking-widest text-sm hover:translate-y-[-4px] transition-all">
                                        Case Studies
                                    </a>
                                </div>
                            </motion.div>
                        </div>

                        {/* Visual Asset */}
                        <div className="flex-1 w-full max-w-xl mx-auto lg:mx-0">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1.2, ease: "easeOut" }}
                                className="relative"
                            >
                                <div className="absolute -inset-4 bg-gradient-to-tr from-brand-indigo via-brand-cyan to-brand-magenta rounded-[2rem] opacity-30 blur-2xl animate-pulse"></div>
                                <div className="relative glass rounded-[2rem] p-4 border-white/20">
                                    <img
                                        src="/photo.jpg"
                                        alt="Ngufor Precious"
                                        className="w-full h-auto rounded-2xl grayscale hover:grayscale-0 transition-all duration-1000 object-cover aspect-[4/5]"
                                    />
                                    <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl border-white/10 hidden md:block">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-[10px] text-foreground/40 font-black uppercase tracking-widest">Stack.Primary</span>
                                            <span className="text-xl font-black font-outfit">LARAVEL + NEXT.JS</span>
                                        </div>
                                    </div>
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
