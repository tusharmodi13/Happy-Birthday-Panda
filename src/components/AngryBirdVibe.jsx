import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AngryBirdVibe = () => {
  const [isAngry, setIsAngry] = useState(false);

  const handleClick = () => {
    if (isAngry) return;
    setIsAngry(true);
    setTimeout(() => {
      setIsAngry(false);
    }, 3500); 
  };

  return (
    <div className="relative w-full flex justify-center mb-16 z-20">
      
      <motion.div
        animate={isAngry ? { x: [-15, 15, -15, 15, -10, 10, -5, 5, 0] } : {}}
        transition={{ duration: 0.5 }}
      >
        <motion.button
          onClick={handleClick}
          className="bg-[#d32f2f] text-white px-8 py-5 rounded-full font-extrabold text-xl shadow-xl hover:bg-[#b71c1c] transition-colors cursor-pointer border-4 border-transparent hover:border-red-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Panda is Angry! (Don't Click)
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {isAngry && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center pointer-events-none">
            {/* Screen overlay dim */}
            <motion.div 
              className="absolute inset-0 bg-red-900/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: [0, 2.5, 2], rotate: [0, 15, -10, 0] }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="text-[12rem] md:text-[16rem] drop-shadow-2xl z-10"
            >
              😡
            </motion.div>

            <motion.div 
              initial={{ y: 100, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="absolute bottom-20 bg-[var(--color-panda-white)] border-4 border-[#d32f2f] rounded-full px-8 py-4 sm:px-12 sm:py-6 shadow-2xl z-20 mx-4 max-w-xl text-center"
            >
              <p className="text-xl sm:text-2xl font-black text-[var(--color-panda-charcoal)] leading-tight">
                Go eat an ice cream, you're not you when you're hungry! 🍦
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default AngryBirdVibe;
