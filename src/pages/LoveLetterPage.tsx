import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { AnimatedText } from '../components/AnimatedText';
import { useUser } from '../context/UserContext';
import { ArrowLeft, Heart } from 'lucide-react';

export const LoveLetterPage = () => {
  const navigate = useNavigate();
  const { userData } = useUser();

  const letterContent = `My Dearest ${userData.name || 'Love'},

Happy Birthday to the boy I can't stop thinking about (and honestly, don’t even want to).
the most irritating, most adorable, most kissable human.
You drive me crazy.
Like actually insane.
And yet somehow, I crave every second of it — your nonsense, your shyness, your random deep thoughts, and that look you give me when you're pretending not to blush.
It’s criminal, honestly, how good you look when you're flustered.
You have this unfair talent of making me feel like the only girl in the world with just one stupid smile — and then making me want to smack you the next minute with your ridiculous jokes.
But even then… I’d still rather be in your arms than anywhere else.
You are my safe space, my chaos partner, my constant craving.
I can't lie — sometimes I really do just want to skip the talking and kiss that stupidly cute face of yours. And maybe your neck. And maybe your— Okay, stopping. It’s your birthday. I’ll behave… a little. 😏
I love how we’re serious and silly all at once. How I can be soft with you one moment and wild the next. How even when we fight, I still want you — in all the moods, all the versions.
You make me feel like I don’t have to hold anything back. And god, that’s rare. That’s real.
So here’s to you — the boy who makes me melt, laugh, scream, blush, and feel completely loved.
I hope you have a great birthday and this year gives you everything you dream of and if it doesn’t, I’ll still be right here. Kissing you through it.
Happy Birthday my ciccino.
Now stop reading and come get your real gift 😉

With all my love,
Yours ❤️

P.S. - batao yaar fir kab pregnant ho rhe ho push karne help kar dungi🫃🏻`;

  const paragraphs = letterContent.split('\n\n');

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={() => navigate('/gifts')}
            className="flex items-center gap-2 text-rose-600 hover:text-rose-700 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Gifts
          </button>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-100 rounded-full -mr-16 -mt-16 opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-pink-100 rounded-full -ml-12 -mb-12 opacity-50"></div>

            <div className="relative z-10">
              <AnimatedText className="text-center mb-8">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Heart className="w-16 h-16 mx-auto text-rose-500 fill-rose-500 mb-4" />
                </motion.div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                  A Love Letter
                </h1>
              </AnimatedText>

              <div className="space-y-6 text-gray-700 leading-relaxed">
                {paragraphs.map((paragraph, index) => (
                  <AnimatedText key={index} delay={0.1 * index}>
                    <p className="whitespace-pre-line">{paragraph}</p>
                  </AnimatedText>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};