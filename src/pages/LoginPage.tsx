import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { AnimatedText } from '../components/AnimatedText';
import { Calendar } from 'lucide-react';

export const LoginPage = () => {
  const [dateInput, setDateInput] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const CORRECT_DATE = '2003-10-01';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (dateInput === CORRECT_DATE) {
      navigate('/cake');
    } else {
      setError(true);
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-100 via-pink-100 to-peach-100 p-4">
        <motion.div
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full"
          animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          <AnimatedText className="text-center mb-8">
            <Calendar className="w-16 h-16 mx-auto text-rose-500 mb-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Welcome!
            </h1>
            <p className="text-gray-600">Enter your date of birth to continue</p>
          </AnimatedText>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatedText delay={0.2}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date of Birth
              </label>
              <input
                type="date"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-rose-500 focus:outline-none transition-colors"
                required
              />
            </AnimatedText>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-500 text-sm text-center"
              >
                Oops! That's not the right date. Try again! 🤔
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