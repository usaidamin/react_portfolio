import React from 'react';
import { education } from '../data/resume';
import { GraduationCap } from 'lucide-react';

const Education = () => {
    return (
        <section id="education" className="section-padding relative">
            {/* Background glow kept minimal here to avoid clutter with adjacent sections */}

            <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-white">
                    Education
                    <div className="w-24 h-1 bg-gradient-to-r from-brand-accent to-cyan-500 mx-auto mt-4 rounded-full"></div>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {education.map((edu, index) => (
                        <div key={index} className="glass-card card-hover p-8 flex flex-col items-center text-center h-full relative group">
                            <div className="absolute inset-0 bg-gradient-to-b from-brand-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>

                            <div className="p-5 bg-brand-dark rounded-full text-cyan-500 mb-8 border border-brand-accent/30 shadow-lg group-hover:scale-110 transition-transform duration-300 relative z-10">
                                <GraduationCap size={32} />
                            </div>

                            <div className="flex-grow relative z-10">
                                <span className="inline-block text-xs font-bold px-3 py-1 bg-brand-accent/10 text-cyan-300 rounded-full mb-4 border border-brand-accent/20">
                                    {edu.period}
                                </span>
                                <h3 className="text-xl font-bold text-white mb-3">{edu.institution}</h3>
                                <p className="text-brand-light/70 font-medium">{edu.degree}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
