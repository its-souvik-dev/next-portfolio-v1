"use client"

import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = () => {
    const controls = useAnimation();
    const { ref, inView } = useInView({
        threshold: 0.1,
        triggerOnce: true,
    });

    useEffect(() => {
        if (inView) {
            controls.start('visible');
        }
    }, [controls, inView]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] },
        },
    };

    const iconVariants = {
        rest: { scale: 1 },
        hover: { scale: 1.2, y: -3, transition: { type: 'spring', stiffness: 300 } },
    };

    return (
        <footer id="contact" className="w-full bg-gray-900 text-white py-16 md:py-24 font-sans border-t border-gray-800">
            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={controls}
                className="max-w-7xl mx-auto px-8 text-center"
            >
                <motion.h2
                    variants={itemVariants}
                    className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400"
                >
                    Get In Touch
                </motion.h2>
                <motion.p
                    variants={itemVariants}
                    className="text-gray-300 text-base md:text-lg mb-8 max-w-2xl mx-auto"
                >
                    I'm currently open to new opportunities and collaborations. Feel free to reach out if you have a project in mind or just want to connect!
                </motion.p>
                
                <motion.div variants={itemVariants} className="flex justify-center items-center space-x-6 mb-10">
                    <a href="mailto:your.email@example.com" className="flex items-center text-gray-300 hover:text-indigo-400 transition-colors">
                        <Mail size={20} className="mr-2" />
                        your.email@example.com
                    </a>
                </motion.div>

                <motion.div variants={itemVariants} className="flex justify-center items-center space-x-8 mb-12">
                    <motion.a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer" variants={iconVariants} whileHover="hover" initial="rest">
                        <Github size={28} className="text-gray-400 hover:text-white transition-colors" />
                    </motion.a>
                    <motion.a href="https://linkedin.com/in/your-username" target="_blank" rel="noopener noreferrer" variants={iconVariants} whileHover="hover" initial="rest">
                        <Linkedin size={28} className="text-gray-400 hover:text-blue-500 transition-colors" />
                    </motion.a>
                    <motion.a href="https://twitter.com/your-username" target="_blank" rel="noopener noreferrer" variants={iconVariants} whileHover="hover" initial="rest">
                        <Twitter size={28} className="text-gray-400 hover:text-cyan-400 transition-colors" />
                    </motion.a>
                </motion.div>

                <motion.div variants={itemVariants} className="border-t border-gray-800 pt-8">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Shdow. All rights reserved.
                    </p>
                    <p className="text-gray-600 text-xs mt-2">
                        Designed & Built with ❤️ by Shdow
                    </p>
                </motion.div>
            </motion.div>
        </footer>
    );
};

export default Footer;
