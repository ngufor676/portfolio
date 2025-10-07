import React, { useState } from 'react';
import { Mail, Send, MessageSquare, Phone, User, Home, Check, Loader2 } from 'lucide-react';

// ====================================================================
// !!! CRITICAL: REPLACE THESE PLACEHOLDERS WITH YOUR ACTUAL EMAILJS KEYS !!!
// 1. Get these keys after signing up at EmailJS.com
// 2. The form will NOT work until these are replaced.
// ====================================================================
const EMAILJS_SERVICE_ID = 'service_jprqha7'; // e.g., 'service_9000a'
const EMAILJS_TEMPLATE_ID = 'template_35i1dku'; // e.g., 'template_contact_form'
const EMAILJS_PUBLIC_KEY = 'MIMblU2W2C6VzUhD1'; // e.g., 'user_ABCEFG123456'

const EMAILJS_API_URL = 'https://api.emailjs.com/api/v1.0/email/send';


// ====================================================================
// INPUT FIELD HELPER COMPONENT (Outside App to prevent focus loss)
// ====================================================================
const InputField: React.FC<{ 
    label: string, 
    name: string, 
    type: string, 
    icon: React.ReactNode, 
    required?: boolean, 
    isTextArea?: boolean, 
    value: string, 
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void 
}> = ({ label, name, type, icon, required = false, isTextArea = false, value, onChange }) => (
    <div className="mb-4">
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <div className="relative">
            <div className={`absolute inset-y-0 left-0 pl-3 flex items-center ${isTextArea ? 'top-3 items-start' : ''} pointer-events-none text-indigo-400`}>
                {icon}
            </div>
            {isTextArea ? (
                <textarea
                    id={name}
                    name={name}
                    rows={4}
                    required={required}
                    value={value}
                    onChange={onChange as (e: React.ChangeEvent<HTMLTextAreaElement>) => void}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition duration-150"
                    placeholder={`Enter your ${label.toLowerCase()}`}
                ></textarea>
            ) : (
                <input
                    id={name}
                    name={name}
                    type={type}
                    required={required}
                    value={value}
                    onChange={onChange as (e: React.ChangeEvent<HTMLInputElement>) => void}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition duration-150"
                    placeholder={`Enter your ${label.toLowerCase()} ${name === "phone" ? "on watsapp" : " "}`}
                />
            )}
        </div>
    </div>
);


// ====================================================================
// MAIN CONTACT FORM COMPONENT
// ====================================================================
const App: React.FC = () => {
    // State for form data
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false); 
    const [error, setError] = useState('');

    // Handle input changes
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (error) setError('');
    };

    // Handle form submission (REAL API SEND)
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (isLoading) return; 

        if (!formData.name || !formData.email || !formData.message) {
            setError('Please fill in Name, Email, and Message fields.');
            return;
        }

        setIsLoading(true);
        setError('');
        setIsSubmitted(false);

        // 1. Format the data payload for EmailJS API
        // NOTE: The keys in template_params MUST match the variables in your EmailJS template.
        const payload = {
            service_id: EMAILJS_SERVICE_ID,
            template_id: EMAILJS_TEMPLATE_ID,
            user_id: EMAILJS_PUBLIC_KEY,
            template_params: {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                message: formData.message,
            }
        };

        try {
            // 2. Make the secure POST API call to EmailJS
            const response = await fetch(EMAILJS_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            if (response.status === 200) {
                // EmailJS returns "OK" on success
                setIsSubmitted(true);
                // Clear form data
                setFormData({ name: '', email: '', phone: '', message: '' });

                // Clear submission status after 5 seconds
                setTimeout(() => setIsSubmitted(false), 5000);
            } else {
                // Handle API errors (e.g., invalid keys, rate limits)
                throw new Error(`Email sending failed with status: ${response.status}. Check console for details.`);
            }


        } catch (err) {
            console.error("API Submission failed:", err);
            setError('Failed to send message. Please ensure your EmailJS keys and template parameters are correct.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8 font-inter">
            <style>
                {`
                /* Define the animation */
                @keyframes float {
                    0% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-10px) rotate(1deg); }
                    100% { transform: translateY(0px) rotate(0deg); }
                }
                @keyframes spin {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }

                /* Apply the animation to the specific element */
                .floating-icon {
                    animation: float 5s ease-in-out infinite;
                }
                .animate-spin-slow {
                    animation: spin 1.5s linear infinite;
                }
                `}
            </style>
            <div className="max-w-7xl mx-auto py-12">
                <header className="text-center mb-10">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-2">
                        Let's Connect
                    </h1>
                    <p className="text-lg text-gray-500 dark:text-gray-400">
                        I'm always open to new opportunities and  discussions.
                    </p>
                </header>

                {/* Main 1x2 Grid Container */}
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">
                    
                    {/* Left Column: Contact Pitch & Animated Icon */}
                    <div className="flex flex-col justify-center items-center p-10 sm:p-16 bg-indigo-50 dark:bg-gray-900/50">
                        <div className="max-w-md text-center lg:text-left">
                            {/* Animated Icon */}
                            <div className="floating-icon mb-6">
                                <MessageSquare className="w-20 h-20 text-indigo-600 dark:text-indigo-400 mx-auto" strokeWidth={1.5} />
                            </div>
                            
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                                Ready to build something great?
                            </h2>
                            <p className="text-gray-700 dark:text-gray-400 text-lg mb-6">
                                Send a message directly using the secure form below.
                            </p>
                            <div className="space-y-3 text-left">
                                <p className="flex items-center text-gray-700 dark:text-gray-400 font-medium">
                                    <Phone className="w-5 h-5 mr-3 text-indigo-500" />
                                    <span className="text-indigo-600 dark:text-indigo-400 font-semibold">+237676573436</span>
                                </p>
                                <p className="flex items-center text-gray-700 dark:text-gray-400 font-medium">
                                    <Home className="w-5 h-5 mr-3 text-indigo-500" />
                                    Douala, Cameroon
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="p-8 sm:p-12">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                            Send Me a Message
                        </h3>
                        {isSubmitted && (
                            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg relative mb-4" role="alert">
                                <p className="font-bold">Message Sent!</p>
                                <p className="text-sm">Thank you! The email was sent successfully via EmailJS.</p>
                            </div>
                        )}
                        {error && (
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-4" role="alert">
                                <p className="text-sm">Error: {error}</p>
                            </div>
                        )}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <InputField 
                                    label="Full Name" 
                                    name="name" 
                                    type="text" 
                                    icon={<User size={18} />} 
                                    required 
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                                <InputField 
                                    label="Email Address" 
                                    name="email" 
                                    type="email" 
                                    icon={<Mail size={18} />} 
                                    required 
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            
                            <InputField 
                                label="Phone Number" 
                                name="phone" 
                                type="tel" 
                                icon={<Phone size={18} />} 
                                value={formData.phone}
                                onChange={handleChange}
                            />
                            
                            <InputField 
                                label="Your Message" 
                                name="message" 
                                type="text" 
                                isTextArea
                                required 
                                icon={<MessageSquare size={18} />} 
                                value={formData.message}
                                onChange={handleChange}
                            />

                            <button
                                type="submit"
                                disabled={isLoading || isSubmitted} 
                                className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 size={20} className="w-5 h-5 mr-2 animate-spin-slow" /> Sending...
                                    </>
                                ) : isSubmitted ? (
                                    <>
                                        <Check size={20} className="w-5 h-5 mr-2" /> Sent Successfully!
                                    </>
                                ) : (
                                    <>
                                        Send Email Now
                                        <Send size={20} className="w-5 h-5 ml-2" />
                                    </>
                                )}
                            </button>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;
