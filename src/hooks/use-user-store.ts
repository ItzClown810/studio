import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type UserState = {
  isPremium: boolean;
  likes: number;
  lastLikeDate: string | null;
};

type UserActions = {
  setPremium: (isPremium: boolean) => void;
  useLike: () => void;
  resetLikes: () => void;
};

const today = () => new Date().toISOString().split('T')[0];

export const useUserStore = create<UserState & UserActions>()(
  persist(
    (set, get) => ({
      isPremium: false,
      likes: 0,
      lastLikeDate: null,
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
    }),
    {
      name: 'user-storage', 
      storage: createJSONStorage(() => localStorage), 
    }
  )
);

    