import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { AnimatedText } from '../components/AnimatedText';
import { useUser } from '../context/UserContext';
import { PartyPopper } from 'lucide-react';

export const GreetingPage = () => {
  const [nameInput, setNameInput] = useState('');
  const [error, setError] = useState(false);
  const [showPetNameHint, setShowPetNameHint] = useState(false);
  const navigate = useNavigate();
  const { setUserData } = useUser();

  const CORRECT_NAME = 'ciccino';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (nameInput.toLowerCase() === CORRECT_NAME.toLowerCase()) {
      setUserData({ name: nameInput });
      navigate('/gifts');
    } else {
      setError(true);
      setShowPetNameHint(true);
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-rose-100 to-orange-100 p-4">
        <motion.div
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full"
          animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          <AnimatedText className="text-center mb-8">
            <motion.div
              animate={{ rotate: [0, 10, -10, 10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
            >
              <PartyPopper className="w-16 h-16 mx-auto text-rose-500 mb-4" />
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Oh, it's your birthday! 🎉
            </h1>
            <p className="text-gray-600">Let me know who you are!</p>
          </AnimatedText>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatedText delay={0.2}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter your name
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Your name here..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-rose-500 focus:outline-none transition-colors"
                required
              />
            </AnimatedText>

            {showPetNameHint && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-rose-500 text-sm text-center italic"
              >
                Enter your pet name please baby 💕
              </motion.p>
            )}

            <AnimatedText delay={0.4}>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:from-rose-600 hover:to-pink-600 transition-all transform hover:scale-105"
              >
                Continue
              </button>
            </AnimatedText>
          </form>
        </motion.div>
      </div>
    </PageTransition>
  );
};