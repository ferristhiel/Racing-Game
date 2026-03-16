import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { ArrowLeft, Volume2, Monitor, Gamepad2, Camera } from 'lucide-react';

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

const SliderSetting = ({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) => (
  <div className="flex items-center gap-4">
    <span className="text-sm uppercase tracking-widest text-muted-foreground w-40">{label}</span>
    <input
      type="range"
      min={0}
      max={100}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="flex-1 accent-primary h-1 bg-muted rounded-full appearance-none cursor-pointer"
    />
    <span className="font-mono-data text-xs text-foreground w-8 text-right">{value}</span>
  </div>
);

const SettingsScreen = ({ onBack }: { onBack: () => void }) => {
  const { settings, updateSettings } = useGameStore();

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
        className="glass-panel p-8 w-full max-w-lg space-y-8"
      >
        <h2 className="text-3xl font-bold italic tracking-tighter text-foreground">SETTINGS</h2>

        {/* Audio */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Volume2 size={16} className="text-primary" />
            <span className="text-sm font-bold uppercase tracking-wider text-foreground">Audio</span>
          </div>
          <div className="space-y-3">
            <SliderSetting label="Music" value={settings.musicVolume} onChange={(v) => updateSettings({ musicVolume: v })} />
            <SliderSetting label="SFX" value={settings.sfxVolume} onChange={(v) => updateSettings({ sfxVolume: v })} />
            <SliderSetting label="Engine" value={settings.engineVolume} onChange={(v) => updateSettings({ engineVolume: v })} />
          </div>
        </div>

        {/* Graphics */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Monitor size={16} className="text-primary" />
            <span className="text-sm font-bold uppercase tracking-wider text-foreground">Graphics</span>
          </div>
          <div className="flex gap-2">
            {(['low', 'medium', 'high'] as const).map(q => (
              <button
                key={q}
                onClick={() => updateSettings({ graphicsQuality: q })}
                className={`flex-1 py-2 text-sm font-bold uppercase tracking-wider rounded-sm transition-colors ${
                  settings.graphicsQuality === q ? 'bg-primary text-primary-foreground' : 'glass-panel text-muted-foreground'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Gamepad2 size={16} className="text-primary" />
            <span className="text-sm font-bold uppercase tracking-wider text-foreground">Controls</span>
          </div>
          <SliderSetting label="Sensitivity" value={settings.steeringSensitivity} onChange={(v) => updateSettings({ steeringSensitivity: v })} />
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            {[['W/S', 'Throttle/Brake'], ['A/D', 'Steer'], ['SPACE', 'Handbrake'], ['C', 'Camera']].map(([key, action]) => (
              <div key={key} className="glass-panel p-2 flex justify-between">
                <span className="font-mono-data text-primary">{key}</span>
                <span className="text-muted-foreground uppercase">{action}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Camera */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Camera size={16} className="text-primary" />
            <span className="text-sm font-bold uppercase tracking-wider text-foreground">Camera</span>
          </div>
          <div className="flex gap-2">
            {([['third', '3RD PERSON'], ['first', 'COCKPIT']] as const).map(([mode, label]) => (
              <button
                key={mode}
                onClick={() => updateSettings({ cameraMode: mode })}
                className={`flex-1 py-2 text-sm font-bold uppercase tracking-wider rounded-sm transition-colors ${
                  settings.cameraMode === mode ? 'bg-primary text-primary-foreground' : 'glass-panel text-muted-foreground'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SettingsScreen;
