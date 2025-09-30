import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { AnimatedText } from '../components/AnimatedText';
import { ArrowLeft, Gift, Sparkles } from 'lucide-react';

export const ComingSoonPage = () => {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-orange-100 to-pink-100 p-4 md:p-8 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <button
            onClick={() => navigate('/gifts')}
            className="flex items-center gap-2 text-rose-600 hover:text-rose-700 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Gifts
          </button>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-2xl p-8 md:p-16 text-center relative overflow-hidden"
          >
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute top-8 right-8 opacity-20"
            >
              <Sparkles className="w-24 h-24 text-yellow-400" />
            </motion.div>

            <motion.div
              animate={{
                rotate: [0, -360],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute bottom-8 left-8 opacity-20"
            >
              <Sparkles className="w-20 h-20 text-pink-400" />
            </motion.div>

            <AnimatedText>
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Gift className="w-24 h-24 mx-auto text-rose-500 mb-6" />
              </motion.div>
            </AnimatedText>

            <AnimatedText delay={0.2}>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Special Surprise! 🎁
              </h1>
            </AnimatedText>

            <AnimatedText delay={0.4}>
              <p className="text-2xl md:text-3xl text-gray-700 mb-4">
                Visit campus to know more
              </p>
            </AnimatedText>

            <AnimatedText delay={0.6}>
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-6xl mt-8"
              >
                😉
              </motion.div>
            </AnimatedText>

            <AnimatedText delay={0.8}>
              <p className="text-gray-600 mt-8 text-lg">
                Something is waiting for you...
              </p>
            </AnimatedText>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};