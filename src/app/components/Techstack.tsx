"use client"

import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
    Braces, 
    Server, 
    Database, 
    Terminal, 
    Wind, 
    Layers, 
    Code, 
    GitBranch,
    Briefcase,
    Palette
} from 'lucide-react';


// Define your tech stack here
const techCategories = [
    {
        title: "Frontend",
        icon: <Palette size={24} className="text-indigo-400" />,
        technologies: [
            { name: "React", icon: <Braces size={32} className="text-blue-400" /> },
            { name: "Next.js", icon: <Layers size={32} className="text-gray-300" /> },
            { name: "JavaScript (ES6+)", icon: <Code size={32} className="text-yellow-400" /> },
            { name: "Tailwind CSS", icon: <Wind size={32} className="text-cyan-400" /> },
            { name: "Framer Motion", icon: <motion.div><Braces size={32} className="text-purple-400" /></motion.div> },
        ]
    },
    {
        title: "Backend",
        icon: <Server size={24} className="text-indigo-400" />,
        technologies: [
            { name: "Node.js", icon: <Server size={32} className="text-green-400" /> },
            { name: "Laravel", icon: <Briefcase size={32} className="text-red-400" /> },
            { name: "Express.js", icon: <Server size={32} className="text-gray-300" /> },
            { name: "REST APIs", icon: <Code size={32} className="text-orange-400" /> },
        ]
    },
    {
        title: "Databases",
        icon: <Database size={24} className="text-indigo-400" />,
        technologies: [
            { name: "MongoDB", icon: <Database size={32} className="text-green-500" /> },
            { name: "MySQL", icon: <Database size={32} className="text-blue-500" /> },
            { name: "PostgreSQL", icon: <Database size={32} className="text-indigo-500" /> },
        ]
    },
    {
        title: "Tools & DevOps",
        icon: <Terminal size={24} className="text-indigo-400" />,
        technologies: [
            { name: "Git & GitHub", icon: <GitBranch size={32} className="text-red-500" /> },
            { name: "VS Code", icon: <Terminal size={32} className="text-blue-400" /> },
            { name: "Vercel", icon: <Layers size={32} className="text-white" /> },
            { name: "Docker", icon: <Briefcase size={32} className="text-cyan-500" /> },
        ]
    }
];

const TechStack = () => {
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
            transition: { staggerChildren: 0.15 },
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

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { 
            opacity: 1, 
            scale: 1,
            transition: { type: 'spring', stiffness: 100, damping: 15 }
        },
    };

    return (
        <section id="tech-stack" className="w-full bg-gray-900 text-white py-20 md:py-32 font-sans overflow-hidden">
            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={controls}
                className="max-w-7xl mx-auto px-8"
            >
                <motion.h2
                    variants={itemVariants}
                    className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 text-center text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400"
                >
                    My Technology Arsenal
                </motion.h2>
                <motion.p
                    variants={itemVariants}
                    className="text-gray-300 text-base md:text-lg mb-12 text-center max-w-2xl mx-auto"
                >
                    I thrive on using modern technologies to build powerful and elegant solutions. Here’s a look at the tools and frameworks I love to work with.
                </motion.p>

                <motion.div
                    variants={containerVariants}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {techCategories.map((category) => (
                        <motion.div
                            key={category.title}
                            variants={cardVariants}
                            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 shadow-lg"
                        >
                            <div className="flex items-center mb-4">
                                {category.icon}
                                <h3 className="text-xl font-bold ml-3">{category.title}</h3>
                            </div>
                            <div className="space-y-4">
                                {category.technologies.map((tech) => (
                                    <motion.div 
                                        key={tech.name}
                                        className="flex items-center bg-gray-700/50 p-3 rounded-lg"
                                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(55, 65, 81, 0.7)' }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                    >
                                        {tech.icon}
                                        <span className="ml-4 text-gray-200">{tech.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    );
};

export default TechStack;
