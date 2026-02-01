export interface DiaryEntry {
  id: string
  content: string
  mood: MoodOption | null
  images: string[]
  createdAt: Date
  updatedAt: Date
}

export interface MoodOption {
  id: string
  label: string
  emoji: string
  color: string
}

export const DEFAULT_MOODS: MoodOption[] = [
  { id: 'happy', label: '開心', emoji: '😊', color: 'bg-yellow-100' },
  { id: 'calm', label: '平靜', emoji: '😌', color: 'bg-blue-100' },
  { id: 'sad', label: '憂鬱', emoji: '😢', color: 'bg-gray-100' },
  { id: 'anxious', label: '焦慮', emoji: '😰', color: 'bg-purple-100' },
  { id: 'angry', label: '憤怒', emoji: '😠', color: 'bg-red-100' },
  { id: 'surprised', label: '驚訝', emoji: '😲', color: 'bg-orange-100' },
  { id: 'neutral', label: '一般', emoji: '😐', color: 'bg-gray-100' },
]

export interface CalendarDay {
  date: Date
  isCurrentMonth: boolean
  isToday: boolean
  entries: DiaryEntry[]
}
