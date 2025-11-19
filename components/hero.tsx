"use client";

import { motion } from "framer-motion";
import "./SneakPeak.css"; // For styling

const SneakPeak = () => {
  return (
    <div className="container">
      <motion.h1
        className="text left"
        initial={{ x: "-100vw", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 30,
          damping: 20,
          delay: 0.2,
        }}
      >
        Sneak
      </motion.h1>

      <motion.img
        src="/shoe (2).png" // Replace with the actual path to your image
        alt="Sneaker"
        className="shoe"
        initial={{ scale: 0, opacity: 0, rotate: 0 }}
        animate={{ scale: 1, opacity: 1, rotate: 15 }}
        transition={{
          type: "spring",
          stiffness: 50,
          damping: 15,
          delay: 0.5,
        }}
      />

      <motion.h1
        className="text right"
        initial={{ x: "100vw", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 30,
          damping: 20,
          delay: 0.2,
        }}
      >
        Peak
      </motion.h1>

      {/* End core hero */}
    </div>
  );
};

export default SneakPeak;
