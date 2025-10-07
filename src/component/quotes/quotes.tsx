import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'; 

const quotesData = [
    { text: "In a closed system, where all factors can be determined and controled, you are nothing short of a god.", author: "Law of Determinism", bgColor: "bg-red-50", textColor: "text-red-800" },
    { text: "All systems be it how sophisticated they are all require data, and there come a time where we won't know what data to collect nor how to collect it.", author: "My POV", bgColor: "bg-blue-50", textColor: "text-blue-800" },
    { text: "Copy if you don't know what to do, at force of trying to make yours, that which you copied will becomes yours.", author: "My POV", bgColor: "bg-green-50", textColor: "text-green-800" },
    { text: "The only way to do it is by doing it, and the best time to do it is now!.", author: "My POV", bgColor: "bg-yellow-50", textColor: "text-yellow-800" },
    { text: "He who sees all in one and one in all has found the way and thus is free", author: "Musashi Miyamoto", bgColor: "bg-purple-50", textColor: "text-purple-800" },
];

function Quotes() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const totalItems = quotesData.length;
    
    // We show 3 items on desktop.
    const ITEMS_TO_SHOW = 6; 

    // Logic to move to the next slide, wrapping around
    const handleNext = () => {
        // Increment index, looping back to 0 after the last item
        setCurrentIndex((prev) => (prev + 1) % totalItems);
    };

    // Logic to move to the previous slide, wrapping around
    const handlePrev = () => {
        // Decrement index, looping back to the last item (totalItems - 1) from 0
        setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
    };

    // --- Dynamic Sizing for Carousel ---
    
    // Translation calculation: moves by the width of one item (100% / ITEMS_TO_SHOW)
    const translate = `-${currentIndex * (100 / ITEMS_TO_SHOW)}%`;

    // The total width of the track must accommodate all items when they are 1/3 width (desktop)
    const totalTrackWidth = (totalItems / ITEMS_TO_SHOW) * 100;

    return(
        <section id="quotes" className="container mx-auto  md:p-8 mt-10">
            <h2 className="text-4xl font-extrabold text-center text-purple-800 mb-4">
                <em>Quotes</em>
            </h2>
            <div 
                // Added overflow-x-scroll, snap, and changed overflow-hidden to only apply on desktop (md:overflow-hidden)
                className="relative overflow-x-scroll md:overflow-hidden snap-x snap-mandatory rounded-xl shadow-lg p-4"
            >
                
                {/* Carousel Track */}
                <div 
                     // w-max allows the container to be wider than the viewport on mobile for scrolling.
                     // md:w-full is used on desktop to make the track fit the 3-item view for programmatic movement.
                     className="flex md:transition-transform md:duration-700 md:ease-in-out w-max md:w-full"
                     style={{ 
                        // The programmatic translation applies when the width is md:w-full on desktop.
                        transform: `translateX(${translate})`, 
                        width: `${totalTrackWidth}%` 
                     }}
                >
                    
                    {quotesData.map((quote, index) => (
                        // Item width: w-[90vw] on mobile (to enable scroll snapping and show one item + peek), md:w-1/3 on desktop
                        <div key={index} 
                             className="flex-shrink-0 w-[90vw] md:w-1/3 p-4 snap-center">
                            
                            {/* Quote Box with Styling and Hover Effect */}
                            <div className={`${quote.bgColor} ${quote.textColor} p-8 h-full min-h-[250px]
                                           rounded-xl border border-purple-200 
                                           shadow-md transition duration-300 transform 
                                           hover:shadow-2xl hover:scale-[1.03] relative`}>
                                <Quote size={30} className="mb-4 text-purple-400 opacity-50 absolute top-4 right-4" />
                                <p className="text-xl italic font-medium mb-6 leading-relaxed">"{quote.text}"</p>
                                <p className="text-lg font-bold not-italic absolute bottom-4 left-8">- {quote.author}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation Buttons (Hidden on mobile, visible on medium screens and up) */}
                <button 
                    onClick={handlePrev} 
                    className="hidden md:block absolute top-1/2 left-4 transform -translate-y-1/2 bg-purple-600/80 hover:bg-purple-700 text-white p-3 rounded-full shadow-lg z-20 transition duration-300"
                    aria-label="Previous quote"
                >
                    <ChevronLeft size={24}/> 
                </button>

                <button 
                    onClick={handleNext} 
                    className="hidden md:block absolute top-1/2 right-4 transform -translate-y-1/2 bg-purple-600/80 hover:bg-purple-700 text-white p-3 rounded-full shadow-lg z-20 transition duration-300"
                    aria-label="Next quote"
                >
                    <ChevronRight size={24}/>
                </button>
            </div>
        </section>
    );
}

// Simple wrapper to make the component runnable
export default function App() {
    return (
        <div className="p-4">
            <Quotes />
        </div>
    );
}
