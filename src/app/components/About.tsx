"use client"

import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Download, Code, Palette, Server } from 'lucide-react';

// You can replace these with your actual skills and details
const skills = [
  { name: 'React', icon: <Code size={20} /> },
  { name: 'Next.js', icon: <Code size={20} /> },
  { name: 'Tailwind CSS', icon: <Palette size={20} /> },
  { name: 'Framer Motion', icon: <Palette size={20} /> },
  { name: 'Node.js', icon: <Server size={20} /> },
  { name: 'Laravel', icon: <Server size={20} /> },
  { name: 'UI/UX Design', icon: <Palette size={20} /> },
];

const aboutText = "Hello! I'm a passionate developer and designer with a knack for creating dynamic, user-friendly web applications. With three years of experience, I've honed my skills in front-end and back-end technologies, always striving to write clean, efficient, and scalable code. My goal is to merge aesthetics with functionality to deliver exceptional digital experiences.";

const About = () => {
  const controls = useAnimation();
  const { ref, inView } = useInView({
    threshold: 0.2, // Trigger animation when 20% of the component is in view
    triggerOnce: true, // Only trigger the animation once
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
        delayChildren: 0.1,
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

  const skillItemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.5 }
    }
  };

  const skillsContainerVariants = {
      visible: {
          transition: {
              staggerChildren: 0.1
          }
      }
  };

  return (
    <section id="about" className="w-full bg-gray-900 text-white py-20 md:py-32 font-sans">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
      >
        {/* Left Column - Text Content */}
        <div className="flex flex-col">
          <motion.h2 variants={{itemVariants}} className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            About Me
          </motion.h2>
          <motion.p variants={{itemVariants}} className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed">
            {aboutText}
          </motion.p>

          <motion.h3 variants={{itemVariants}} className="text-2xl font-semibold text-gray-100 mb-4">My Skills</motion.h3>
          <motion.ul variants={skillsContainerVariants} className="grid grid-cols-2 gap-x-6 gap-y-3 mb-10">
            {skills.map((skill) => (
              <motion.li key={skill.name} variants={skillItemVariants} className="flex items-center space-x-3 text-gray-300">
                <span className="text-indigo-400">{skill.icon}</span>
                <span>{skill.name}</span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div variants={{itemVariants}}>
            <motion.a
              href="/resume.pdf" // Link to your resume
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-block px-8 py-4 text-lg font-semibold text-white bg-indigo-600 rounded-lg overflow-hidden cursor-pointer shadow-lg shadow-indigo-600/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            >
              <span className="relative z-10 flex items-center">
                Download CV
                <Download className="ml-2 h-5 w-5 transform transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <motion.div
                className="absolute top-0 left-0 h-full w-full bg-indigo-700"
                style={{ originY: 'bottom' }}
                initial={{ scaleY: 0 }}
                whileHover={{ scaleY: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.a>
          </motion.div>
        </div>

        {/* Right Column - Motion Graphics */}
        <motion.div
            className="hidden md:flex items-center justify-center relative h-96"
            variants={{itemVariants}}
        >
          <motion.div
            className="absolute w-72 h-72 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full opacity-30 blur-2xl"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          />
          <div className="relative w-80 h-80 flex items-center justify-center">
              {/* Central Orb */}
              <motion.div
                className="w-24 h-24 bg-gray-800/80 rounded-full shadow-2xl flex items-center justify-center z-10"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                  <Code size={40} className="text-indigo-300" />
              </motion.div>

              {/* Orbiting Skills Container */}
              <motion.div
                className="absolute w-full h-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              >
              {skills.slice(0, 6).map((skill, index) => {
                  const angle = (index * 2 * Math.PI) / 6; // Angle for each icon
                  const radius = 120; // The radius of the orbit in pixels
                  const containerSize = 320; // w-80 -> 20rem -> 320px
                  const iconSize = 64; // w-16 -> 4rem -> 64px
                  
                  // Calculate position to center the icon on the orbit path
                  // Logic: (container / 2) + radius * cos(angle) - (icon / 2)
                  const x = (containerSize / 2) + radius * Math.cos(angle) - (iconSize / 2);
                  const y = (containerSize / 2) + radius * Math.sin(angle) - (iconSize / 2);

                  return (
                    <div
                      key={skill.name}
                      className="absolute"
                      style={{
                        top: `${y}px`,
                        left: `${x}px`,
                      }}
                    >
                      <div className="w-16 h-16 bg-gray-700/70 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center">
                         <span className="text-indigo-400">{React.cloneElement(skill.icon, { size: 24 })}</span>
                      </div>
                    </div>
                  );
              })}
              </motion.div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default About;

