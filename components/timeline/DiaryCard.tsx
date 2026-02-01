'use client'

import { useState } from 'react'
import { DiaryEntry } from '@/types'
import { formatRelativeTime, formatDate } from '@/lib/utils'
import { useDiaryStore } from '@/lib/store'
import { deleteDiaryEntry } from '@/lib/db'
import { MoreHorizontal, Trash2, Image as ImageIcon } from 'lucide-react'

interface DiaryCardProps {
  entry: DiaryEntry
}

export function DiaryCard({ entry }: DiaryCardProps) {
  const [showMenu, setShowMenu] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const deleteEntry = useDiaryStore((state) => state.deleteEntry)

  const handleDelete = async () => {
    if (confirm('確定要刪除這篇日記嗎？')) {
      await deleteDiaryEntry(entry.id)
      deleteEntry(entry.id)
    }
    setShowMenu(false)
  }

  const shouldTruncate = entry.content.length > 200

  return (
    <div className="bg-white dark:bg-x-dark rounded-2xl border border-gray-200 dark:border-gray-700 p-4 hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* Mood Badge */}
          {entry.mood && (
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${entry.mood.color}`}
            >
              {entry.mood.emoji} {entry.mood.label}
            </span>
          )}
          <span className="text-sm text-x-gray">
            {formatRelativeTime(entry.createdAt)}
          </span>
        </div>

        {/* Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <MoreHorizontal className="w-5 h-5 text-x-gray" />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-full mt-1 bg-white dark:bg-x-dark border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10">
              <button
                onClick={handleDelete}
                className="flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 w-full"
              >
                <Trash2 className="w-4 h-4" />
                刪除
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="text-lg leading-relaxed whitespace-pre-wrap">
        {shouldTruncate && !isExpanded ? (
          <>
            {entry.content.slice(0, 200)}...
            <button
              onClick={() => setIsExpanded(true)}
              className="text-x-blue hover:underline ml-2"
            >
              查看更多
            </button>
          </>
        ) : (
          entry.content
        )}
      </div>

      {/* Images */}
      {entry.images.length > 0 && (
        <div className={`mt-3 flex gap-2 flex-wrap ${entry.images.length > 1 ? 'grid grid-cols-2' : ''}`}>
          {entry.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Image ${index + 1}`}
              className="rounded-lg max-h-64 object-cover cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => window.open(image, '_blank')}
            />
          ))}
        </div>
      )}

      {/* Footer */}
      {shouldTruncate && isExpanded && (
        <button
          onClick={() => setIsExpanded(false)}
          className="text-x-blue hover:underline mt-2 text-sm"
        >
          收合
        </button>
      )}

      {/* Date (for expanded view) */}
      <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
        <span className="text-xs text-x-gray">
          {formatDate(entry.createdAt)}
        </span>
      </div>
    </div>
  )
}
