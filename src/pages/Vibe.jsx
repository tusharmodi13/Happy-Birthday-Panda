import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import OverthinkingToggle from '../components/OverthinkingToggle';
import AngryBirdVibe from '../components/AngryBirdVibe';

const Vibe = () => {
  const navigate = useNavigate();

  const moods = [
    'Professional overthinker 📚',
    'Part-time angry bird 😡',
    'Full-time ice cream destroyer 🍦😂',
    'Keep being this chaotic… it suits you 😌✨'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      className="min-h-screen flex flex-col items-center py-16 px-4 md:px-8 relative z-10"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h2 
        className="text-4xl md:text-6xl font-extrabold mb-8 text-center text-[var(--color-panda-charcoal)] drop-shadow-sm"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        The Many Moods of a Panda
      </motion.h2>

      <OverthinkingToggle />

      <motion.div 
        className="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-6 mb-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {moods.map((mood, index) => (
          <motion.div 
            key={index}
            variants={itemVariants}
            whileHover={{ scale: 1.03, y: -5 }}
            className="bg-[var(--color-panda-white)] border-l-8 border-[var(--color-panda-green)] p-6 rounded-3xl shadow-lg flex items-center justify-center text-center text-xl font-bold text-[var(--color-panda-charcoal)] min-h-[140px]"
          >
            {mood}
          </motion.div>
        ))}
      </motion.div>

      {/* Interactive Toys */}
      <AngryBirdVibe />

      {/* Core Memories Gallery */}
      <motion.div 
        className="w-full max-w-4xl flex flex-col items-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h3 className="text-3xl md:text-5xl font-extrabold mb-8 text-center text-[var(--color-panda-charcoal)] bg-white/50 px-8 py-3 rounded-full shadow-sm border border-white">
          Our Favorite Moments
        </h3>
        
        <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div 
              key={idx}
              className="group aspect-square rounded-3xl overflow-hidden shadow-md bg-[#e2e8f0] relative cursor-pointer border-4 border-white"
            >
              {/* Image placeholder: to be replaced with actual <img> tag by user */}
              <div className="absolute inset-0 bg-[var(--color-panda-green)] opacity-10 group-hover:opacity-0 transition-opacity z-10"></div>
              <img 
                src={`https://placehold.co/400x400/2D5A27/FFF?text=Memory+${idx}`} 
                alt={`Core Memory ${idx}`}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.button
        onClick={() => navigate('/truth')}
        className="mt-20 bg-[var(--color-panda-charcoal)] text-[var(--color-panda-white)] px-10 py-5 rounded-full font-bold text-xl shadow-2xl hover:bg-[#333] transition-colors flex items-center gap-3 cursor-pointer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Open the Vault <ArrowRight size={24} />
      </motion.button>

    </motion.div>
  );
};

export default Vibe;
