import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CarConfig {
  id: string;
  name: string;
  price: number;
  color: string;
  stats: {
    speed: number;
    handling: number;
    acceleration: number;
    braking: number;
  };
  tuning: {
    engine: number;
    tires: number;
    aero: number;
    gearbox: number;
  };
}

export interface Team {
  id: string;
  name: string;
  rating: number; // 1-5
  minReputation: number;
  prizeMultiplier: number;
  color: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: number;
}

export interface Track {
  id: string;
  name: string;
  difficulty: number; // 1-5
  environment: string;
  unlocked: boolean;
}

interface GameState {
  // Profile
  playerName: string;
  hasCompletedIntro: boolean;

  // Economy
  credits: number;
  reputation: number;

  // Vehicles
  currentCarId: string;
  garage: CarConfig[];

  // Teams
  currentTeamId: string | null;
  teams: Team[];

  // Progress
  achievements: Achievement[];
  racesCompleted: number;
  racesWon: number;

  // Tracks
  tracks: Track[];

  // Settings
  settings: {
    musicVolume: number;
    sfxVolume: number;
    engineVolume: number;
    graphicsQuality: 'low' | 'medium' | 'high';
    cameraMode: 'third' | 'first';
    steeringSensitivity: number;
  };

  // Actions
  setPlayerName: (name: string) => void;
  completeIntro: () => void;
  addCredits: (amount: number) => void;
  spendCredits: (amount: number) => boolean;
  addReputation: (amount: number) => void;
  buyCar: (car: CarConfig) => boolean;
  selectCar: (carId: string) => void;
  tuneCar: (carId: string, part: keyof CarConfig['tuning'], cost: number) => boolean;
  joinTeam: (teamId: string) => boolean;
  unlockAchievement: (id: string) => void;
  completeRace: (position: number, prize: number) => void;
  updateSettings: (settings: Partial<GameState['settings']>) => void;
}

const DEFAULT_CAR: CarConfig = {
  id: 'starter',
  name: 'BOLT MK1',
  price: 0,
  color: '#00F2FF',
  stats: { speed: 4, handling: 5, acceleration: 5, braking: 4 },
  tuning: { engine: 0, tires: 0, aero: 0, gearbox: 0 },
};

const DEFAULT_TEAMS: Team[] = [
  { id: 'rookie', name: 'GRID RUNNERS', rating: 1, minReputation: 0, prizeMultiplier: 1, color: '#4ade80' },
  { id: 'mid1', name: 'APEX DYNAMICS', rating: 2, minReputation: 100, prizeMultiplier: 1.5, color: '#f59e0b' },
  { id: 'mid2', name: 'VELOCITY CORE', rating: 3, minReputation: 300, prizeMultiplier: 2, color: '#8b5cf6' },
  { id: 'pro', name: 'PHANTOM RACING', rating: 4, minReputation: 600, prizeMultiplier: 3, color: '#ef4444' },
  { id: 'elite', name: 'ZENITH MOTORSPORT', rating: 5, minReputation: 1000, prizeMultiplier: 5, color: '#00F2FF' },
];

const DEFAULT_TRACKS: Track[] = [
  { id: 'city', name: 'NEON DISTRICT', difficulty: 1, environment: 'city', unlocked: true },
  { id: 'desert', name: 'DUST VALLEY', difficulty: 2, environment: 'desert', unlocked: true },
  { id: 'mountain', name: 'ALPINE EDGE', difficulty: 3, environment: 'mountain', unlocked: false },
  { id: 'night', name: 'MIDNIGHT STRIP', difficulty: 4, environment: 'night', unlocked: false },
  { id: 'circuit', name: 'GRAND PRIX ARENA', difficulty: 5, environment: 'circuit', unlocked: false },
];

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  { id: 'first_race', title: 'FIRST GRID', description: 'Complete your first race', unlocked: false },
  { id: 'first_win', title: 'TASTE OF VICTORY', description: 'Win your first race', unlocked: false },
  { id: 'buy_car', title: 'NEW WHEELS', description: 'Buy your first car', unlocked: false },
  { id: 'first_tune', title: 'CORE UPGRADE', description: 'Tune a car for the first time', unlocked: false },
  { id: 'join_team', title: 'TEAM PLAYER', description: 'Join a racing team', unlocked: false },
  { id: 'ten_races', title: 'VETERAN', description: 'Complete 10 races', unlocked: false },
  { id: 'top_team', title: 'ELITE STATUS', description: 'Join a 5-star team', unlocked: false },
  { id: 'all_tracks', title: 'WORLD TOUR', description: 'Unlock all tracks', unlocked: false },
  { id: 'clean_race', title: 'CLEAN SWEEP', description: 'Finish a race without damage', unlocked: false },
  { id: 'rich', title: 'MILLIONAIRE', description: 'Accumulate 100,000 credits', unlocked: false },
];

const SHOP_CARS: CarConfig[] = [
  { id: 'viper', name: 'VIPER X', price: 8000, color: '#FF4D00', stats: { speed: 6, handling: 5, acceleration: 7, braking: 5 }, tuning: { engine: 0, tires: 0, aero: 0, gearbox: 0 } },
  { id: 'phantom', name: 'PHANTOM GT', price: 15000, color: '#8b5cf6', stats: { speed: 8, handling: 6, acceleration: 6, braking: 7 }, tuning: { engine: 0, tires: 0, aero: 0, gearbox: 0 } },
  { id: 'zenith', name: 'ZENITH RS', price: 30000, color: '#ef4444', stats: { speed: 9, handling: 8, acceleration: 8, braking: 8 }, tuning: { engine: 0, tires: 0, aero: 0, gearbox: 0 } },
  { id: 'nova', name: 'NOVA PULSE', price: 50000, color: '#f59e0b', stats: { speed: 10, handling: 9, acceleration: 9, braking: 9 }, tuning: { engine: 0, tires: 0, aero: 0, gearbox: 0 } },
];

export { SHOP_CARS };

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      playerName: '',
      hasCompletedIntro: false,
      credits: 5000,
      reputation: 0,
      currentCarId: 'starter',
      garage: [DEFAULT_CAR],
      currentTeamId: null,
      teams: DEFAULT_TEAMS,
      achievements: DEFAULT_ACHIEVEMENTS,
      racesCompleted: 0,
      racesWon: 0,
      tracks: DEFAULT_TRACKS,
      settings: {
        musicVolume: 70,
        sfxVolume: 80,
        engineVolume: 60,
        graphicsQuality: 'high',
        cameraMode: 'third',
        steeringSensitivity: 50,
      },

      setPlayerName: (name) => set({ playerName: name }),
      completeIntro: () => set({ hasCompletedIntro: true }),

      addCredits: (amount) => {
        const newCredits = get().credits + amount;
        set({ credits: newCredits });
        if (newCredits >= 100000) get().unlockAchievement('rich');
      },

      spendCredits: (amount) => {
        if (get().credits >= amount) {
          set({ credits: get().credits - amount });
          return true;
        }
        return false;
      },

      addReputation: (amount) => set({ reputation: get().reputation + amount }),

      buyCar: (car) => {
        const state = get();
        if (state.credits >= car.price && !state.garage.find(c => c.id === car.id)) {
          set({
            credits: state.credits - car.price,
            garage: [...state.garage, car],
          });
          if (state.garage.length === 1) state.unlockAchievement('buy_car');
          return true;
        }
        return false;
      },

      selectCar: (carId) => set({ currentCarId: carId }),

      tuneCar: (carId, part, cost) => {
        const state = get();
        if (state.credits < cost) return false;
        const garage = state.garage.map(car => {
          if (car.id === carId && car.tuning[part] < 10) {
            state.unlockAchievement('first_tune');
            return { ...car, tuning: { ...car.tuning, [part]: car.tuning[part] + 1 } };
          }
          return car;
        });
        set({ garage, credits: state.credits - cost });
        return true;
      },

      joinTeam: (teamId) => {
        const state = get();
        const team = state.teams.find(t => t.id === teamId);
        if (team && state.reputation >= team.minReputation) {
          set({ currentTeamId: teamId });
          state.unlockAchievement('join_team');
          if (team.rating === 5) state.unlockAchievement('top_team');
          return true;
        }
        return false;
      },

      unlockAchievement: (id) => {
        set({
          achievements: get().achievements.map(a =>
            a.id === id && !a.unlocked ? { ...a, unlocked: true, unlockedAt: Date.now() } : a
          ),
        });
      },

      completeRace: (position, prize) => {
        const state = get();
        const newCompleted = state.racesCompleted + 1;
        const newWon = position === 1 ? state.racesWon + 1 : state.racesWon;
        const repGain = Math.max(0, (6 - position) * 10);

        set({
          racesCompleted: newCompleted,
          racesWon: newWon,
          credits: state.credits + prize,
          reputation: state.reputation + repGain,
        });

        state.unlockAchievement('first_race');
        if (position === 1) state.unlockAchievement('first_win');
        if (newCompleted >= 10) state.unlockAchievement('ten_races');
      },

      updateSettings: (newSettings) =>
        set({ settings: { ...get().settings, ...newSettings } }),
    }),
    { name: 'pixel-racer-save' }
  )
);
