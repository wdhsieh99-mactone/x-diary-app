import { openDB, DBSchema, IDBPDatabase } from 'idb'
import { DiaryEntry } from '@/types'

interface XDiaryDB extends DBSchema {
  diary: {
    key: string
    value: DiaryEntry
    indexes: { 'by-date': Date }
  }
}

let dbPromise: Promise<IDBPDatabase<XDiaryDB>> | null = null

export function getDB(): Promise<IDBPDatabase<XDiaryDB>> {
  if (!dbPromise) {
    dbPromise = openDB<XDiaryDB>('x-diary-db', 1, {
      upgrade(db) {
        const store = db.createObjectStore('diary', { keyPath: 'id' })
        store.createIndex('by-date', 'createdAt')
      },
    })
  }
  return dbPromise
}

export async function addDiaryEntry(entry: DiaryEntry): Promise<void> {
  const db = await getDB()
  await db.put('diary', entry)
}

export async function getDiaryEntries(
  startDate?: Date,
  endDate?: Date,
  limit = 20,
  offset = 0
): Promise<DiaryEntry[]> {
  const db = await getDB()
  const allEntries = await db.getAllFromIndex('diary', 'by-date')
  
  let filtered = allEntries
  if (startDate && endDate) {
    filtered = allEntries.filter(
      (e) => e.createdAt >= startDate && e.createdAt <= endDate
    )
  }
  
  // Sort by date descending (newest first)
  filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  
  return filtered.slice(offset, offset + limit)
}

export async function getDiaryEntry(id: string): Promise<DiaryEntry | undefined> {
  const db = await getDB()
  return db.get('diary', id)
}

export async function updateDiaryEntry(entry: DiaryEntry): Promise<void> {
  const db = await getDB()
  await db.put('diary', entry)
}

export async function deleteDiaryEntry(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('diary', id)
}

export async function getEntriesByDate(date: Date): Promise<DiaryEntry[]> {
  const db = await getDB()
  const allEntries = await db.getAllFromIndex('diary', 'by-date')
  const startOfDay = new Date(date)
  startOfDay.setHours(0, 0, 0, 0)
  const endOfDay = new Date(date)
  endOfDay.setHours(23, 59, 59, 999)
  
  return allEntries.filter(
    (e) => e.createdAt >= startOfDay && e.createdAt <= endOfDay
  )
}

export async function getEntriesByMonth(
  year: number,
  month: number
): Promise<Map<string, number>> {
  const db = await getDB()
  const allEntries = await db.getAllFromIndex('diary', 'by-date')
  
  const countMap = new Map<string, number>()
  
  allEntries.forEach((entry) => {
    const entryDate = new Date(entry.createdAt)
    if (entryDate.getFullYear() === year && entryDate.getMonth() === month) {
      const key = `${year}-${month}-${entryDate.getDate()}`
      countMap.set(key, (countMap.get(key) || 0) + 1)
    }
  })
  
  return countMap
}

export async function getLastYearEntries(
  targetDate: Date
): Promise<DiaryEntry[]> {
  const db = await getDB()
  const allEntries = await db.getAllFromIndex('diary', 'by-date')
  
  const lastYear = targetDate.getFullYear() - 1
  const targetMonth = targetDate.getMonth()
  const targetDay = targetDate.getDate()
  
  return allEntries.filter((entry) => {
    const entryDate = new Date(entry.createdAt)
    return (
      entryDate.getFullYear() === lastYear &&
      entryDate.getMonth() === targetMonth &&
      entryDate.getDate() === targetDay
    )
  })
}
