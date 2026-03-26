import { useState } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';

const SectionVibe = () => {
  // Tinder Cards State
  const initialCards = [1, 2, 3, 4, 5, 6].map(id => ({
    id,
    src: `https://placehold.co/400x500/2D5A27/FFF?text=Memory+${id}`,
  }));
  const [cards, setCards] = useState(initialCards);

  const handleDragEnd = (event, info, id) => {
    const threshold = 100;
    if (info.offset.x > threshold || info.offset.x < -threshold) {
      setCards(prev => prev.filter(c => c.id !== id));
      if (navigator.vibrate) navigator.vibrate(50);
    }
  };

  // Angry Bird State
  const [isAngry, setIsAngry] = useState(false);
  const controls = useAnimation();

  const handleAngryClick = () => {
    if (isAngry) return;
    setIsAngry(true);
    if (navigator.vibrate) navigator.vibrate(200);
    
    // Screen shake
    controls.start({
      x: [-15, 15, -15, 15, -10, 10, -5, 5, 0],
      transition: { duration: 0.5 }
    });

    setTimeout(() => {
      setIsAngry(false);
    }, 2000);
  };

  return (
    <motion.div animate={controls} className="w-full h-full flex flex-col items-center justify-between p-6 relative py-12">
      
      {/* Tinder Cards Section */}
      <div className="flex-1 w-full flex flex-col items-center justify-center mt-4">
        <h2 className="text-3xl md:text-5xl font-black text-[#1A1A1A] mb-8 z-10 drop-shadow-sm text-center bg-white/50 backdrop-blur-md px-6 py-2 rounded-full border border-white/50">
          Core Memories
        </h2>
        
        <div className="relative w-full max-w-sm aspect-[4/5] flex items-center justify-center">
          {cards.length === 0 && (
            <p className="text-xl font-bold text-[#1A1A1A]/50 bg-white/50 px-6 py-2 rounded-full">All memories swiped! 📸</p>
          )}
          <AnimatePresence>
            {cards.map((card, index) => {
              const isTop = index === cards.length - 1;
              return (
                <motion.div
                  key={card.id}
                  className="absolute w-full h-full bg-white rounded-[2rem] shadow-xl overflow-hidden border-8 border-white cursor-grab active:cursor-grabbing"
                  style={{ zIndex: index }}
                  drag={isTop ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(e, info) => isTop && handleDragEnd(e, info, card.id)}
                  initial={{ scale: 0.8, y: 50, opacity: 0 }}
                  animate={{ 
                    scale: isTop ? 1 : 1 - (cards.length - 1 - index) * 0.05,
                    y: isTop ? 0 : (cards.length - 1 - index) * -20,
                    opacity: 1
                  }}
                  exit={{ x: 300, opacity: 0, transition: { duration: 0.2 } }}
                  whileTap={isTop ? { scale: 1.05 } : {}}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <img src={card.src} alt={`Memory ${card.id}`} className="w-full h-full object-cover pointer-events-none" />
                  {isTop && (
                    <div className="absolute bottom-6 left-0 w-full flex justify-center pointer-events-none">
                      <p className="bg-[#1A1A1A]/70 text-[#FFFDF5] px-6 py-3 rounded-full text-base font-bold backdrop-blur-md shadow-lg flex items-center gap-2">
                        Swipe Memory ➡️
                      </p>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Angry Bird Button */}
      <div className="w-full flex justify-center mb-8 relative z-20 mt-10">
        <motion.button
          onClick={handleAngryClick}
          className="bg-[#d32f2f] text-white px-8 py-5 rounded-[2rem] font-extrabold text-xl shadow-[0_10px_20px_rgba(211,47,47,0.3)] hover:bg-[#b71c1c] hover:shadow-[0_15px_30px_rgba(211,47,47,0.4)] transition-all cursor-pointer border-4 border-red-400/30 active:scale-95 w-full max-w-sm"
          whileTap={{ scale: 0.95 }}
        >
          Panda is Angry! 😡
        </motion.button>
      </div>

      <AnimatePresence>
        {isAngry && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center pointer-events-none">
            <motion.div 
              className="absolute inset-0 bg-red-900/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 2.5, 2], rotate: [0, -15, 15, 0] }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="text-[12rem] md:text-[16rem] drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10"
            >
              😡
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
};

export default SectionVibe;
