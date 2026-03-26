import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionHome from './components/SectionHome';
import SectionVibe from './components/SectionVibe';
import SectionTruth from './components/SectionTruth';

const BambooBackground = () => {
  const [leaves, setLeaves] = useState([]);
  useEffect(() => {
    setLeaves(Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10,
      size: 20 + Math.random() * 30
    })));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#FFFDF5]">
      {leaves.map(leaf => (
        <motion.div
          key={leaf.id}
          className="absolute text-[#2D5A27] opacity-20"
          style={{ left: `${leaf.x}%`, fontSize: leaf.size }}
          initial={{ top: '-10%', rotate: 0 }}
          animate={{ top: '110%', rotate: 360, x: [0, Math.random() * 100 - 50, 0] }}
          transition={{ duration: leaf.duration, delay: leaf.delay, repeat: Infinity, ease: "linear" }}
        >
          🍃
        </motion.div>
      ))}
    </div>
  );
};

const MagicEntry = ({ onEnter }) => {
  return (
    <div className="fixed inset-0 bg-[#FFFDF5] z-50 flex flex-col items-center justify-center p-6 text-center">
      <motion.p className="text-xl font-bold uppercase tracking-widest text-[#2D5A27] mb-4">
        Incoming...
      </motion.p>
      <motion.h1 
        className="text-4xl md:text-5xl font-black text-[#1A1A1A] mb-16 drop-shadow-sm"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        Special Message for Panda 🐼
      </motion.h1>
      <motion.button
        onClick={onEnter}
        className="bg-[#2D5A27] text-[#FFFDF5] px-10 py-6 rounded-[2rem] font-bold text-2xl shadow-xl hover:shadow-2xl transition-all cursor-pointer flex items-center justify-center gap-3 w-full max-w-sm"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Enter the Forest ✨
      </motion.button>
    </div>
  );
};

function App() {
  const [entered, setEntered] = useState(false);
  const audioRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const handleEnter = () => {
    setEntered(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(e => console.log("Audio autoplay failed", e));
    }
  };

  const handleNextMood = () => {
    if (scrollContainerRef.current) {
      const currentScroll = scrollContainerRef.current.scrollTop;
      const viewHeight = window.innerHeight;
      
      const newScroll = currentScroll + viewHeight;
      scrollContainerRef.current.scrollTo({
        top: newScroll,
        behavior: 'smooth'
      });
      
      // If we scroll past the last section, we can optionally loop or hide the button.
      // But for a simple birthday site, allowing it to try to scroll is harmless.
    }
  };

  return (
    <>
      <audio ref={audioRef} loop src="/music/birthday-banger.mp3" />
      <BambooBackground />
      {!entered ? (
        <MagicEntry onEnter={handleEnter} />
      ) : (
        <div 
          ref={scrollContainerRef}
          className="relative z-10 w-full h-[100dvh] overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth no-scrollbar"
        >
          <div className="snap-start w-full h-[100dvh] relative overflow-hidden flex flex-col">
             <SectionHome />
          </div>
          <div className="snap-start w-full h-[100dvh] relative overflow-hidden flex flex-col">
             <SectionVibe />
          </div>
          <div className="snap-start w-full h-[100dvh] relative overflow-hidden flex flex-col">
             <SectionTruth />
          </div>

          <motion.button
            onClick={handleNextMood}
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ delay: 1, type: "spring" }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#2D5A27] text-[#FFFDF5] shadow-[0_10px_30px_rgba(0,0,0,0.3)] px-8 py-4 rounded-[2rem] font-black text-lg flex items-center gap-2 z-50 hover:bg-[#1f421b] border-2 border-green-900/20 active:scale-95 transition-transform"
            style={{ 
              boxShadow: 'inset 0 4px 6px rgba(255,255,255,0.1), 0 10px 20px rgba(0,0,0,0.2)' 
            }}
          >
            Next Mood ➡️
          </motion.button>
        </div>
      )}
    </>
  );
}

export default App;
