"use client"
  
import React, { useState, useEffect } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, ExternalLink } from 'lucide-react';

// Sample project data - replace with your actual projects
const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce site with product listings, a shopping cart, and a secure checkout process, built with Next.js and Stripe.",
    tags: ["Next.js", "React", "Stripe", "Tailwind CSS"],
    imageUrl: "https://placehold.co/600x400/1a202c/c7d2fe?text=Project+One",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Portfolio Website",
    description: "My personal portfolio to showcase my skills and projects, featuring smooth animations with Framer Motion.",
    tags: ["React", "Framer Motion", "Next.js"],
    imageUrl: "https://placehold.co/600x400/1a202c/c7d2fe?text=Project+Two",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Task Management App",
    description: "A collaborative task management application built with Laravel and React, allowing teams to organize and track their work.",
    tags: ["Laravel", "React", "MySQL", "API"],
    imageUrl: "https://placehold.co/600x400/1a202c/c7d2fe?text=Project+Three",
    liveUrl: "#",
    githubUrl: "#",
  },
   {
    title: "Weather Dashboard",
    description: "A sleek weather dashboard that provides real-time weather data for any city, using a third-party weather API.",
    tags: ["React", "API", "CSS Modules"],
    imageUrl: "https://placehold.co/600x400/1a202c/c7d2fe?text=Project+Four",
    liveUrl: "#",
    githubUrl: "#",
  },
];

const Projects = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);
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
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.05, 0.01, 0.9],
      },
    },
  };
  
  return (
    <section id="projects" className="w-full bg-gray-900 text-white py-20 md:py-32 font-sans overflow-hidden">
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
          Featured Projects
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="text-gray-300 text-base md:text-lg mb-12 text-center max-w-2xl mx-auto"
        >
          Here are some of the projects I'm proud of. Each one represents a challenge I was excited to tackle and a story of growth.
        </motion.p>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          onMouseLeave={() => setSelectedIndex(null)}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              layout // This prop enables the magic of animated layout changes
              onClick={() => setSelectedIndex(index === selectedIndex ? null : index)}
              onMouseEnter={() => setSelectedIndex(index)}
              variants={itemVariants}
              transition={{ duration: 0.4, ease: [0.6, 0.05, 0.01, 0.9] }}
              className={`group relative bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg border border-gray-700/50 transition-colors duration-300 hover:shadow-indigo-500/20 hover:border-indigo-500/50 cursor-pointer ${
                selectedIndex === index ? 'lg:col-span-2 z-10' : 'z-0'
              }`}
            >
              <motion.img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-48 object-cover"
                onError={(e) => e.target.src=`https://placehold.co/600x400/111827/FFF?text=Image+Error`}
              />
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="bg-indigo-500/20 text-indigo-300 text-xs font-semibold px-2.5 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <AnimatePresence>
                  {selectedIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: 0.2, duration: 0.3 } }}
                      exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
                      className="mt-4"
                    >
                      <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.description}</p>
                      <div className="flex items-center justify-start space-x-4 mt-auto">
                         <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-gray-300 hover:text-indigo-400 transition-colors duration-300"
                        >
                          <ExternalLink size={18} className="mr-2" /> Live Demo
                        </a>
                         <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-gray-300 hover:text-indigo-400 transition-colors duration-300"
                        >
                          <Github size={18} className="mr-2" /> GitHub
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;