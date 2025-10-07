"use client"
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, MoveRight, Mail, X } from 'lucide-react';

// Contact Modal Component
const ContactModal = ( {onClose} ) => {
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.75
    },
    visible: { 
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 250, damping: 25, delay: 0.1 }
    },
    exit: {
      opacity: 0,
      scale: 0.75,
      transition: { duration: 0.15, ease: "easeIn" }
    }
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      onClick={onClose}
    >
      <motion.div
        className="bg-gray-800 rounded-2xl shadow-2xl p-8 w-full max-w-lg relative text-white"
        variants={{modalVariants}}
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
          <X size={24} />
        </button>
        <h2 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Contact Us</h2>
        <p className="text-gray-400 mb-6">Let's build something amazing together.</p>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-300 mb-2">Full Name</label>
            <input type="text" id="name" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" placeholder="John Doe" />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-300 mb-2">Email Address</label>
            <input type="email" id="email" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" placeholder="john.doe@example.com" />
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-gray-300 mb-2">Message</label>
            <textarea id="message" rows="4" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" placeholder="Your message..."></textarea>
          </div>
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg shadow-indigo-600/30">
            Send Message
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};


// You can replace these with your actual details
const name = "Shdow";
const role = "Creative Developer & UI/UX Designer";
const statement = "I build beautiful, responsive, and engaging web experiences that users love. My passion lies at the intersection of design and technology.";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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

  const stretchVariants = {
    rest: { scaleX: 1, originX: 0.5 },
    hover: {
      scaleX: 1.05,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 15,
        duration: 0.5,
      },
    },
  };

  return (
    <section className="relative w-full h-screen bg-gray-900 text-white overflow-hidden font-sans">
      {/* Background Gradient Animation */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full"
        style={{
          background: 'linear-gradient(270deg, #1a237e, #4a148c, #004d40)',
          backgroundSize: '600% 600%',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-60" />
      
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center h-full max-w-7xl mx-auto px-8">
        {/* Left Column - Text Content */}
        <motion.div
            className="text-center md:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.p variants={{itemVariants}} className="text-lg md:text-xl text-indigo-300 mb-4 font-light">
                Hi, I'm {name}
            </motion.p>
            <motion.h1 variants={{itemVariants}} className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
                {role}
            </motion.h1>
            <motion.p variants={{itemVariants}} className="text-base md:text-lg text-gray-300 max-w-xl mx-auto md:mx-0 mb-10">
                {statement}
            </motion.p>
            <motion.div variants={{itemVariants}} className="flex justify-center md:justify-start">
                <motion.button
                onClick={() => setIsModalOpen(true)}
                className="group relative inline-block px-8 py-4 text-lg font-semibold text-white bg-indigo-600 rounded-lg overflow-hidden cursor-pointer shadow-lg shadow-indigo-600/30"
                variants={{stretchVariants}}
                whileHover="hover"
                initial="rest"
                >
                <span className="relative z-10 flex items-center">
                    Contact Us
                    <Mail className="ml-2 h-5 w-5 transform transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <motion.div 
                    className="absolute top-0 left-0 h-full w-full bg-indigo-700"
                    style={{ originY: 'bottom' }}
                    initial={{ scaleY: 0 }}
                    whileHover={{ scaleY: 1 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
                </motion.button>
            </motion.div>
        </motion.div>

        {/* Right Column - Image Area */}
        <motion.div 
            className="hidden md:flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8, ease: 'easeOut' }}
        >
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                <motion.div 
                    className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full opacity-60 blur-2xl"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                />
                <div className="absolute inset-0 p-1.5 bg-gray-800/80 rounded-full shadow-2xl">
                    <div className="w-full h-full rounded-full overflow-hidden">
                        <img 
                            src="https://placehold.co/400x400/111827/FFF?text=YOU"
                            alt="Profile"
                            className="w-full h-full object-cover"
                            onError={(e) => e.target.src='https://placehold.co/400x400/111827/FFF?text=Error'}
                        />
                    </div>
                </div>
            </div>
        </motion.div>
      </div>

       {/* Scroll Down Indicator */}
       <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 10 }}
        transition={{
          delay: 2,
          duration: 1.5,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
      >
        <ArrowDown className="h-6 w-6 text-gray-400" />
      </motion.div>

      <AnimatePresence>
        {isModalOpen && <ContactModal onClose={() => setIsModalOpen(false)} />}
      </AnimatePresence>
    </section>
  );
};

export default Hero;



