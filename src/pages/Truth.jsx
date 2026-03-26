import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';

const Truth = () => {
  const navigate = useNavigate();

  const statements = [
    'The one who made me more careless and still somehow manages to take care of everything 😂',
    'You act all mature and sorted while I’m just there like "haan theek hai" 🤡',
    'But I’m really glad I met you… life’s easier (and funnier) with you around 😌✨'
  ];

  return (
    <motion.div 
      className="min-h-screen flex flex-col items-center justify-center py-20 px-6 relative z-10"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6 }}
    >
      <div className="w-full max-w-4xl bg-[var(--color-panda-white)] rounded-[3rem] p-8 md:p-16 shadow-2xl relative border-[6px] border-[var(--color-panda-cream)]">
        
        {/* Soft Panda Ear Design */}
        <div className="absolute -top-10 left-10 md:left-20 w-24 h-24 md:w-32 md:h-32 bg-[var(--color-panda-charcoal)] rounded-full shadow-lg z-[-1] animate-bounce-slow" style={{animationDuration: '4s'}}></div>
        <div className="absolute -top-10 right-10 md:right-20 w-24 h-24 md:w-32 md:h-32 bg-[var(--color-panda-charcoal)] rounded-full shadow-lg z-[-1] animate-bounce-slow" style={{animationDuration: '4.5s', animationDelay: '1s'}}></div>
        
        <div className="flex flex-col gap-12 text-center md:text-left">
          {statements.map((text, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (index * 0.6), duration: 1, ease: "easeOut" }}
              className={`text-2xl md:text-4xl font-bold leading-relaxed text-[var(--color-panda-charcoal)] ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}
            >
              <span className="bg-[var(--color-panda-cream)]/80 inline-block px-4 py-2 rounded-2xl shadow-sm">
                "{text}"
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        className="mt-16 flex flex-col items-center gap-4 text-[var(--color-panda-charcoal)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
      >
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <Heart fill="#2D5A27" size={48} className="text-[var(--color-panda-green)] drop-shadow-md" />
        </motion.div>
        
        <button
          onClick={() => navigate('/')}
          className="text-lg bg-white/50 px-6 py-3 rounded-full uppercase tracking-widest font-black opacity-80 hover:opacity-100 hover:bg-white transition-all mt-6 cursor-pointer shadow-sm"
        >
          Back to the Start
        </button>
      </motion.div>
    </motion.div>
  );
};

export default Truth;
