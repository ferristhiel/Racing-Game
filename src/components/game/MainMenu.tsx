import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import GameScene from './GameScene';
import { Trophy, Car, Settings, Gauge, Star, Wallet } from 'lucide-react';

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

interface MainMenuProps {
  onNavigate: (screen: string) => void;
}

const MenuButton = ({
  icon: Icon,
  label,
  sublabel,
  onClick,
  variant = 'default',
  delay = 0,
}: {
  icon: typeof Car;
  label: string;
  sublabel: string;
  onClick: () => void;
  variant?: 'default' | 'accent' | 'ghost';
  delay?: number;
}) => (
  <motion.button
    initial={{ opacity: 0, x: -60 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ ...spring, delay }}
    onClick={onClick}
    className={`w-full glass-panel p-5 flex items-center gap-4 text-left group cursor-pointer transition-all duration-200 hover:border-primary/50 ${
      variant === 'accent' ? 'border-accent/30' : ''
    }`}
    whileHover={{ x: 8 }}
    whileTap={{ scale: 0.98 }}
  >
    <div className={`w-12 h-12 rounded-md flex items-center justify-center ${
      variant === 'accent' ? 'bg-accent/20 text-accent' : 'bg-primary/20 text-primary'
    }`}>
      <Icon size={24} />
    </div>
    <div>
      <span className="block text-lg font-bold uppercase tracking-wider text-foreground">{label}</span>
      <span className="block text-xs text-muted-foreground uppercase tracking-widest">{sublabel}</span>
    </div>
  </motion.button>
);

const MainMenu = ({ onNavigate }: MainMenuProps) => {
  const { playerName, credits, reputation, currentCarId, garage } = useGameStore();
  const currentCar = garage.find(c => c.id === currentCarId);

  return (
    <div className="fixed inset-0 bg-background">
      {/* 3D Background */}
      <div className="absolute inset-0">
        <GameScene carColor={currentCar?.color} />
      </div>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />

      {/* UI Layer */}
      <div className="fixed inset-0 pointer-events-none p-6 md:p-10 flex flex-col justify-between">
        {/* Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
          className="flex justify-between items-start pointer-events-auto"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold italic tracking-tighter text-primary text-glow-primary">
              PIXEL RACER
            </h1>
            <p className="text-muted-foreground uppercase tracking-[0.3em] text-xs mt-1">
              Welcome to the grid, <span className="text-foreground font-bold">{playerName}</span>
            </p>
          </div>

          <div className="flex gap-4">
            <div className="glass-panel px-4 py-2 flex items-center gap-2">
              <Wallet size={16} className="text-primary" />
              <span className="font-mono-data text-sm font-bold text-foreground">{credits.toLocaleString()}</span>
              <span className="text-xs text-muted-foreground">CR</span>
            </div>
            <div className="glass-panel px-4 py-2 flex items-center gap-2">
              <Star size={16} className="text-accent" />
              <span className="font-mono-data text-sm font-bold text-foreground">{reputation}</span>
              <span className="text-xs text-muted-foreground">REP</span>
            </div>
          </div>
        </motion.div>

        {/* Menu Buttons - Left Side */}
        <div className="flex flex-col gap-3 max-w-sm pointer-events-auto mb-8">
          <MenuButton
            icon={Car}
            label="FREE RIDE"
            sublabel="No pressure, just speed"
            onClick={() => onNavigate('freeride')}
            delay={0.1}
          />
          <MenuButton
            icon={Trophy}
            label="CAREER"
            sublabel="Rise through the ranks"
            onClick={() => onNavigate('career')}
            variant="accent"
            delay={0.2}
          />
          <MenuButton
            icon={Gauge}
            label="GARAGE"
            sublabel={currentCar?.name || 'Select your ride'}
            onClick={() => onNavigate('garage')}
            delay={0.3}
          />
          <MenuButton
            icon={Settings}
            label="SETTINGS"
            sublabel="Tune your experience"
            onClick={() => onNavigate('settings')}
            delay={0.4}
          />
        </div>
      </div>
    </div>
  );
};

export default MainMenu;
