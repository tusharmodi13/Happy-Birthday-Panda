import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SectionTruth = () => {
  const lines = [
    "Professional overthinker 📚",
    "Part-time angry bird 😡",
    "Full-time ice cream destroyer 🍦😂",
    "Keep being this chaotic… it suits you 😌✨",
    "The one who made me more careless and still somehow manages to take care of everything 😂",
    "You act all mature and sorted while I’m just there like ‘haan theek hai’ 🤡",
    "But I’m really glad I met you… life’s easier (and funnier) with you around 😌✨"
  ];

  const [couponClaimed, setCouponClaimed] = useState(false);

  return (
    <div className="w-full h-full flex flex-col items-center py-12 px-6 relative overflow-y-auto no-scrollbar pb-32">
      
      {/* Sentimental Quotes Sequence */}
      <div className="w-full max-w-md mt-6 mb-12 flex flex-col gap-6">
        {lines.map((line, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className={`bg-white/80 backdrop-blur-md p-5 rounded-[2rem] shadow-sm border-l-8 ${idx % 2 === 0 ? 'border-[#2D5A27] text-left' : 'border-[#1A1A1A] text-right ml-auto'} w-[90%]`}
          >
            <p className="text-lg md:text-xl font-bold text-[#1A1A1A] leading-snug">{line}</p>
          </motion.div>
        ))}
      </div>

      {/* Ice Cream Peace Offering */}
      <motion.div 
        className="w-full max-w-sm flex flex-col items-center mb-10 z-20"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <h3 className="text-2xl md:text-3xl font-black text-[#1A1A1A] mb-8 text-center bg-white/50 backdrop-blur-md px-6 py-2 rounded-full shadow-sm">
          A Peace Offering 🍦
        </h3>
        
        <AnimatePresence mode="wait">
          {!couponClaimed ? (
            <motion.button
              key="claim-btn"
              onClick={() => {
                setCouponClaimed(true);
                if (navigator.vibrate) navigator.vibrate([100, 50, 100]); // Success haptic pattern
              }}
              className="bg-[#2D5A27] text-[#FFFDF5] px-10 py-5 rounded-full font-extrabold text-2xl shadow-[0_8px_15px_rgba(45,90,39,0.3)] hover:shadow-xl active:scale-95 transition-all w-full"
              exit={{ scale: 0, opacity: 0 }}
            >
              Claim Gift 🎁
            </motion.button>
          ) : (
            <motion.div
              key="coupon"
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="bg-gradient-to-br from-[#FFFDF5] to-[#f4f1de] p-8 rounded-[2rem] border-4 border-dashed border-[#2D5A27]/50 shadow-2xl relative overflow-hidden w-full text-center"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#2D5A27]/10 rounded-bl-full pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#2D5A27]/10 rounded-tr-full pointer-events-none"></div>
              
              <h4 className="text-xl font-black text-[#2D5A27] uppercase tracking-widest mb-4 relative z-10">Official Coupon</h4>
              <p className="text-2xl font-bold text-[#1A1A1A] leading-tight mb-6 relative z-10">
                Valid for 1 Unlimited Ice Cream Date.
              </p>
              <div className="bg-[#1A1A1A]/5 rounded-2xl p-4 relative z-10">
                <p className="text-xs font-bold text-[#1A1A1A]/70 uppercase tracking-wider mb-1">Terms & Conditions:</p>
                <p className="text-sm font-bold text-[#1A1A1A]">Non-refundable. Only for the Panda. 🐼</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default SectionTruth;
