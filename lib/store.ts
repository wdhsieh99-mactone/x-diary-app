import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DiaryEntry, MoodOption, DEFAULT_MOODS } from '@/types'

interface DiaryStore {
  entries: DiaryEntry[]
  selectedDate: Date | null
  customMoods: MoodOption[]
  darkMode: boolean
  
  // Actions
  addEntry: (entry: DiaryEntry) => void
  updateEntry: (entry: DiaryEntry) => void
  deleteEntry: (id: string) => void
  setEntries: (entries: DiaryEntry[]) => void
  setSelectedDate: (date: Date | null) => void
  addCustomMood: (mood: MoodOption) => void
  toggleDarkMode: () => void
}

export const useDiaryStore = create<DiaryStore>()(
  persist(
    (set) => ({
      entries: [],
      selectedDate: null,
      customMoods: [],
      darkMode: false,
      
      addEntry: (entry) =>
        set((state) => ({
          entries: [entry, ...state.entries],
        })),
      
      updateEntry: (entry) =>
        set((state) => ({
          entries: state.entries.map((e) =>
            e.id === entry.id ? entry : e
          ),
        })),
      
      deleteEntry: (id) =>
        set((state) => ({
          entries: state.entries.filter((e) => e.id !== id),
        })),
      
      setEntries: (entries) => set({ entries }),
      
      setSelectedDate: (date) => set({ selectedDate: date }),
      
      addCustomMood: (mood) =>
        set((state) => ({
          customMoods: [...state.customMoods, mood],
        })),
      
      toggleDarkMode: () =>
        set((state) => ({ darkMode: !state.darkMode })),
    }),
    {
      name: 'x-diary-storage',
      partialize: (state) => ({
        customMoods: state.customMoods,
        darkMode: state.darkMode,
      }),
    }
  )
)

export const getAllMoods = (): MoodOption[] => {
  return [...DEFAULT_MOODS]
}
