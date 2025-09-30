import { motion } from 'framer-motion';
import { FlashCardProps } from '../types';

export const FlashCard = ({ icon, title, onClick }: FlashCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer flex flex-col items-center justify-center gap-4 min-h-[200px] transition-all hover:shadow-2xl"
    >
      <span className="text-6xl">{icon}</span>
      <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
    </motion.div>
  );
};