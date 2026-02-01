# X-Diary-App 實作計畫

## Phase 1: 基礎設置

### Task 1.1: 初始化 Next.js 專案
```
- npx create-next-app@latest x-diary-app --typescript --tailwind --eslint
- 安裝相依套件:
  - zustand (狀態管理)
  - @tanstack/react-query (數據獲取)
  - date-fns (日期處理)
  - framer-motion (動畫)
  - lucide-react (圖標)
  - clsx, tailwind-merge (工具類)
```

### Task 1.2: 專案結構
```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/           # 通用元件
│   ├── diary/        # 日記相關元件
│   └── timeline/     # 時間線相關元件
├── lib/
│   ├── store.ts      # Zustand store
│   ├── db.ts         # IndexedDB 封裝
│   └── utils.ts      # 工具函數
├── types/
│   └── index.ts
└── hooks/
    └── useDiary.ts
```

## Phase 2: 數據層

### Task 2.1: 定義類型
```typescript
interface DiaryEntry {
  id: string
  content: string
  mood: string
  images: string[]
  createdAt: Date
  updatedAt: Date
}

interface MoodOption {
  id: string
  label: string
  emoji: string
  color: string
}
```

### Task 2.2: IndexedDB 封裝
```
- 建立 db.ts
- 實現 CRUD 操作
- 索引 createdAt 用於時間線查詢
```

## Phase 3: 核心元件

### Task 3.1: 發布元件 (DiaryComposer)
```
- Textarea 輸入框
- MoodSelector (情緒標籤)
- ImageUploader (圖片上傳)
- 發布按鈕
```

### Task 3.2: 時間線元件 (Timeline)
```
- 無限滾動容器
- DiaryCard (日記卡片)
- 載入指示器
- 滾動監聽器
```

### Task 3.3: 日曆元件 (Calendar)
```
- 月曆網格
- 日期標記 (有日記的日期)
- 月份導航
- 日期選擇器
```

## Phase 4: 功能頁面

### Task 4.1: 首頁 (/)
```
- 左側: 發布框
- 中間: 時間線
- 右側: 日曆小部件
```

### Task 4.2: 日曆頁面 (/calendar)
```
- 全屏月曆視圖
- 日期篩選
- 快速跳轉
```

### Task 4.3: 回顧頁面 (/memories)
```
- 去年今日卡片
- 時光膠囊展示
```

## Phase 5: 去年今日功能

### Task 5.1: 數據查詢
```typescript
// 查詢去年今日的日記
const lastYearEntries = await db.diary
  .where('createdAt')
  .between(startOfLastYear, endOfLastYear)
  .toArray()
```

### Task 5.2: 對比視圖
```
- 並排顯示去年 vs 今年
- 差異高亮
- 心情趨勢圖
```

## Phase 6: 優化與調整

### Task 6.1: 效能優化
- React Query 緩存
- 圖片懶加載
- 虛擬滾動 (如需)

### Task 6.2: UI 完善
- 深色模式
- 動畫過渡
- 響應式調整
```

## 技術決策記錄

### 決定 1: 使用 IndexedDB 而非 localStorage
- 原因: 圖片 base64 存儲需求
- 優點: 容量大、支援二進制
- 替代方案: 伺服器端存儲

### 決定 2: 使用 Zustand 而非 Redux
- 原因: 簡單場景不需要複雜狀態管理
- 優點: 輕量、無 boilerplate

### 決定 3: 前端路由使用 Next.js App Router
- 原因: 最新最佳實踐
- 優點: Server Components 支援
```

## 驗證清單

- [ ] 所有頁面可訪問
- [ ] 發布後即時顯示
- [ ] 無限滾動正常工作
- [ ] 日曆標記正確
- [ ] 去年今日顯示正確
- [ ] 深色模式無破版
- [ ] 移動端佈局正確
- [ ] 圖片上傳與顯示
