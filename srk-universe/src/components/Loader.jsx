
import { motion } from "framer-motion";
import "../styles/Loader.css";

export default function Loader() {
  return (
    <motion.div
      className="loader-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="loader-content">

        <motion.div
          className="loader-crown"
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1 }}
        >
          ♛
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          SRK <span>UNIVERSE</span>
        </motion.h1>

        <p>THE LEGACY. THE KING. THE CINEMA.</p>

        <div className="loader-track">
          <motion.div
            className="loader-progress"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
          />
        </div>

        <span className="loader-credit">
          CREATED BY RAYAN KHAN
        </span>

      </div>
    </motion.div>
  );
}
