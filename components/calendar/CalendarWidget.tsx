'use client'

import { useState, useEffect } from 'react'
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns'
import { zhTW } from 'date-fns/locale'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useDiaryStore } from '@/lib/store'
import { getEntriesByMonth } from '@/lib/db'
import { DiaryEntry } from '@/types'

export function CalendarWidget() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [entryCounts, setEntryCounts] = useState<Map<string, number>>(new Map())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedEntries, setSelectedEntries] = useState<DiaryEntry[]>([])
  const setSelectedDateStore = useDiaryStore((state) => state.setSelectedDate)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // Load entry counts for current month
  useEffect(() => {
    const loadCounts = async () => {
      const counts = await getEntriesByMonth(year, month)
      setEntryCounts(counts)
    }
    loadCounts()
  }, [year, month])

  // Load entries for selected date
  useEffect(() => {
    const loadEntries = async () => {
      if (selectedDate) {
        const entries = await getEntriesByDate(selectedDate)
        setSelectedEntries(entries)
        setSelectedDateStore(selectedDate)
      }
    }
    loadEntries()
  }, [selectedDate, setSelectedDateStore])

  // Generate calendar days
  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 })
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 })

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd })

  const weekDays = ['日', '一', '二', '三', '四', '五', '六']

  const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1))
  const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1))

  const handleDayClick = (date: Date) => {
    if (isSameMonth(date, currentDate)) {
      setSelectedDate(isSameDay(date, selectedDate) ? null : date)
    }
  }

  return (
    <div className="bg-white dark:bg-x-dark rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={handlePrevMonth}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-bold">
          {format(currentDate, 'yyyy 年 M 月', { locale: zhTW })}
        </h2>
        <button
          onClick={handleNextMonth}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Week Days */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-medium text-x-gray py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const key = `${year}-${month}-${day.getDate()}`
          const count = entryCounts.get(key) || 0
          const isCurrentMonth = isSameMonth(day, currentDate)
          const isToday = isSameDay(day, new Date())
          const isSelected = selectedDate && isSameDay(day, selectedDate)

          return (
            <button
              key={day.toISOString()}
              onClick={() => handleDayClick(day)}
              className={`
                relative aspect-square flex items-center justify-center text-sm rounded-lg transition-colors
                ${isCurrentMonth ? '' : 'text-x-gray'}
                ${isToday ? 'font-bold ring-2 ring-x-blue' : ''}
                ${isSelected ? 'bg-x-blue text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}
              `}
            >
              {day.getDate()}
              {count > 0 && isCurrentMonth && (
                <span className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-x-blue'}`} />
              )}
            </button>
          )
        })}
      </div>

      {/* Selected Date Entries */}
      {selectedDate && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <h3 className="font-medium mb-2">
            {format(selectedDate, 'M月d日', { locale: zhTW })} 的日記
          </h3>
          {selectedEntries.length === 0 ? (
            <p className="text-sm text-x-gray">沒有日記</p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {selectedEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="text-sm p-2 bg-gray-50 dark:bg-gray-800 rounded-lg truncate"
                >
                  {entry.mood && <span className="mr-1">{entry.mood.emoji}</span>}
                  {entry.content.slice(0, 50)}...
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
