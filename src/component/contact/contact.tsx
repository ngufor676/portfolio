import React, { useState } from 'react';
import { Mail, Phone, Home, Loader2, Send } from 'lucide-react';

const EMAILJS_SERVICE_ID = 'service_jprqha7';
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
    <div className="mb-6">
        <label htmlFor={name} className="block text-[10px] font-black text-[#7f1d1d] uppercase tracking-[0.2em] mb-2">
            {label} {required && <span className="opacity-50">*</span>}
        </label>
        <div className="relative">
            {isTextArea ? (
                <textarea
                    id={name}
                    name={name}
                    rows={4}
                    required={required}
                    value={value}
                    onChange={onChange as (e: React.ChangeEvent<HTMLTextAreaElement>) => void}
                    className="w-full bg-[#020617] border border-[#7f1d1d30] p-4 text-sm text-[#f8fafc] focus:border-[#7f1d1d] focus:outline-none transition-colors"
                    placeholder={`> enter_${name.toLowerCase()}...`}
                ></textarea>
            ) : (
                <input
                    id={name}
                    name={name}
                    type={type}
                    required={required}
                    value={value}
                    onChange={onChange as (e: React.ChangeEvent<HTMLInputElement>) => void}
                    className="w-full bg-[#020617] border border-[#7f1d1d30] p-4 text-sm text-[#f8fafc] focus:border-[#7f1d1d] focus:outline-none transition-colors"
                    placeholder={`> enter_${name.toLowerCase()}...`}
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
            setError('CRITICAL_ERROR: Missing required fields.');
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
                throw new Error(`STATUS_FAILED: ${response.status}`);
            }
        } catch (err) {
            setError('TRANSMISSION_FAILED: Check network protocol.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="contact" className="py-20 bg-[#020617]">
            <div className="container mx-auto px-4">
                <div className="max-w-5xl mx-auto flex flex-col lg:flex-row border border-[#7f1d1d30] shadow-[0_0_50px_rgba(127,29,29,0.05)]">

                    {/* Signal Section */}
                    <div className="lg:w-2/5 bg-[#01040f] p-12 border-r border-[#7f1d1d10] flex flex-col justify-between">
                        <div>
                            <div className="flex gap-1.5 mb-12">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#7f1d1d]"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-[#7f1d1d] opacity-50"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-[#7f1d1d] opacity-20"></div>
                            </div>
                            <h2 className="text-3xl font-black text-[#f8fafc] mb-6 tracking-tighter uppercase leading-none">Initialize_Link</h2>
                            <p className="text-sm text-[#94a3b8] leading-relaxed mb-12 font-medium">
                                Direct communication channel for engineering collaboration and opportunities.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4 group">
                                    <Phone className="w-5 h-5 text-[#7f1d1d]" />
                                    <span className="text-xs font-mono text-[#f8fafc] group-hover:text-[#7f1d1d] transition-colors">+237 676 573 436</span>
                                </div>
                                <div className="flex items-center gap-4 group">
                                    <Mail className="w-5 h-5 text-[#7f1d1d]" />
                                    <span className="text-xs font-mono text-[#f8fafc] group-hover:text-[#7f1d1d] transition-colors">cwill3072@gmail.com</span>
                                </div>
                                <div className="flex items-center gap-4 group">
                                    <Home className="w-5 h-5 text-[#7f1d1d]" />
                                    <span className="text-xs font-mono text-[#f8fafc] group-hover:text-[#7f1d1d] transition-colors">Douala, Cameroon</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-12">
                            <span className="text-[10px] font-bold text-[#7f1d1d] tracking-[0.4em] uppercase opacity-30">Status: Listening</span>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="lg:w-3/5 p-12 bg-[#020617]">
                        {isSubmitted && (
                            <div className="mb-8 p-4 bg-[#7f1d1d10] border border-[#7f1d1d] text-[#7f1d1d] text-xs font-black uppercase tracking-widest">
                                Transmission_Success: Message Received.
                            </div>
                        )}
                        {error && (
                            <div className="mb-8 p-4 bg-red-900/10 border border-red-900 text-red-900 text-xs font-black uppercase tracking-widest">
                                {error}
                            </div>
                        )}
                        <form onSubmit={handleSubmit}>
                            <div className="grid md:grid-cols-2 gap-x-8">
                                <InputField label="Identification" name="name" type="text" required value={formData.name} onChange={handleChange} />
                                <InputField label="Protocol_Address" name="email" type="email" required value={formData.email} onChange={handleChange} />
                            </div>
                            <InputField label="Contact_Node" name="phone" type="phone" value={formData.phone} onChange={handleChange} />
                            <InputField label="Packet_Data" name="message" type="text" isTextArea required value={formData.message} onChange={handleChange} />

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-[#7f1d1d] text-[#f8fafc] py-5 text-sm font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-[#991b1b] transition-all disabled:opacity-50"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="animate-spin" size={18} /> Processing...
                                    </>
                                ) : (
                                    <>
                                        Execute_Send <Send size={18} />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default App;
