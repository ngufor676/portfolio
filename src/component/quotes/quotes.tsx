

const quotesData = [
    { text: "In a closed system, where all factors can be determined and controlled, you are nothing short of a god.", author: "Determinism" },
    { text: "Architecture is not just about building; it's about creating digital ecosystems that scale.", author: "System Design" },
    { text: "The only way to do it is by doing it, and the best time to do it is now.", author: "Execution" },
    { text: "He who sees all in one and one in all has found the way and thus is free.", author: "Musashi Miyamoto" },
];

function Quotes() {
    return (
        <section id="quotes" className="py-12 bg-[#01040f]">
            <div className="container mx-auto px-4 overflow-hidden">
                <style>{`
                    @keyframes slide-quotes {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                    .animate-quotes {
                        animation: slide-quotes 40s linear infinite;
                    }
                `}</style>

                <div className="flex animate-quotes w-max gap-8">
                    {[...quotesData, ...quotesData].map((quote, index) => (
                        <div key={index} className="w-[400px] flex-shrink-0 bg-[#020617] border border-[#7f1d1d20] p-8 group hover:border-[#7f1d1d50] transition-colors relative">
                            <span className="absolute top-4 right-6 text-[10px] font-mono text-[#7f1d1d] opacity-30">LOG_ENT_{index}</span>
                            <p className="text-[#f8fafc] text-sm font-medium leading-relaxed italic mb-4">
                                "{quote.text}"
                            </p>
                            <p className="text-[10px] font-black text-[#7f1d1d] uppercase tracking-widest">
                                -- {quote.author}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Quotes;
