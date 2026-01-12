import React from 'react';
import { experience } from '../data/resume';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
    return (
        <section id="experience" className="section-padding relative">
            <div className="glow-bg">
                <div className="glow-blob-1 opacity-20"></div>
            </div>

            <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-white">
                    Work Experience
                    <div className="w-24 h-1 bg-gradient-to-r from-brand-accent to-cyan-500 mx-auto mt-4 rounded-full"></div>
                </h2>

                <div className="space-y-8 max-w-4xl mx-auto">
                    {experience.map((job, index) => (
                        <div key={index} className="glass-card p-8 md:p-10 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/5 rounded-bl-full transition-all group-hover:bg-brand-accent/10"></div>

                            <div className="flex flex-col md:flex-row md:items-start justify-between mb-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-brand-accent/20 rounded-xl text-cyan-400 mt-1">
                                        <Briefcase size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">{job.title}</h3>
                                        <p className="text-lg text-brand-accent font-medium">{job.company}</p>
                                    </div>
                                </div>
                                <div className="flex items-center text-sm font-medium text-brand-light/60 bg-brand-dark/30 px-4 py-2 rounded-full mt-4 md:mt-0 w-fit border border-brand-accent/20">
                                    <Calendar size={16} className="mr-2" />
                                    {job.period}
                                </div>
                            </div>

                            <ul className="space-y-3 pl-4 border-l-2 border-brand-accent/30 ml-6">
                                {job.points.map((point, i) => (
                                    <li key={i} className="text-brand-light leading-relaxed text-lg flex items-start">
                                        <span className="mr-3 mt-2.5 w-1.5 h-1.5 bg-brand-accent rounded-full flex-shrink-0"></span>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
