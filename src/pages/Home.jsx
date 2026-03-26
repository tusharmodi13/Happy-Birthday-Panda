import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft());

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
    <motion.div 
      className="min-h-screen flex flex-col items-center justify-center p-4 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-40 rounded-full blur-3xl pointer-events-none"></div>

      <motion.div 
        className="text-[10rem] md:text-[14rem] mb-2 drop-shadow-2xl"
        animate={{ y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
      >
        🐼
      </motion.div>

      <motion.h1 
        className="text-5xl md:text-7xl font-extrabold text-center mb-8 text-[var(--color-panda-charcoal)] tracking-tight drop-shadow-sm px-4"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Happy Birthday Panda
      </motion.h1>

      <motion.div 
        className="w-full max-w-lg flex justify-around mb-12 bg-white/60 backdrop-blur-md p-6 md:p-8 rounded-[2.5rem] shadow-xl border-4 border-white/50"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div key={unit} className="flex flex-col items-center">
            <span className="text-4xl md:text-5xl font-black text-[var(--color-panda-green)]">{value.toString().padStart(2, '0')}</span>
            <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-gray-500 mt-2">{unit}</span>
          </div>
        ))}
      </motion.div>

      <motion.button
        onClick={() => navigate('/vibe')}
        className="bg-[var(--color-panda-charcoal)] text-[var(--color-panda-white)] px-10 py-5 rounded-full font-bold text-xl shadow-2xl hover:bg-[#333] transition-colors flex items-center gap-3 cursor-pointer z-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Explore the Forest <ArrowRight size={24} />
      </motion.button>
    </motion.div>
  );
};
export default Home;
