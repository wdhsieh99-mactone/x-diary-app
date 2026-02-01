'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { useDiaryStore } from '@/lib/store'
import { getDiaryEntries } from '@/lib/db'
import { DiaryCard } from './DiaryCard'
import { DiaryEntry } from '@/types'
import { Loader2 } from 'lucide-react'

const PAGE_SIZE = 20

export function Timeline() {
  const [entries, setEntries] = useState<DiaryEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [hasMore, setHasMore] = useState(true)
  const [offset, setOffset] = useState(0)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const loadMoreRef = useRef<HTMLDivElement>(null)
  const storeEntries = useDiaryStore((state) => state.entries)

  const loadEntries = useCallback(async (reset = false) => {
    setLoading(true)
    const newOffset = reset ? 0 : offset
    const newEntries = await getDiaryEntries(undefined, undefined, PAGE_SIZE, newOffset)
    
    if (reset) {
      setEntries(newEntries)
      setOffset(newEntries.length)
    } else {
      setEntries((prev) => [...prev, ...newEntries])
      setOffset((prev) => prev + newEntries.length)
    }
    
    setHasMore(newEntries.length === PAGE_SIZE)
    setLoading(false)
  }, [offset])

  // Initial load
  useEffect(() => {
    loadEntries(true)
  }, [])

  // Load new entries when store changes (new local entries)
  useEffect(() => {
    if (storeEntries.length > 0) {
      const localEntryIds = storeEntries.map((e) => e.id)
      const hasNewLocal = entries.some((e) => !localEntryIds.includes(e.id))
      
      if (hasNewLocal) {
        // Merge store entries with DB entries
        const existingIds = new Set(entries.map((e) => e.id))
        const newLocalEntries = storeEntries.filter((e) => !existingIds.has(e.id))
        setEntries((prev) => [...newLocalEntries, ...prev])
      }
    }
  }, [storeEntries, entries.length])

  // Infinite scroll observer
  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect()
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadEntries()
        }
      },
      { threshold: 0.1 }
    )

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current)
    }

    return () => {
      observerRef.current?.disconnect()
    }
  }, [hasMore, loading, loadEntries])

  return (
    <div className="space-y-4">
      {entries.length === 0 && !loading ? (
        <div className="text-center py-12 text-x-gray">
          <p className="text-lg">還沒有日記</p>
          <p className="text-sm">寫下你的第一篇日記吧！</p>
        </div>
      ) : (
        <>
          {entries.map((entry) => (
            <DiaryCard key={entry.id} entry={entry} />
          ))}
        </>
      )}

      {/* Load More Trigger */}
      <div ref={loadMoreRef} className="h-8">
        {loading && (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="w-6 h-6 animate-spin text-x-blue" />
          </div>
        )}
        {!hasMore && entries.length > 0 && (
          <p className="text-center py-4 text-x-gray text-sm">
            沒有更多了
          </p>
        )}
      </div>
    </div>
  )
}
