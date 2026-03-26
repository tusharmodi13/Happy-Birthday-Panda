import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const OverthinkingToggle = () => {
  const [isOn, setIsOn] = useState(true);
  const words = ["?", "!", "What if?", "Wait...", "Is it?", "Hmm...", "But why?"];
  
  const floatingTexts = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    text: words[Math.floor(Math.random() * words.length)],
    left: Math.random() * 80 + 10,
    top: Math.random() * 80 + 10,
    duration: 10 + Math.random() * 5,
    delay: Math.random() * 5,
  }));

  return (
    <div className="relative w-full max-w-3xl bg-[var(--color-panda-white)] rounded-[3rem] p-8 md:p-12 shadow-md border-4 border-[var(--color-panda-green)]/20 mt-4 mb-16 overflow-hidden flex flex-col items-center transition-all z-10 mx-auto">
      
      {/* Background layer for overthinking words */}
      <AnimatePresence>
        {isOn && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            {floatingTexts.map((item) => (
              <motion.div
                key={item.id}
                className="absolute text-[var(--color-panda-charcoal)] font-bold opacity-30 text-xl md:text-3xl"
                style={{ left: `${item.left}%`, top: `${item.top}%` }}
                initial={{ opacity: 0 }}
                animate={{ 
                  x: [0, 50, -50, 0], 
                  y: [0, -50, 50, 0],
                  opacity: [0, 0.4, 0.4, 0.4, 0.4, 0]
                }}
                transition={{ 
                  duration: item.duration, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: item.delay
                }}
              >
                {item.text}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center gap-6 w-full">
        <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--color-panda-charcoal)] text-center">
          Overthinking Mode
        </h3>
        
        {/* Toggle Switch */}
        <div 
          className="w-24 h-12 rounded-full cursor-pointer flex items-center p-1 shadow-inner border-2 border-black/10 transition-colors duration-300"
          style={{ backgroundColor: isOn ? 'var(--color-panda-green)' : '#e2e8f0' }}
          onClick={() => setIsOn(!isOn)}
        >
          <motion.div
            className="w-10 h-10 bg-white rounded-full shadow-[0_2px_5px_rgba(0,0,0,0.2)]"
            layout
            transition={{ type: "spring", stiffness: 700, damping: 30 }}
            animate={{ x: isOn ? 48 : 0 }}
          />
        </div>

        <div className="h-16 flex items-center justify-center mt-4">
          <AnimatePresence mode="wait">
            {!isOn && (
              <motion.div
                key="offMsg"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                className="text-lg md:text-xl font-bold text-[var(--color-panda-green)] bg-[var(--color-panda-cream)] px-6 py-3 rounded-full shadow-sm text-center border-2 border-[var(--color-panda-green)]/10"
              >
                Relax, life's easier with me around 😌
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default OverthinkingToggle;
