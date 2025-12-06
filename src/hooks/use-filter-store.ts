'use client';

import { create } from 'zustand';

type Unit = 'km' | 'mi';
type Gender = 'all' | 'woman' | 'man' | 'non-binary';
type Orientation = 'all' | 'straight' | 'gay' | 'lesbian' | 'bisexual' | 'asexual' | 'pansexual';
type RelationshipGoal = 'long-term' | 'short-term' | 'friendship' | 'casual';

type FilterState = {
  isOpen: boolean;
  distance: number;
  ageRange: [number, number];
  unit: Unit;
  gender: Gender;
  orientation: Orientation;
  relationshipGoals: RelationshipGoal[];
};

type FilterActions = {
  onOpen: () => void;
  onClose: () => void;
  setDistance: (distance: number) => void;
  setAgeRange: (range: [number, number]) => void;
  setUnit: (unit: Unit) => void;
  setGender: (gender: Gender) => void;
  setOrientation: (orientation: Orientation) => void;
  setRelationshipGoals: (goals: RelationshipGoal[]) => void;
};

export const useFilterStore = create<FilterState & FilterActions>((set) => ({
  isOpen: false,
  distance: 50,
  ageRange: [18, 40],
  unit: 'km',
  gender: 'all',
  orientation: 'all',
  relationshipGoals: [],
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
  setDistance: (distance) => set({ distance }),
  setAgeRange: (range) => set({ ageRange: range }),
  setUnit: (unit) => set({ unit }),
  setGender: (gender) => set({ gender }),
  setOrientation: (orientation) => set({ orientation }),
  setRelationshipGoals: (goals) => set({ relationshipGoals: goals }),
}));
