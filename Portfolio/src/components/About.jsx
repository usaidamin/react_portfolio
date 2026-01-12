import React from 'react';
import { aboutMe, profile } from '../data/resume';
import { User } from 'lucide-react';


const About = () => {
    return (
        <section id="about" className="section-padding relative">
            <div className="glow-bg">
                <div className="glow-blob-2 opacity-50"></div>
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="relative group mx-auto md:mx-0 w-full max-w-sm">
                        <div className="absolute -inset-1 bg-gradient-to-r from-brand-accent to-cyan-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative aspect-square rounded-2xl bg-brand-dark/50 flex items-center justify-center overflow-hidden border border-brand-accent/30 group-hover:border-cyan-500/50 transition-colors">
                            <img
                                src="/portfolio.png"
                                alt="Muhammad Usaid"
                                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 glass-card p-4 shadow-xl border-brand-accent/30 bg-brand-dark/80">
                            <div className="text-2xl font-bold text-cyan-400">2+</div>
                            <div className="text-xs text-brand-light/60 uppercase tracking-wider">Years Exp.</div>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold mb-8 text-white relative inline-block">
                            About Me
                            <span className="absolute bottom-0 left-0 w-1/3 h-1 bg-gradient-to-r from-brand-accent to-cyan-500 rounded-full"></span>
                        </h2>

                        <p className="text-lg text-brand-light leading-relaxed text-justify mb-8 whitespace-pre-line">
                            {aboutMe}
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 glass-card hover:border-cyan-500/30">
                                <h3 className="text-cyan-500 font-bold mb-1">Name</h3>
                                <p className="text-brand-light">{profile.name}</p>
                            </div>
                            <div className="p-4 glass-card hover:border-cyan-500/30">
                                <h3 className="text-cyan-500 font-bold mb-1">Email</h3>
                                <p className="text-brand-light break-all">{profile.contact[1].text}</p>
                            </div>
                            <div className="p-4 glass-card hover:border-cyan-500/30">
                                <h3 className="text-cyan-500 font-bold mb-1">Role</h3>
                                <p className="text-brand-light">Web Developer</p>
                            </div>
                            <div className="p-4 glass-card hover:border-cyan-500/30">
                                <h3 className="text-cyan-500 font-bold mb-1">Location</h3>
                                <p className="text-brand-light">Karachi, PK</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
