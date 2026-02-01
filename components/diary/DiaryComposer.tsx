'use client'

import { useState, useRef } from 'react'
import { useDiaryStore, getAllMoods } from '@/lib/store'
import { addDiaryEntry } from '@/lib/db'
import { generateId } from '@/lib/utils'
import { MoodOption } from '@/types'
import { Image, Smile, X, Send } from 'lucide-react'

export function DiaryComposer() {
  const [content, setContent] = useState('')
  const [selectedMood, setSelectedMood] = useState<MoodOption | null>(null)
  const [images, setImages] = useState<string[]>([])
  const [isExpanded, setIsExpanded] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const addEntry = useDiaryStore((state) => state.addEntry)

  const moods = getAllMoods()

  const handleSubmit = async () => {
    if (!content.trim()) return

    const entry = {
      id: generateId(),
      content: content.trim(),
      mood: selectedMood,
      images,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    await addDiaryEntry(entry)
    addEntry(entry)

    // Reset form
    setContent('')
    setSelectedMood(null)
    setImages([])
    setIsExpanded(false)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        if (e.target?.result) {
          setImages((prev) => [...prev, e.target!.result as string].slice(0, 4))
        }
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="bg-white dark:bg-x-dark rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
      {/* Text Area */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        onFocus={() => setIsExpanded(true)}
        placeholder="今天發生了什麼事？"
        className="w-full min-h-[100px] resize-none border-none focus:ring-0 text-lg placeholder:text-x-gray bg-transparent"
      />

      {/* Expanded Content */}
      {isExpanded && (
        <div className="mt-4 space-y-4">
          {/* Mood Selector */}
          <div className="flex flex-wrap gap-2">
            {moods.map((mood) => (
              <button
                key={mood.id}
                onClick={() =>
                  setSelectedMood(selectedMood?.id === mood.id ? null : mood)
                }
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  selectedMood?.id === mood.id
                    ? `${mood.color} ring-2 ring-x-blue`
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {mood.emoji} {mood.label}
              </button>
            ))}
          </div>

          {/* Image Preview */}
          {images.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {images.map((image, index) => (
                <div key={index} className="relative group">
                  <img
                    src={image}
                    alt={`Uploaded ${index + 1}`}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex gap-2">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-2 text-x-blue hover:bg-blue-50 rounded-full transition-colors"
              >
                <Image className="w-5 h-5" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                max={4}
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={!content.trim()}
              className="flex items-center gap-2 px-4 py-2 bg-x-blue text-white rounded-full font-medium hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              發布
            </button>
          </div>
        </div>
      )}

      {/* Collapsed Actions */}
      {!isExpanded && (content.trim() || images.length > 0) && (
        <div className="flex justify-end mt-2">
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-4 py-2 bg-x-blue text-white rounded-full font-medium hover:bg-blue-600 transition-colors"
          >
            <Send className="w-4 h-4" />
            發布
          </button>
        </div>
      )}
    </div>
  )
}
