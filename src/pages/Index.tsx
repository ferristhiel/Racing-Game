import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import SplashScreen from '@/components/game/SplashScreen';
import MainMenu from '@/components/game/MainMenu';
import GarageScreen from '@/components/game/GarageScreen';
import SettingsScreen from '@/components/game/SettingsScreen';
import CareerScreen from '@/components/game/CareerScreen';
import AchievementsScreen from '@/components/game/AchievementsScreen';

type Screen = 'splash' | 'menu' | 'freeride' | 'career' | 'garage' | 'settings' | 'achievements';

const Index = () => {
  const { hasCompletedIntro } = useGameStore();
  const [screen, setScreen] = useState<Screen>(hasCompletedIntro ? 'menu' : 'splash');

  return (
    <div className="h-svh overflow-hidden bg-background">
      {screen === 'splash' && <SplashScreen onComplete={() => setScreen('menu')} />}
      {screen === 'menu' && <MainMenu onNavigate={(s) => setScreen(s as Screen)} />}
      {screen === 'garage' && <GarageScreen onBack={() => setScreen('menu')} />}
      {screen === 'settings' && <SettingsScreen onBack={() => setScreen('menu')} />}
      {screen === 'career' && <CareerScreen onBack={() => setScreen('menu')} />}
      {screen === 'achievements' && <AchievementsScreen onBack={() => setScreen('menu')} />}
    </div>
  );
};

export default Index;
