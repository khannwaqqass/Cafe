import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Coffee } from 'lucide-react';

export const Hero = ({ data }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-900/20 to-amber-950/80 z-10" />
        <img
          src={data.image}
          alt="Coffee"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4">
        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <Coffee className="w-20 h-20 text-amber-100" strokeWidth={1.5} />
        </motion.div>

        {/* Title with Masked Reveal */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-7xl md:text-9xl font-bold text-amber-50 tracking-tight"
            style={{
              textShadow: '2px 2px 20px rgba(0,0,0,0.3)'
            }}
          >
            {data.title}
          </motion.h1>
        </div>

        {/* Subtitle */}
        <div className="overflow-hidden mb-12">
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-2xl md:text-3xl text-amber-100 font-light italic"
          >
            {data.subtitle}
          </motion.p>
        </div>

        {/* CTA */}
        <motion.button
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.95 }}
          className="px-12 py-5 bg-amber-600 hover:bg-amber-700 text-white text-lg font-semibold rounded-full transition-colors shadow-2xl"
          onClick={() => {
            document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Explore Menu
        </motion.button>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-amber-100 rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-amber-100 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};
