import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { AnimatedText } from '../components/AnimatedText';
import { ArrowLeft, Music } from 'lucide-react';
import { LyricCard } from '../types';

export const SongLyricsPage = () => {
  const navigate = useNavigate();
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const lyrics: LyricCard[] = [
    {
      id: 1,
      front: 'In the morning light',
      back: 'I think of you',
    },
    {
      id: 2,
      front: 'Every moment shared',
      back: 'Feels brand new',
    },
    {
      id: 3,
      front: 'Through the highs and lows',
      back: 'You are there',
    },
    {
      id: 4,
      front: 'In my heart always',
      back: 'Beyond compare',
    },
    {
      id: 5,
      front: 'Like a gentle breeze',
      back: 'You calm my soul',
    },
    {
      id: 6,
      front: 'With you beside me',
      back: 'I feel whole',
    },
    {
      id: 7,
      front: 'Every laugh we share',
      back: 'Every tear we cry',
    },
    {
      id: 8,
      front: 'Makes our love stronger',
      back: 'As time goes by',
    },
    {
      id: 9,
      front: 'Hand in hand together',
      back: 'Side by side',
    },
    {
      id: 10,
      front: 'Forever grateful',
      back: 'For this ride',
    },
    {
      id: 11,
      front: 'You are my sunshine',
      back: 'My guiding star',
    },
    {
      id: 12,
      front: 'No matter the distance',
      back: 'Never too far 🎵',
    },
  ];

  const handleCardClick = (id: number) => {
    setFlippedCards((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => navigate('/gifts')}
            className="flex items-center gap-2 text-rose-600 hover:text-rose-700 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Gifts
          </button>

          <AnimatedText className="text-center mb-12">
            <Music className="w-16 h-16 mx-auto text-rose-500 mb-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Our Song 🎶
            </h1>
            <p className="text-gray-600">Click each card to reveal the lyrics</p>
          </AnimatedText>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {lyrics.map((lyric, index) => (
              <AnimatedText key={lyric.id} delay={0.05 * index}>
                <motion.div
                  className="h-40 cursor-pointer perspective-1000"
                  onClick={() => handleCardClick(lyric.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="relative w-full h-full transition-transform duration-500 transform-style-3d"
                    animate={{ rotateY: flippedCards.has(lyric.id) ? 180 : 0 }}
                  >
                    <div className="absolute w-full h-full backface-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl shadow-lg flex items-center justify-center p-4">
                        <p className="text-white text-center font-medium">
                          {lyric.front}
                        </p>
                      </div>
                    </div>

                    <div
                      className="absolute w-full h-full backface-hidden"
                      style={{ transform: 'rotateY(180deg)' }}
                    >
                      <div className="w-full h-full bg-gradient-to-br from-purple-400 to-indigo-500 rounded-xl shadow-lg flex items-center justify-center p-4">
                        <p className="text-white text-center font-medium">
                          {lyric.back}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatedText>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};