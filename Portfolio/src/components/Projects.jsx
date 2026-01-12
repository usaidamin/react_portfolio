import React from 'react';
import { technologies } from '../data/resume';
import { ExternalLink, Github, Folder } from 'lucide-react';

const Projects = () => {
    return (
        <section id="projects" className="section-padding relative">
            <div className="glow-bg">
                <div className="glow-blob-1 opacity-20 transform translate-x-1/2"></div>
            </div>

            <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-white">
                    Featured Projects
                    <div className="w-24 h-1 bg-gradient-to-r from-brand-accent to-cyan-500 mx-auto mt-4 rounded-full"></div>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {technologies.map((project, index) => (
                        <div key={index} className="group relative glass-card p-0 overflow-hidden hover:-translate-y-2 transition-all duration-300">
                            <div className="p-8 h-56 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div className="p-3 bg-brand-dark/50 rounded-lg text-cyan-500 group-hover:text-cyan-400 transition-colors">
                                        <Folder size={28} />
                                    </div>
                                    <div className="flex space-x-3">
                                        <Github className="text-brand-light/60 hover:text-white transition-colors cursor-pointer" size={20} />
                                        <ExternalLink className="text-brand-light/60 hover:text-cyan-400 transition-colors cursor-pointer" size={20} />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-2">
                                        {project.name}
                                    </h3>
                                    <p className="text-sm text-brand-light/60 line-clamp-2">
                                        A responsive {project.name} application showcasing modern web development capabilities and optimized performance.
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
