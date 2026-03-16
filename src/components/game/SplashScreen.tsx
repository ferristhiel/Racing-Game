import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [name, setName] = useState('');
  const [phase, setPhase] = useState<'title' | 'input'>('title');
  const { setPlayerName, completeIntro } = useGameStore();

  const handleStart = () => setPhase('input');

  const handleConfirm = () => {
    if (name.trim().length < 1) return;
    setPlayerName(name.trim());
    completeIntro();
    onComplete();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <AnimatePresence mode="wait">
        {phase === 'title' && (
          <motion.div
            key="title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={spring}
            className="text-center"
          >
            <motion.h1
              className="text-7xl md:text-9xl font-bold italic tracking-tighter text-primary text-glow-primary"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              PIXEL
            </motion.h1>
            <h2 className="text-5xl md:text-7xl font-bold italic tracking-tighter text-accent text-glow-accent -mt-2">
              RACER
            </h2>
            <motion.p
              className="mt-8 text-muted-foreground uppercase tracking-[0.3em] text-sm"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Press to enter
            </motion.p>
            <button
              onClick={handleStart}
              className="mt-6 racing-button"
            >
              ENTER THE GRID
            </button>
          </motion.div>
        )}

        {phase === 'input' && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={spring}
            className="text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold italic tracking-tighter text-foreground mb-2">
              DRIVER NAME
            </h2>
            <p className="text-muted-foreground mb-8 uppercase tracking-widest text-xs">
              Enter your identity on the grid
            </p>

            <div className="glass-panel p-6 max-w-md mx-auto">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value.toUpperCase())}
                onKeyDown={(e) => e.key === 'Enter' && handleConfirm()}
                maxLength={16}
                placeholder="YOUR NAME"
                autoFocus
                className="w-full bg-transparent border-b-2 border-primary text-center text-3xl font-bold italic tracking-tighter text-foreground outline-none pb-2 placeholder:text-muted-foreground/30 font-mono-data"
              />
              <div className="mt-2 text-right">
                <span className="font-mono-data text-xs text-muted-foreground">{name.length}/16</span>
              </div>
            </div>

            <button
              onClick={handleConfirm}
              disabled={name.trim().length < 1}
              className="mt-8 racing-button disabled:opacity-30 disabled:pointer-events-none"
            >
              CONFIRM
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SplashScreen;
