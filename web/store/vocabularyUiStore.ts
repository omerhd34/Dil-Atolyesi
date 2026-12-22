"use client";

import { create } from "zustand";
import type { VocabularyLevel } from "@/data/vocabulary";

type VocabularyUiState = {
  selectedLevel: VocabularyLevel;
  setSelectedLevel: (level: VocabularyLevel) => void;
  searchShowLocked: boolean;
  searchLevels: VocabularyLevel[];
  setSearchLevels: (levels: VocabularyLevel[]) => void;
  setSearchShowLocked: (value: boolean) => void;
};

export const useVocabularyUiStore = create<VocabularyUiState>((set) => ({
  selectedLevel: "A1",
  setSelectedLevel: (level) => set({ selectedLevel: level }),
  searchShowLocked: true,
  searchLevels: [],
  setSearchLevels: (levels) => set({ searchLevels: levels }),
  setSearchShowLocked: (value) => set({ searchShowLocked: value }),
}));
