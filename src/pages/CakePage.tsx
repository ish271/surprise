import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { PageTransition } from '../components/PageTransition';
import { AnimatedText } from '../components/AnimatedText';
import { Cake } from 'lucide-react';

export const CakePage = () => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const navigate = useNavigate();

  const handleBlowCandle = () => {
    setCandlesLit(false);
    setShowConfetti(true);

    setTimeout(() => {
      navigate('/greeting');
    }, 3000);
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-rose-100 p-4 relative">
        {showConfetti && (
          <Confetti
            width={window.innerWidth}
            height={window.innerHeight}
            recycle={false}
            numberOfPieces={500}
          />
        )}

        <AnimatedText className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Make a Wish! ✨
          </h1>
        </AnimatedText>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mb-12"
        >
          <Cake className="w-48 h-48 md:w-64 md:h-64 text-pink-500" strokeWidth={1} />

          {candlesLit && (
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute top-8 left-1/2 transform -translate-x-1/2"
            >
              <div className="flex gap-4">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="relative"
                    animate={{ opacity: [1, 0.7, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                  >
                    <div className="w-2 h-8 bg-gradient-to-t from-orange-400 to-yellow-300 rounded-full"></div>
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-400 rounded-full blur-sm"></div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>

        {candlesLit ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBlowCandle}
            className="px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xl font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            Blow Candles 🎂
          </motion.button>
        ) : (
          <motion.p
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-2xl md:text-3xl font-bold text-gray-800"
          >
            Happy Birthday! 🎉
          </motion.p>
        )}
      </div>
    </PageTransition>
  );
};