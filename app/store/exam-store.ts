import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ExamGroup = 'science' | 'commerce' | 'arts';

interface ExamStore {
  selectedGroup: ExamGroup,
  examDates: Record<ExamGroup, string>,
  setSelectedGroup: (group: ExamGroup) => void
}

export const useExamStore = create<ExamStore>()(
  persist(
    (set) => ({
      // default to science
      selectedGroup: 'science',
      examDates: {
        science: new Date('2026-04-10T09:00:00').toISOString(),
        arts: new Date('2026-04-03T09:00:00').toISOString(),
        commerce: new Date('2026-03-27T09:00:00').toISOString()
      },
      setSelectedGroup: (group) => set({ selectedGroup: group })
    }),
    {
      // localstorage key
      name: 'zerohour-storage'
    }
  )
)