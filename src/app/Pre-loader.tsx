"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// A selection of greetings from across India
const greetings = [
  { lang: "Hindi", text: "नमस्ते" },
  { lang: "Bengali", text: "নমস্কার" },
  { lang: "Tamil", text: "வணக்கம்" },
  { lang: "Telugu", text: "నమస్కారం" },
  { lang: "Marathi", text: "नमस्कार" },
  { lang: "Gujarati", text: "નમસ્તે" },
  { lang: "Kannada", text: "ನಮಸ್ಕಾರ" },
  { lang: "Malayalam", text: "നമസ്കാരം" },
  { lang: "Punjabi", text: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ" },
  { lang: "Odia", text: "ନମସ୍କାର" },
  { lang: "Assamese", text: "নমস্কাৰ" },
  { lang: "Urdu", text: "آداب" },
];

const Preloader = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // This interval cycles through the greetings
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % greetings.length);
    }, 250); // Each greeting appears for 0.25 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-center items-center bg-gray-800 text-white font-sans"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="text-center"
        >
          {/* Display the greeting and its language */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-wider">{greetings[index].text}</h1>
          <p className="text-gray-400 mt-2 text-lg">{greetings[index].lang}</p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default Preloader;
