import React from 'react';
import { profile } from '../data/resume';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-20">
            <div className="glow-bg">
                <div className="glow-blob-1 animate-pulse"></div>
                <div className="glow-blob-2 animate-pulse delay-1000"></div>
            </div>

            <div className="text-center z-10 px-4 max-w-4xl mx-auto">
                <div className="inline-block px-4 py-2 border border-brand-accent/30 rounded-full bg-brand-accent/5 mb-6 backdrop-blur-sm">
                    <span className="text-cyan-400 font-medium tracking-wide text-sm uppercase">Welcome to my portfolio</span>
                </div>

                <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-tight tracking-tighter text-white">
                    Hi, I'm <span className="text-gradient">{profile.name}</span>
                </h1>

                <div className="text-xl md:text-2xl text-brand-light mb-10 font-light tracking-wide">
                    {profile.title.split(' | ').join('  //  ')}
                </div>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                    <a
                        href="#contact"
                        className="px-8 py-4 bg-brand-accent text-white rounded-full font-bold hover:shadow-lg hover:shadow-cyan-500/20 transition-all hover:-translate-y-1 w-full sm:w-auto hover:bg-cyan-800"
                    >
                        Get In Touch
                    </a>
                    <a
                        href="#projects"
                        className="px-8 py-4 bg-brand-accent/5 text-brand-light border border-brand-accent/20 rounded-full font-bold hover:bg-brand-accent/10 transition-all backdrop-blur-sm hover:-translate-y-1 w-full sm:w-auto hover:border-cyan-500/30"
                    >
                        View Projects
                    </a>
                </div>
            </div>

            <div className="absolute bottom-10 animate-bounce text-brand-light/50 hover:text-white transition-colors cursor-pointer z-10">
                <ArrowDown size={24} />
            </div>
        </section>
    );
};

export default Hero;
