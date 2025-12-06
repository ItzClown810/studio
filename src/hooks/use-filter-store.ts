import { create } from 'zustand';

type FilterState = {
  isOpen: boolean;
  distance: number;
  ageRange: [number, number];
};

type FilterActions = {
  onOpen: () => void;
  onClose: () => void;
  setDistance: (distance: number) => void;
  setAgeRange: (range: [number, number]) => void;
};

export const useFilterStore = create<FilterState & FilterActions>((set) => ({
  isOpen: false,
  distance: 50,
  ageRange: [18, 40],
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
  setDistance: (distance) => set({ distance }),
  setAgeRange: (range) => set({ ageRange: range }),
}));
