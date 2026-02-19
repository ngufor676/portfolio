

const quotesData = [
    { text: "In a closed system, where all factors can be determined and controlled, you are nothing short of a god.", author: "Determinism" },
    { text: "Architecture is not just about building; it's about creating digital ecosystems that scale.", author: "System Design" },
    { text: "The only way to do it is by doing it, and the best time to do it is now.", author: "Execution" },
    { text: "He who sees all in one and one in all has found the way and thus is free.", author: "Musashi Miyamoto" },
];

function Quotes() {
    return (
        <section id="quotes" className="py-16 bg-white/[0.01]">
            <div className="container mx-auto px-6 overflow-hidden">
                <style>{`
                    @keyframes slide-quotes {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                    .animate-quotes {
                        animation: slide-quotes 60s linear infinite;
                    }
                `}</style>

                <div className="flex animate-quotes w-max gap-10">
                    {[...quotesData, ...quotesData].map((quote, index) => (
                        <div key={index} className="w-[450px] flex-shrink-0 glass border-white/5 p-10 group hover:border-brand-indigo/30 transition-all relative rounded-3xl">
                            <span className="absolute top-6 right-8 text-[10px] font-mono text-brand-indigo opacity-30">TRACE_LOG_{index}</span>
                            <p className="text-foreground/80 text-lg font-outfit leading-relaxed italic mb-6">
                                "{quote.text}"
                            </p>
                            <p className="text-[10px] font-black text-brand-indigo uppercase tracking-[0.3em] font-mono">
                                // SENDER: {quote.author}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Quotes;
