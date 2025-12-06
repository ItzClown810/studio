'use client';

import { create } from 'zustand';

type Unit = 'km' | 'mi';

type FilterState = {
  isOpen: boolean;
  distance: number;
  ageRange: [number, number];
  unit: Unit;
};

type FilterActions = {
  onOpen: () => void;
  onClose: () => void;
  setDistance: (distance: number) => void;
  setAgeRange: (range: [number, number]) => void;
  setUnit: (unit: Unit) => void;
};

export const useFilterStore = create<FilterState & FilterActions>((set) => ({
  isOpen: false,
  distance: 50,
  ageRange: [18, 40],
  unit: 'km',
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
  setDistance: (distance) => set({ distance }),
  setAgeRange: (range) => set({ ageRange: range }),
  setUnit: (unit) => set({ unit }),
}));
