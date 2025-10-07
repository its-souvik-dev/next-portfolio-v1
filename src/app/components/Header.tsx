"use client"
import React, { useState, useEffect } from 'react';
// You can install lucide-react for icons: npm install lucide-react
import { Menu, X } from 'lucide-react';
// You need to install framer-motion for the animations: npm install framer-motion
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    // State to manage the mobile menu's visibility
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    // State to track if the page has been scrolled
    const [isScrolled, setIsScrolled] = useState(false);

    // Effect to handle scroll detection
    useEffect(() => {
        const handleScroll = () => {
            // Set isScrolled to true if user scrolls down more than 10 pixels
            setIsScrolled(window.scrollY > 10);
        };

        // Add scroll event listener when the component mounts
        window.addEventListener('scroll', handleScroll);

        // Clean up the event listener when the component unmounts
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Navigation links data
    const navLinks = [
        { href: '#home', label: 'Home' },
        { href: '#about', label: 'About' },
        { href: '#projects', label: 'Projects' },
        { href: '#contact', label: 'Contact' },
    ];

    // Variants for the header container animation
    const headerVariants = {
        initial: { y: -100, opacity: 0 },
        animate: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeInOut' } }
    };
    
    // Variants for staggering navigation links
    const navContainerVariants = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const navLinkVariants = {
        initial: { y: -20, opacity: 0 },
        animate: { y: 0, opacity: 1 }
    };
    
    // Variants for the mobile menu animation
    const mobileMenuVariants = {
        initial: { opacity: 0, y: -50 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
        exit: { opacity: 0, y: -50, transition: { duration: 0.3, ease: 'easeIn' } }
    };

    return (
        <motion.header 
            variants={{headerVariants}}
            initial="initial"
            animate="animate"
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out ${
                isScrolled ? 'bg-gray-900/70 backdrop-blur-md shadow-lg' : 'bg-transparent'
            }`}
        >
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo or Brand Name */}
                <motion.a 
                    href="#home" 
                    className="text-2xl font-bold text-white tracking-wider"
                    whileHover={{ scale: 1.05, color: '#38bdf8' }}
                    whileTap={{ scale: 0.95 }}
                >
                    YourName
                </motion.a>

                {/* Desktop Navigation */}
                <motion.nav 
                    variants={navContainerVariants}
                    initial="initial"
                    animate="animate"
                    className="hidden md:flex space-x-8 items-center"
                >
                    {navLinks.map((link) => (
                        <motion.a 
                            key={link.label} 
                            href={link.href}
                            variants={navLinkVariants}
                            className="text-gray-300 hover:text-white text-lg relative group transition-colors duration-300"
                        >
                            {link.label}
                            {/* The stretching underline effect */}
                            <span className="absolute -bottom-1 left-0 block w-0 h-0.5 bg-sky-400 transition-all duration-500 ease-out group-hover:w-full"></span>
                        </motion.a>
                    ))}
                </motion.nav>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-white focus:outline-none"
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={isMenuOpen ? 'x' : 'menu'}
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                            </motion.div>
                        </AnimatePresence>
                    </button>
                </div>
            </div>

            {/* Mobile Menu (collapsible) */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div 
                        variants={{mobileMenuVariants}}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="md:hidden absolute top-full left-0 w-full bg-gray-900/90 backdrop-blur-md"
                    >
                        <nav className="flex flex-col items-center py-4 space-y-4">
                             {navLinks.map((link) => (
                                <a 
                                    key={link.label} 
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)} // Close menu on link click
                                    className="text-gray-300 hover:text-white text-lg py-2"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Header;

