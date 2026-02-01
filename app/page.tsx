'use client'

import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { DiaryComposer } from '@/components/diary/DiaryComposer'
import { Timeline } from '@/components/timeline/Timeline'
import { CalendarWidget } from '@/components/calendar/CalendarWidget'
import { MemoriesView } from '@/components/diary/MemoriesView'

const queryClient = new QueryClient()

export default function Home() {
  const [view, setView] = useState<'home' | 'memories'>('home')

  return (
    <QueryClientProvider client={queryClient}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-x-black dark:text-white">
            📔 X Diary
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => setView('home')}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                view === 'home'
                  ? 'bg-x-blue text-white'
                  : 'bg-x-light-gray text-x-gray hover:bg-gray-200'
              }`}
            >
              首頁
            </button>
            <button
              onClick={() => setView('memories')}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                view === 'memories'
                  ? 'bg-x-blue text-white'
                  : 'bg-x-light-gray text-x-gray hover:bg-gray-200'
              }`}
            >
              回憶
            </button>
          </div>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Composer */}
          <aside className="lg:col-span-1">
            {view === 'home' && <DiaryComposer />}
          </aside>

          {/* Middle: Timeline or Memories */}
          <main className="lg:col-span-2">
            {view === 'home' ? (
              <Timeline />
            ) : (
              <MemoriesView />
            )}
          </main>

          {/* Right: Calendar Widget */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-8">
              <CalendarWidget />
            </div>
          </aside>
        </div>
      </div>
    </QueryClientProvider>
  )
}
