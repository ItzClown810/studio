import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type UserState = {
  isPremium: boolean;
  likes: number;
  lastLikeDate: string | null;
  isBoostActive: boolean;
  boostEndTime: string | null;
};

type UserActions = {
  setPremium: (isPremium: boolean) => void;
  useLike: () => void;
  resetLikes: () => void;
  startBoost: () => void;
  checkBoost: () => void;
};

const today = () => new Date().toISOString().split('T')[0];
const BOOST_DURATION_MS = 30 * 60 * 1000; // 30 minutes

export const useUserStore = create<UserState & UserActions>()(
  persist(
    (set, get) => ({
      isPremium: false,
      likes: 0,
      lastLikeDate: null,
      isBoostActive: false,
      boostEndTime: null,

      setPremium: (isPremium) => set({ isPremium }),

      useLike: () => {
        const { isPremium, likes, lastLikeDate, resetLikes } = get();
        if (lastLikeDate !== today()) {
          resetLikes();
        }
        if (isPremium || likes < 40) {
          set((state) => ({
            likes: state.likes + 1,
            lastLikeDate: today(),
          }));
        }
      },

      resetLikes: () => set({ likes: 0, lastLikeDate: today() }),

      startBoost: () => {
        if (get().isPremium && !get().isBoostActive) {
            const endTime = new Date(new Date().getTime() + BOOST_DURATION_MS).toISOString();
            set({ isBoostActive: true, boostEndTime: endTime });
        }
      },
      
      checkBoost: () => {
        const { boostEndTime } = get();
        if (boostEndTime) {
            if (new Date().getTime() > new Date(boostEndTime).getTime()) {
                set({ isBoostActive: false, boostEndTime: null });
            }
        }
      }
    }),
    {
      name: 'user-storage', 
      storage: createJSONStorage(() => localStorage), 
      onRehydrate: (state) => {
        // This is not an ideal way to call an action on rehydration,
        // but it's a common pattern for zustand/persist.
        const userStore = state as (UserState & UserActions) | undefined;
        userStore?.checkBoost();
      }
    }
  )
);

    