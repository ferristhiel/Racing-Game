import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { ArrowLeft, Star, Lock, Trophy, MapPin } from 'lucide-react';

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

const CareerScreen = ({ onBack }: { onBack: () => void }) => {
  const { teams, currentTeamId, reputation, tracks, joinTeam } = useGameStore();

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
        className="w-full max-w-3xl grid md:grid-cols-2 gap-6"
      >
        {/* Teams */}
        <div className="glass-panel p-6">
          <h2 className="text-2xl font-bold italic tracking-tighter text-foreground mb-1">TEAMS</h2>
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
            Reputation: <span className="text-accent font-mono-data">{reputation}</span>
          </p>
          <div className="space-y-2">
            {teams.map(team => {
              const canJoin = reputation >= team.minReputation;
              const isCurrent = currentTeamId === team.id;
              return (
                <motion.div
                  key={team.id}
                  className={`glass-panel p-3 flex items-center gap-3 transition-colors ${
                    isCurrent ? 'border-primary/60' : !canJoin ? 'opacity-50' : ''
                  }`}
                  whileHover={canJoin ? { x: 4 } : {}}
                >
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: team.color }} />
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-sm uppercase tracking-wider text-foreground">{team.name}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={10} className={i < team.rating ? 'text-accent fill-accent' : 'text-muted'} />
                      ))}
                      <span className="text-xs text-muted-foreground ml-2">×{team.prizeMultiplier} prize</span>
                    </div>
                  </div>
                  {isCurrent ? (
                    <span className="text-xs text-primary font-bold uppercase">Joined</span>
                  ) : canJoin ? (
                    <button onClick={() => joinTeam(team.id)} className="text-xs racing-button py-1 px-3">
                      JOIN
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Lock size={12} />
                      <span className="font-mono-data text-xs">{team.minReputation} REP</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Tracks */}
        <div className="glass-panel p-6">
          <h2 className="text-2xl font-bold italic tracking-tighter text-foreground mb-1">TRACKS</h2>
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">Select a circuit</p>
          <div className="space-y-2">
            {tracks.map(track => (
              <motion.div
                key={track.id}
                className={`glass-panel p-3 flex items-center gap-3 ${!track.unlocked ? 'opacity-40' : ''}`}
                whileHover={track.unlocked ? { x: 4 } : {}}
              >
                <MapPin size={16} className="text-primary" />
                <div className="flex-1">
                  <span className="font-bold text-sm uppercase tracking-wider text-foreground">{track.name}</span>
                  <div className="flex items-center gap-1 mt-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className={`w-2 h-2 rounded-full ${i < track.difficulty ? 'bg-accent' : 'bg-muted'}`} />
                    ))}
                    <span className="text-xs text-muted-foreground ml-2 capitalize">{track.environment}</span>
                  </div>
                </div>
                {track.unlocked ? (
                  <button className="text-xs racing-button-accent py-1 px-3">RACE</button>
                ) : (
                  <Lock size={14} className="text-muted-foreground" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CareerScreen;
