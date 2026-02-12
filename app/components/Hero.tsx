"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center h-screen bg-white">
      <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-60"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4"
      >
        <h1 className="text-5xl font-bold text-green-900 drop-shadow-lg">
          Welcome to San Pablo Colleges
        </h1>

        <p className="mt-4 text-xl text-gray-900">
          Where excellence, vision, and community unite
        </p>

        <div className="mt-6 space-x-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#about"
            className="bg-gold text-white px-6 py-3 font-semibold rounded shadow hover:bg-yellow-500 transition"
          >
            Learn More
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/auth/register"
            className="border border-green-900 text-green-900 px-6 py-3 font-semibold rounded hover:bg-green-900 hover:text-white transition"
          >
            Apply Now
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
