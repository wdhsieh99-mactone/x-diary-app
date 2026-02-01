'use client'

import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import { zhTW } from 'date-fns/locale'
import { DiaryCard } from '@/components/timeline/DiaryCard'
import { getLastYearEntries } from '@/lib/db'
import { DiaryEntry } from '@/types'
import { Calendar, Sparkles } from 'lucide-react'

export function MemoriesView() {
  const [lastYearEntries, setLastYearEntries] = useState<DiaryEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadMemories = async () => {
      setLoading(true)
      const entries = await getLastYearEntries(new Date())
      setLastYearEntries(entries)
      setLoading(false)
    }
    loadMemories()
  }, [])

  const today = new Date()
  const lastYear = today.getFullYear() - 1

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="w-6 h-6" />
          <h2 className="text-xl font-bold">去年今日</h2>
        </div>
        <p className="text-white/80">
          {format(today, 'M月d日', { locale: zhTW })} • {lastYear} 年的今天
        </p>
      </div>

      {/* Content */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin w-8 h-8 border-4 border-x-blue border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-x-gray">載入中...</p>
        </div>
      ) : lastYearEntries.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-x-dark rounded-2xl border border-gray-200 dark:border-gray-700">
          <Calendar className="w-12 h-12 text-x-gray mx-auto mb-4" />
          <p className="text-lg font-medium mb-2">還沒有去年的回憶</p>
          <p className="text-sm text-x-gray">
            繼續寫日記，未來會有更多回憶！
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-x-gray">
            找到 {lastYearEntries.length} 篇去年的日記
          </p>
          {lastYearEntries.map((entry) => (
            <div
              key={entry.id}
              className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-4 border border-purple-200 dark:border-purple-800"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                  🏛️ {lastYear} 年
                </span>
              </div>
              <DiaryCard entry={entry} />
            </div>
          ))}
        </div>
      )}

      {/* Random Memory Suggestion */}
      <div className="bg-x-light-gray dark:bg-gray-800 rounded-2xl p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          💡 建議
        </h3>
        <ul className="space-y-2 text-sm text-x-gray">
          <li>• 寫日記時加入當時的天氣、心情會更有回憶價值</li>
          <li>• 定期回顧過去的日記，感受時間的流逝</li>
          <li>• 設定每年此時提醒自己回顧去年今日</li>
        </ul>
      </div>
    </div>
  )
}
