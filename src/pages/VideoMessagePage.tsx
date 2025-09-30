import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { AnimatedText } from '../components/AnimatedText';
import { ArrowLeft, Video, AlertCircle } from 'lucide-react';

export const VideoMessagePage = () => {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-rose-100 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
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
            className="bg-white rounded-2xl shadow-2xl p-8 md:p-12"
          >
            <AnimatedText className="text-center mb-8">
              <Video className="w-16 h-16 mx-auto text-rose-500 mb-4" />
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                Video Message
              </h1>
              <p className="text-gray-600">A special message just for you</p>
            </AnimatedText>

            <AnimatedText delay={0.2}>
              <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden shadow-lg">
                <video
                  controls
                  autoPlay
                  className="w-full h-full"
                  poster="/assets/video-poster.jpg"
                >
                  <source src="/assets/birthday-video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </AnimatedText>

            <AnimatedText delay={0.4}>
          
            </AnimatedText>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};