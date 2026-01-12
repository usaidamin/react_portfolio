import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/resume';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Education', href: '#education' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-card border-b border-brand-accent/20 mx-4 mt-4 top-0 w-[calc(100%-2rem)] rounded-2xl px-6 py-3 shadow-2xl shadow-brand-dark/50' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <h1 className="text-2xl font-bold text-gradient">
                            {profile.name}
                        </h1>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-brand-light hover:text-white font-medium transition-colors relative group"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.querySelector(link.href).scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all group-hover:w-full"></span>
                            </a>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-brand-light hover:text-white focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full glass-card mt-2 p-4 flex flex-col space-y-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-brand-light hover:text-white font-medium block p-2 rounded-lg hover:bg-brand-accent/20"
                            onClick={(e) => {
                                e.preventDefault();
                                setIsOpen(false);
                                document.querySelector(link.href).scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
};

export default Header;
