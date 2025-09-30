import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { AnimatedText } from '../components/AnimatedText';
import { FlashCard } from '../components/FlashCard';
import { useUser } from '../context/UserContext';

export const GiftsPage = () => {
  const navigate = useNavigate();
  const { userData } = useUser();

  const gifts = [
    { icon: '🎁', path: '/love-letter' },
    { icon: '🎁', path: '/video-message' },
    { icon: '🎁', path: '/song-lyrics' },
    { icon: '🎁', path: '/coming-soon' },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-rose-100 via-pink-100 to-purple-100 p-4 md:p-8">
        <AnimatedText className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Choose Your Gift{userData.name ? `, ${userData.name}` : ''}! 🎁
          </h1>
          <p className="text-gray-600 text-lg">Pick one to see what's inside...</p>
        </AnimatedText>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl w-full">
          {gifts.map((gift, index) => (
            <AnimatedText key={gift.path} delay={0.1 * index}>
              <FlashCard
                icon={gift.icon}
                title={gift.title}
                onClick={() => navigate(gift.path)}
              />
            </AnimatedText>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};