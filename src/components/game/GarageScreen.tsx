import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore, SHOP_CARS, type CarConfig } from '@/store/gameStore';
import GameScene from './GameScene';
import { ArrowLeft, ShoppingCart, Wrench, Check } from 'lucide-react';

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

const StatBar = ({ label, value, max = 10 }: { label: string; value: number; max?: number }) => (
  <div className="flex items-center gap-3">
    <span className="text-xs uppercase tracking-widest text-muted-foreground w-24">{label}</span>
    <div className="flex gap-1 flex-1">
      {Array.from({ length: max }).map((_, i) => (
        <div
          key={i}
          className={`h-3 flex-1 rounded-sm transition-colors ${
            i < value ? 'bg-primary' : 'bg-muted'
          }`}
        />
      ))}
    </div>
    <span className="font-mono-data text-xs text-foreground w-6 text-right">{value}</span>
  </div>
);

interface GarageScreenProps {
  onBack: () => void;
}

const GarageScreen = ({ onBack }: GarageScreenProps) => {
  const { garage, currentCarId, credits, selectCar, buyCar } = useGameStore();
  const [tab, setTab] = useState<'garage' | 'shop'>('garage');
  const [selectedCar, setSelectedCar] = useState<CarConfig>(
    garage.find(c => c.id === currentCarId) || garage[0]
  );

  const isOwned = garage.some(c => c.id === selectedCar.id);
  const isSelected = currentCarId === selectedCar.id;

  const handleBuy = () => {
    if (buyCar(selectedCar)) {
      setTab('garage');
    }
  };

  const carList = tab === 'garage' ? garage : SHOP_CARS.filter(c => !garage.some(g => g.id === c.id));

  return (
    <div className="fixed inset-0 bg-background">
      <div className="absolute inset-0">
        <GameScene carColor={selectedCar.color} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-l from-background via-background/80 to-transparent" />

      <div className="fixed inset-0 pointer-events-none p-6 md:p-10 flex">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-6 left-6 glass-panel p-3 pointer-events-auto cursor-pointer"
          onClick={onBack}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={20} className="text-foreground" />
        </motion.button>

        {/* Right Panel */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={spring}
          className="ml-auto w-full max-w-md pointer-events-auto flex flex-col"
        >
          {/* Tabs */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setTab('garage')}
              className={`flex-1 py-2 font-bold uppercase tracking-wider text-sm transition-colors rounded-sm ${
                tab === 'garage' ? 'bg-primary text-primary-foreground' : 'glass-panel text-muted-foreground'
              }`}
            >
              <Wrench size={14} className="inline mr-2" />
              Garage
            </button>
            <button
              onClick={() => setTab('shop')}
              className={`flex-1 py-2 font-bold uppercase tracking-wider text-sm transition-colors rounded-sm ${
                tab === 'shop' ? 'bg-accent text-accent-foreground' : 'glass-panel text-muted-foreground'
              }`}
            >
              <ShoppingCart size={14} className="inline mr-2" />
              Shop
            </button>
          </div>

          {/* Car List */}
          <div className="flex-1 overflow-y-auto space-y-2 mb-4 max-h-48">
            {carList.map(car => (
              <motion.button
                key={car.id}
                onClick={() => setSelectedCar(car)}
                className={`w-full glass-panel p-3 flex items-center justify-between text-left transition-colors ${
                  selectedCar.id === car.id ? 'border-primary/60' : ''
                }`}
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: car.color }} />
                  <span className="font-bold uppercase tracking-wider text-sm text-foreground">{car.name}</span>
                </div>
                {tab === 'shop' ? (
                  <span className="font-mono-data text-xs text-accent">{car.price.toLocaleString()} CR</span>
                ) : currentCarId === car.id ? (
                  <Check size={14} className="text-primary" />
                ) : null}
              </motion.button>
            ))}
            {carList.length === 0 && (
              <p className="text-center text-muted-foreground text-sm py-8">
                {tab === 'shop' ? 'All cars purchased!' : 'No cars in garage'}
              </p>
            )}
          </div>

          {/* Selected Car Details */}
          <div className="glass-panel p-5 space-y-3">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold italic tracking-tighter text-foreground">{selectedCar.name}</h3>
                {tab === 'shop' && (
                  <span className="font-mono-data text-accent text-sm">{selectedCar.price.toLocaleString()} CR</span>
                )}
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-border" style={{ backgroundColor: selectedCar.color }} />
            </div>

            <StatBar label="Speed" value={selectedCar.stats.speed} />
            <StatBar label="Handling" value={selectedCar.stats.handling} />
            <StatBar label="Accel" value={selectedCar.stats.acceleration} />
            <StatBar label="Braking" value={selectedCar.stats.braking} />

            <div className="pt-3">
              {isOwned && !isSelected && (
                <button onClick={() => selectCar(selectedCar.id)} className="w-full racing-button">
                  SELECT
                </button>
              )}
              {isOwned && isSelected && (
                <button disabled className="w-full racing-button opacity-50 cursor-default">
                  EQUIPPED
                </button>
              )}
              {!isOwned && (
                <button
                  onClick={handleBuy}
                  disabled={credits < selectedCar.price}
                  className="w-full racing-button-accent disabled:opacity-30 disabled:pointer-events-none"
                >
                  BUY — {selectedCar.price.toLocaleString()} CR
                </button>
              )}
            </div>

            {!isOwned && credits < selectedCar.price && (
              <p className="text-center text-xs text-destructive uppercase tracking-widest">
                Insufficient credits ({credits.toLocaleString()} / {selectedCar.price.toLocaleString()})
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GarageScreen;
