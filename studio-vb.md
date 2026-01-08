# Studio Composition Rendering & Live Preview

How Studio-composed pages are rendered in Live Preview and Visual Builder.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        main.tsx                                 │
│                     Import studio/index                         │
└─────────────────────┬───────────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────────┐
│                         App.tsx                                 │
│              Wrap with LivePreviewProvider                      │
└─────────────────────┬───────────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────────┐
│                   CompositionRenderer                           │
│         useCompositionData → StudioComponent                    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Required Files

| File | Purpose |
|------|---------|
| `main.tsx` | Entry point, imports Studio SDK |
| `App.tsx` | Wraps app with `LivePreviewProvider` |
| `live-preview-context.tsx` | Initializes Live Preview SDK, provides update context |
| `live-preview-utils.ts` | Helper functions for edit tags |
| `CompositionRenderer.tsx` | Renders Studio compositions |
| `contentstack.ts` | Stack SDK configuration |

---

## Step 1: Initialize Studio SDK

`src/main.tsx`

```typescript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './main.css'
import './studio/index.ts'  // ← Initialize Studio SDK

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

---

## Step 2: Create Live Preview Context

`src/contentstack/live-preview-context.tsx`

```typescript
import { createContext, useContext, useEffect, useState } from 'react'
import ContentstackLivePreview from '@contentstack/live-preview-utils'
import { Stack } from './contentstack'

// Context provides timestamp that updates on content changes
const LivePreviewContext = createContext<number>(Date.now())

// Hook for components to detect content updates
export function useLivePreviewCtx() {
  return useContext(LivePreviewContext)
}

// Initialize Live Preview SDK (runs once on module load)
const initializeLivePreview = () => {
  if (import.meta.env.VITE_CONTENTSTACK_LIVE_PREVIEW_ENABLE !== 'true') {
    return false
  }

  ContentstackLivePreview.init({
    stackSdk: Stack,                    // Stack from 'contentstack' package
    enable: true,
    ssr: false,                         // false for CSR, true for SSR
    mode: 'builder',                    // MUST be 'builder' for Visual Builder
    editButton: { enable: true },
    editInVisualBuilderButton: {
      enable: true,
      position: 'bottom-right',
    },
    stackDetails: {
      apiKey: import.meta.env.VITE_CONTENTSTACK_API_KEY,
      environment: import.meta.env.VITE_CONTENTSTACK_ENVIRONMENT,
      branch: import.meta.env.VITE_CONTENTSTACK_BRANCH || 'main',
    },
    clientUrlParams: {
      protocol: 'https',
      host: import.meta.env.VITE_CONTENTSTACK_APP_HOST || 'app.contentstack.com',
      port: 443,
    },
  })

  return true
}

const isInitialized = initializeLivePreview()

export function LivePreviewProvider({ children }: { children: React.ReactNode }) {
  const [lpTs, setLpTs] = useState(Date.now())

  useEffect(() => {
    if (!isInitialized) return

    // Update timestamp when content changes → triggers refetch
    ContentstackLivePreview.onEntryChange(() => {
      setLpTs(Date.now())
    })
  }, [])

  return (
    <LivePreviewContext.Provider value={lpTs}>
      {children}
    </LivePreviewContext.Provider>
  )
}

export const onEntryChange = ContentstackLivePreview.onEntryChange
```

---

## Step 3: Wrap App with Provider

`src/App.tsx`

```typescript
import { BrowserRouter, Route, Routes } from 'react-router'
import { CompositionRenderer } from './pages/CompositionRenderer'
import { LivePreviewProvider } from './contentstack/live-preview-context'

function App() {
  return (
    <LivePreviewProvider>
      <BrowserRouter>
        <Routes>
          {/* Catch-all route for Studio compositions */}
          <Route path="*" element={<CompositionRenderer />} />
        </Routes>
      </BrowserRouter>
    </LivePreviewProvider>
  )
}

export default App
```

---

## Step 4: Create Composition Renderer

`src/pages/CompositionRenderer.tsx`

This is the **key component** that renders Studio compositions.

```typescript
import {
  StudioComponent,
  useCompositionData,
} from '@contentstack/studio-react'
import { useLocation } from 'react-router'
import { useLivePreviewCtx } from '@/contentstack/live-preview-context'
import { useEffect, useRef, useState } from 'react'

export function CompositionRenderer() {
  const location = useLocation()
  const url = location.pathname
  
  // Get Live Preview timestamp - updates when content changes
  const livePreviewTimestamp = useLivePreviewCtx()
  
  // Fetch composition data for current URL
  const { specOptions, isLoading, error, refetchSpec } = useCompositionData({
    url,
  })
  
  // Track if loaded once (for stale-while-revalidate pattern)
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false)
  const prevTimestampRef = useRef(livePreviewTimestamp)
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null)
  
  // Mark as loaded once we have data
  useEffect(() => {
    if (specOptions && !isLoading && !hasLoadedOnce) {
      setHasLoadedOnce(true)
    }
  }, [specOptions, isLoading, hasLoadedOnce])
  
  // Reset on URL change
  useEffect(() => {
    setHasLoadedOnce(false)
  }, [url])
  
  // Refetch when Live Preview detects changes
  useEffect(() => {
    if (prevTimestampRef.current !== livePreviewTimestamp) {
      prevTimestampRef.current = livePreviewTimestamp
      
      // Clear pending debounce
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
      
      // Debounce refetch (prevents interference with inline editing)
      debounceTimerRef.current = setTimeout(() => {
        refetchSpec()
      }, 300)
    }
    
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [livePreviewTimestamp, refetchSpec])

  // Error state
  if (error) {
    return <div>Something went wrong</div>
  }

  // Loading state (only on initial load)
  if (isLoading && !hasLoadedOnce) {
    return <div>Loading...</div>
  }
  
  if (!specOptions) {
    return <div>Loading...</div>
  }
  
  // Render the Studio composition
  return <StudioComponent specOptions={specOptions} />
}
```

---

## Key Concepts

### `useCompositionData` Hook

```typescript
const { specOptions, isLoading, error, refetchSpec } = useCompositionData({
  url: '/my-page',           // Fetch by URL
  // OR
  compositionUid: 'reviews', // Fetch by composition UID
})
```

| Property | Description |
|----------|-------------|
| `specOptions` | Composition data to pass to `StudioComponent` |
| `isLoading` | Whether data is being fetched |
| `error` | Error object if fetch failed |
| `refetchSpec` | Function to manually refetch data |

### `StudioComponent`

Renders the composition using registered components:

```tsx
<StudioComponent specOptions={specOptions} />
```

---

## Step 5: Live Edit Utils (Optional)

`src/contentstack/live-preview-utils.ts`

Helpers for code-driven components (not Studio compositions).

```typescript
import { addEditableTags } from '@contentstack/utils'
import ContentstackLivePreview, {
  VB_EmptyBlockParentClass,
} from '@contentstack/live-preview-utils'

/**
 * Add Live Edit tags to entry data
 * Enables "Edit" button to jump to field in editor
 */
export function addLiveEditTags(
  entry: any,
  contentTypeUid: string,
  locale: string = 'en-us'
): void {
  if (!entry) return
  addEditableTags(entry, contentTypeUid, true, locale)
}

/**
 * Get Live Preview hash
 */
export function getLivePreviewHash(): string {
  return ContentstackLivePreview.hash || ''
}

/**
 * Check if in Live Preview mode
 */
export function isLivePreviewEnabled(): boolean {
  return (
    import.meta.env.VITE_CONTENTSTACK_LIVE_PREVIEW_ENABLE === 'true' &&
    !!ContentstackLivePreview.hash
  )
}

export const onEntryChange = ContentstackLivePreview.onEntryChange
export { VB_EmptyBlockParentClass }
```

---

## Code-Driven Components with Live Preview

For components that fetch their own data (not Studio compositions):

```tsx
import { stack } from '@/contentstack/contentstack'
import { useLivePreviewCtx } from '@/contentstack/live-preview-context'
import { addLiveEditTags, VB_EmptyBlockParentClass } from '@/contentstack/live-preview-utils'

export function MyPage() {
  const [data, setData] = useState(null)
  const livePreviewTimestamp = useLivePreviewCtx()

  const fetchData = useCallback(async () => {
    const response = await stack.contentType('my_type').entry().find()
    const entry = response.entries[0]
    
    // Add edit tags for Live Preview
    addLiveEditTags(entry, 'my_type', 'en-us')
    
    setData(entry)
  }, [])

  // Refetch when Live Preview updates
  useEffect(() => {
    fetchData()
  }, [fetchData, livePreviewTimestamp])

  if (!data) return <div>Loading...</div>

  return (
    <div
      {...(data.$?.page_components ?? {})}
      className={data.items?.length ? undefined : VB_EmptyBlockParentClass}
    >
      {/* Spread CSLP tags for edit button */}
      <h1 {...data.$?.title}>{data.title}</h1>
      
      {data.items.map((item, index) => (
        <div key={index} {...data.$?.[`items__${index}`]}>
          {item.content}
        </div>
      ))}
    </div>
  )
}
```

---

## Data Flow Summary

```
1. User opens page in Visual Builder
         ↓
2. LivePreviewProvider initializes SDK with mode: 'builder'
         ↓
3. CompositionRenderer calls useCompositionData({ url })
         ↓
4. StudioComponent renders using registered components
         ↓
5. User edits content in Visual Builder
         ↓
6. ContentstackLivePreview.onEntryChange fires
         ↓
7. LivePreviewContext timestamp updates
         ↓
8. CompositionRenderer detects change, calls refetchSpec()
         ↓
9. StudioComponent re-renders with new data
```

---

## Environment Variables

```env
VITE_CONTENTSTACK_API_KEY=your_api_key
VITE_CONTENTSTACK_DELIVERY_TOKEN=your_delivery_token
VITE_CONTENTSTACK_ENVIRONMENT=your_environment
VITE_CONTENTSTACK_PREVIEW_TOKEN=your_preview_token
VITE_CONTENTSTACK_LIVE_PREVIEW_ENABLE=true
VITE_CONTENTSTACK_LIVE_PREVIEW_HOST=rest-preview.contentstack.com
VITE_CONTENTSTACK_APP_HOST=app.contentstack.com
VITE_CONTENTSTACK_BRANCH=main
```

---

## Dependencies

```bash
npm install @contentstack/studio-react @contentstack/live-preview-utils @contentstack/utils contentstack
```

---

## Quick Checklist

- [ ] Install dependencies
- [ ] Create `contentstack.ts` with Stack SDK
- [ ] Create `live-preview-context.tsx` with SDK init
- [ ] Create `live-preview-utils.ts` helpers
- [ ] Wrap App with `LivePreviewProvider`
- [ ] Create `CompositionRenderer` with `useCompositionData`
- [ ] Import `./studio/index.ts` in `main.tsx`
- [ ] Set environment variables
- [ ] Set `mode: 'builder'` in SDK init

---

## Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| Changes revert after editing | Add debounce to refetchSpec (300ms) |
| Visual Builder validation fails | Ensure `mode: 'builder'` in SDK init |
| Edit buttons don't appear | Check `stackDetails` in SDK config |
| Content doesn't update | Verify `onEntryChange` triggers `setLpTs` |
| Full page refresh on edit | Use stale-while-revalidate pattern |

