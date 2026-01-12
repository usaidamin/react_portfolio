import React from 'react';
import { skills } from '../data/resume';
import { Code2, Database, Layout } from 'lucide-react';

const iconMap = [Layout, Code2, Database];

const Skills = () => {
    return (
        <section id="skills" className="section-padding relative">
            <div className="glow-bg">
                <div className="glow-blob-2 opacity-30"></div>
            </div>

            <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-white">
                    Technical Arsenal
                    <div className="w-24 h-1 bg-gradient-to-r from-brand-accent to-cyan-500 mx-auto mt-4 rounded-full"></div>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skills.map((category, index) => {
                        const Icon = iconMap[index] || Code2;
                        return (
                            <div key={index} className="glass-card p-8 transition-colors group">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-3 bg-brand-accent/20 rounded-lg text-cyan-400 group-hover:bg-cyan-600 group-hover:text-white transition-all">
                                        <Icon size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white">
                                        {category.category}
                                    </h3>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    {category.items.map((skill, i) => (
                                        <span
                                            key={i}
                                            className="px-4 py-2 bg-brand-dark/30 text-brand-light text-sm font-medium rounded-lg border border-brand-accent/20 hover:border-cyan-500/50 hover:text-cyan-400 transition-all cursor-default"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Skills;
