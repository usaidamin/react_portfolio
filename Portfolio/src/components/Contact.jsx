import React from 'react';
import { profile } from '../data/resume';
import { Send, Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            {/* Use the exact same global glow background for consistency */}
            <div className="glow-bg">
                <div className="glow-blob-1"></div>
                <div className="glow-blob-2"></div>
            </div>

            <div className="max-w-4xl mx-auto text-center relative z-10 px-4">
                <h2 className="text-4xl font-bold mb-6 text-white">Get In Touch</h2>
                <p className="text-brand-light/70 mb-16 max-w-2xl mx-auto text-lg">
                    I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
                    {profile.contact.map((item, index) => (
                        <a
                            key={index}
                            href={item.href}
                            className="group flex flex-col items-center p-8 glass-card"
                        >
                            <div className="p-4 bg-brand-dark/50 rounded-full mb-6 text-cyan-500 group-hover:scale-110 group-hover:bg-cyan-600 group-hover:text-white transition-all duration-300">
                                <item.icon size={28} />
                            </div>
                            <p className="text-brand-light font-medium break-all">{item.text}</p>
                        </a>
                    ))}
                </div>

                <div className="border-t border-brand-accent/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-brand-light/40 text-sm">
                        © {new Date().getFullYear()} {profile.name}. All rights reserved.
                    </p>
                    <p className="text-brand-light/50 text-sm">
                        Designed & Built with React & Tailwind
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
