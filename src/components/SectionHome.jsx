import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SectionHome = () => {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft());
  
  // Tap-to-Pop state
  const initialThoughts = [
    { id: 1, text: '?', left: 10, top: 15, delay: 0 },
    { id: 2, text: '!', left: 80, top: 20, delay: 1 },
    { id: 3, text: 'What if?', left: 20, top: 65, delay: 0.5 },
    { id: 4, text: 'Wait...', left: 70, top: 75, delay: 1.5 },
    { id: 5, text: 'Hmm...', left: 50, top: 10, delay: 2 },
    { id: 6, text: 'But why?', left: 30, top: 80, delay: 0.8 },
    { id: 7, text: '?!', left: 85, top: 50, delay: 1.2 },
  ];
  
  const [thoughts, setThoughts] = useState(initialThoughts);

  const handlePop = (id) => {
    setThoughts(prev => prev.filter(t => t.id !== id));
    if (navigator.vibrate) navigator.vibrate(50); // Small haptic pop
  };

  function calculateTimeLeft() {
    let year = new Date().getFullYear();
    let target = new Date(`March 30, ${year} 00:00:00`);
    const now = new Date();
    if (now > target) {
      target = new Date(`March 30, ${year + 1} 00:00:00`);
    }
    const difference = target - now;
    if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 relative">
      <AnimatePresence>
        {thoughts.map((t) => (
          <motion.div
            key={t.id}
            onClick={() => handlePop(t.id)}
            className="absolute text-4xl md:text-5xl font-black text-[#1A1A1A] opacity-50 cursor-pointer select-none touch-manipulation z-20"
            style={{ left: `${t.left}%`, top: `${t.top}%` }}
            initial={{ scale: 0 }}
            animate={{ 
              scale: 1, 
              y: [0, -20, 0],
              x: [0, 10, -10, 0]
            }}
            exit={{ scale: 0, opacity: 0, transition: { duration: 0.2 } }}
            transition={{ 
              y: { repeat: Infinity, duration: 4, ease: "easeInOut", delay: t.delay },
              x: { repeat: Infinity, duration: 5, ease: "easeInOut", delay: t.delay }
            }}
            whileTap={{ scale: 1.5 }}
          >
            {t.text}
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.div 
        className="text-[8rem] md:text-[12rem] drop-shadow-2xl z-10 pointer-events-none mb-4"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
      >
        🐼
      </motion.div>

      <motion.h2 
        className="text-4xl md:text-6xl font-black text-center mb-10 text-[#1A1A1A] tracking-tight z-10 drop-shadow-sm leading-tight"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        Happy Birthday Panda
      </motion.h2>

      <motion.div 
        className="flex gap-3 md:gap-5 text-center bg-white/50 backdrop-blur-md p-6 rounded-[2.5rem] shadow-lg border-2 border-white/60 z-10 w-full max-w-sm justify-between"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div key={unit} className="flex flex-col items-center justify-center flex-1">
            <span className="text-3xl md:text-4xl font-black text-[#2D5A27]">{value.toString().padStart(2, '0')}</span>
            <span className="text-[0.65rem] md:text-sm font-bold uppercase tracking-widest text-[#1A1A1A] opacity-70 mt-1">{unit}</span>
          </div>
        ))}
      </motion.div>
      
      {thoughts.length > 0 ? (
        <p className="absolute bottom-[20%] text-sm font-bold text-[#1A1A1A] opacity-50 z-10 animate-pulse text-center pointer-events-none bg-white/50 px-4 py-1 rounded-full shadow-sm">
          Tap the floating thoughts to pop them!
        </p>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="absolute bottom-[20%] text-lg md:text-xl font-extrabold text-[#2D5A27] bg-[#FFFDF5]/90 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border-2 border-[#2D5A27]/20 text-center z-10 max-w-[90%]"
        >
          Relax, life's easier with me around 😌
        </motion.div>
      )}
    </div>
  );
};

export default SectionHome;
