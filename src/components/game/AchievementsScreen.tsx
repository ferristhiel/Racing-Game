import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { ArrowLeft, Trophy, Lock } from 'lucide-react';

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

const AchievementsScreen = ({ onBack }: { onBack: () => void }) => {
  const { achievements } = useGameStore();
  const unlocked = achievements.filter(a => a.unlocked).length;

  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center p-6">
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute top-6 left-6 glass-panel p-3 cursor-pointer z-10"
        onClick={onBack}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowLeft size={20} className="text-foreground" />
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring}
        className="glass-panel p-8 w-full max-w-lg"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold italic tracking-tighter text-foreground">ACHIEVEMENTS</h2>
          <span className="font-mono-data text-sm text-primary">{unlocked}/{achievements.length}</span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-muted rounded-full mb-6 overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(unlocked / achievements.length) * 100}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto">
          {achievements.map(a => (
            <div
              key={a.id}
              className={`glass-panel p-3 flex items-center gap-3 ${!a.unlocked ? 'opacity-40' : ''}`}
            >
              {a.unlocked ? (
                <Trophy size={18} className="text-accent" />
              ) : (
                <Lock size={18} className="text-muted-foreground" />
              )}
              <div>
                <span className="font-bold text-sm uppercase tracking-wider text-foreground">{a.title}</span>
                <p className="text-xs text-muted-foreground">{a.description}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AchievementsScreen;
