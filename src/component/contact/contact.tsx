import React, { useState } from 'react';
import { Mail, Phone, Home, Loader2, Send } from 'lucide-react';

const EMAILJS_SERVICE_ID = 'service_pz5oaqt';
const EMAILJS_TEMPLATE_ID = 'template_35i1dku';
const EMAILJS_PUBLIC_KEY = 'MIMblU2W2C6VzUhD1';
const EMAILJS_API_URL = 'https://api.emailjs.com/api/v1.0/email/send';

const InputField: React.FC<{
    label: string,
    name: string,
    type: string,
    required?: boolean,
    isTextArea?: boolean,
    value: string,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}> = ({ label, name, type, required = false, isTextArea = false, value, onChange }) => (
    <div className="mb-8">
        <label htmlFor={name} className="block text-[10px] font-black text-brand-indigo uppercase tracking-[0.3em] mb-3 opacity-70">
            {label} {required && <span className="text-brand-magenta">*</span>}
        </label>
        <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-indigo to-brand-cyan rounded-xl opacity-0 group-focus-within:opacity-20 transition-all duration-500"></div>
            {isTextArea ? (
                <textarea
                    id={name}
                    name={name}
                    rows={4}
                    required={required}
                    value={value}
                    onChange={onChange as (e: React.ChangeEvent<HTMLTextAreaElement>) => void}
                    className="relative w-full glass border-white/10 rounded-xl p-5 text-sm text-foreground focus:border-brand-indigo/50 focus:outline-none transition-all placeholder:text-foreground/20"
                    placeholder={`// Incoming_${name.toLowerCase()}...`}
                ></textarea>
            ) : (
                <input
                    id={name}
                    name={name}
                    type={type}
                    required={required}
                    value={value}
                    onChange={onChange as (e: React.ChangeEvent<HTMLInputElement>) => void}
                    className="relative w-full glass border-white/10 rounded-xl p-5 text-sm text-foreground focus:border-brand-indigo/50 focus:outline-none transition-all placeholder:text-foreground/20"
                    placeholder={`// Incoming_${name.toLowerCase()}...`}
                />
            )}
        </div>
    </div>
);

const App: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (error) setError('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLoading) return;
        if (!formData.name || !formData.email || !formData.message) {
            setError('DATA_FAULT: Mandatory fields required.');
            return;
        }

        setIsLoading(true);
        setError('');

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
            const response = await fetch(EMAILJS_API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.status === 200) {
                setIsSubmitted(true);
                setFormData({ name: '', email: '', phone: '', message: '' });
                setTimeout(() => setIsSubmitted(false), 5000);
            } else {
                const errorText = await response.text();
                throw new Error(`TRANSMISSION_ERROR: ${errorText}`);
            }
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('LINK_FAILURE: Uplink encounterd an error.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="contact" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto flex flex-col lg:flex-row glass rounded-[3rem] overflow-hidden border-white/10 shadow-2xl">

                    {/* Meta Section */}
                    <div className="lg:w-2/5 p-12 md:p-16 border-r border-white/5 flex flex-col justify-between bg-white/[0.01]">
                        <div>
                            <div className="flex gap-2 mb-16">
                                <div className="w-2.5 h-2.5 rounded-full bg-brand-indigo"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan/50"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-brand-magenta/30"></div>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tighter uppercase leading-none font-outfit">
                                INITIALIZE<br /><span className="text-gradient">UPLINK</span>
                            </h2>
                            <p className="text-base text-foreground/40 leading-relaxed mb-16 font-medium">
                                Direct neural interface for engineering collaborations and innovative partnerships.
                            </p>

                            <div className="space-y-8">
                                <div className="flex items-center gap-6 group">
                                    <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center border-white/10 group-hover:border-brand-indigo/30 transition-all">
                                        <Phone className="w-5 h-5 text-brand-indigo" />
                                    </div>
                                    <span className="text-sm font-black font-mono text-foreground/60 group-hover:text-brand-indigo transition-all tracking-wider">+237 676 573 436</span>
                                </div>
                                <div className="flex items-center gap-6 group">
                                    <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center border-white/10 group-hover:border-brand-cyan/30 transition-all">
                                        <Mail className="w-5 h-5 text-brand-cyan" />
                                    </div>
                                    <span className="text-sm font-black font-mono text-foreground/60 group-hover:text-brand-cyan transition-all tracking-wider">cwill3072@gmail.com</span>
                                </div>
                                <div className="flex items-center gap-6 group">
                                    <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center border-white/10 group-hover:border-brand-magenta/30 transition-all">
                                        <Home className="w-5 h-5 text-brand-magenta" />
                                    </div>
                                    <span className="text-sm font-black font-mono text-foreground/60 group-hover:text-brand-magenta transition-all tracking-wider">DLA // CM</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-16">
                            <span className="text-[10px] font-black text-brand-indigo tracking-[0.5em] uppercase opacity-40 animate-pulse">Core_Status: Listening</span>
                        </div>
                    </div>

                    {/* Submission Core */}
                    <div className="lg:w-3/5 p-12 md:p-16 bg-white/[0.02]">
                        {isSubmitted && (
                            <div className="mb-10 p-6 glass border-brand-cyan/50 text-brand-cyan text-xs font-black uppercase tracking-[0.2em] rounded-2xl animate-fade-in">
                                » TRANSMISSION_SUCCESS: Uplink established.
                            </div>
                        )}
                        {error && (
                            <div className="mb-10 p-6 glass border-brand-magenta/50 text-brand-magenta text-xs font-black uppercase tracking-[0.2em] rounded-2xl animate-shake">
                                » {error}
                            </div>
                        )}
                        <form onSubmit={handleSubmit}>
                            <div className="grid md:grid-cols-2 gap-x-10">
                                <InputField label="Identity_Signature" name="name" type="text" required value={formData.name} onChange={handleChange} />
                                <InputField label="Network_Protocol" name="email" type="email" required value={formData.email} onChange={handleChange} />
                            </div>
                            <InputField label="Communication_Node" name="phone" type="phone" value={formData.phone} onChange={handleChange} />
                            <InputField label="Intelligence_Package" name="message" type="text" isTextArea required value={formData.message} onChange={handleChange} />

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full relative group overflow-hidden bg-brand-indigo text-white py-6 rounded-2xl text-sm font-black uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:translate-y-[-4px] transition-all disabled:opacity-50 shadow-2xl shadow-brand-indigo/25"
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-brand-indigo via-brand-cyan to-brand-indigo bg-[length:200%_auto] animate-gradient-spin opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                <span className="relative flex items-center gap-4">
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="animate-spin" size={20} /> SYNCING...
                                        </>
                                    ) : (
                                        <>
                                            ESTABLISH_LINK <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </>
                                    )}
                                </span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default App;
