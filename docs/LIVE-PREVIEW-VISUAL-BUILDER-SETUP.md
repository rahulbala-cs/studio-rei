# Contentstack Live Preview & Visual Builder Setup Guide

This guide provides complete implementation details for setting up Live Preview and Visual Builder in a Next.js application with Contentstack.

## Table of Contents

1. [Dependencies](#dependencies)
2. [Environment Variables](#environment-variables)
3. [Next.js Configuration](#nextjs-configuration)
4. [Contentstack Stack Initialization](#contentstack-stack-initialization)
5. [Live Preview Initialization](#live-preview-initialization)
6. [Studio Renderer Component](#studio-renderer-component)
7. [onEntryChange Hook Usage](#onentrychange-hook-usage)
8. [Routing Integration](#routing-integration)
9. [CSLP Editable Tags](#cslp-editable-tags)
10. [Studio Mode Detection](#studio-mode-detection)
11. [Common Patterns & Workarounds](#common-patterns--workarounds)

---

## Dependencies

Install the required packages:

```bash
npm install contentstack @contentstack/live-preview-utils @contentstack/studio-react
```

**Package versions (known working):**
- `contentstack`: `^3.26.0`
- `@contentstack/live-preview-utils`: `^4.1.1`
- `@contentstack/studio-react`: `^1.1.3`

---

## Environment Variables

Create a `.env.local` file with the following variables:

```env
# Required - Core Contentstack credentials
CONTENTSTACK_API_KEY=your_api_key
CONTENTSTACK_DELIVERY_TOKEN=your_delivery_token
CONTENTSTACK_ENVIRONMENT=your_environment
CONTENTSTACK_PREVIEW_TOKEN=your_preview_token

# Optional - Branch (defaults to "main")
CONTENTSTACK_BRANCH=main

# Optional - Region-specific hosts (defaults shown are for NA region)
CONTENTSTACK_APP_HOST=app.contentstack.com
CONTENTSTACK_CDN_HOST=cdn.contentstack.io
CONTENTSTACK_PREVIEW_HOST=rest-preview.contentstack.com
```

**Region-specific hosts:**
- **NA Region:** `app.contentstack.com`, `cdn.contentstack.io`, `rest-preview.contentstack.com`
- **EU Region:** `eu-app.contentstack.com`, `eu-cdn.contentstack.com`, `eu-rest-preview.contentstack.com`
- **Azure NA:** `azure-na-app.contentstack.com`, `azure-na-cdn.contentstack.com`, `azure-na-rest-preview.contentstack.com`

---

## Next.js Configuration

Expose environment variables to the client in `next.config.mjs`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  env: {
    CONTENTSTACK_API_KEY: process.env.CONTENTSTACK_API_KEY,
    CONTENTSTACK_DELIVERY_TOKEN: process.env.CONTENTSTACK_DELIVERY_TOKEN,
    CONTENTSTACK_ENVIRONMENT: process.env.CONTENTSTACK_ENVIRONMENT,
    CONTENTSTACK_PREVIEW_TOKEN: process.env.CONTENTSTACK_PREVIEW_TOKEN,
    CONTENTSTACK_BRANCH: process.env.CONTENTSTACK_BRANCH,
    CONTENTSTACK_APP_HOST: process.env.CONTENTSTACK_APP_HOST || 'app.contentstack.com',
    CONTENTSTACK_CDN_HOST: process.env.CONTENTSTACK_CDN_HOST || 'cdn.contentstack.io',
    CONTENTSTACK_PREVIEW_HOST: process.env.CONTENTSTACK_PREVIEW_HOST || 'rest-preview.contentstack.com',
  }
}

export default nextConfig
```

**Important:** Set `reactStrictMode: false` to prevent double-mounting issues with Live Preview.

---

## Contentstack Stack Initialization

Create `src/lib/cstack.js`:

```javascript
import Contentstack from "contentstack"
import ContentstackLivePreview from "@contentstack/live-preview-utils"

// Enable editable tags globally
Contentstack.Utils.addEditableTags()

// Initialize the Contentstack Stack
const Stack = Contentstack.Stack({
  api_key: process.env.CONTENTSTACK_API_KEY,
  delivery_token: process.env.CONTENTSTACK_DELIVERY_TOKEN,
  environment: process.env.CONTENTSTACK_ENVIRONMENT,
  branch: process.env.CONTENTSTACK_BRANCH || "main",
  live_preview: {
    preview_token: process.env.CONTENTSTACK_PREVIEW_TOKEN,
    enable: true,
    host: process.env.CONTENTSTACK_PREVIEW_HOST,
  },
})

// Helper to get locale from URL
const getLocaleForURL = () => {
  if (typeof window === "undefined") return "en"
  return window.location.pathname?.split("/").filter(Boolean)[0] || "en"
}

// Initialize Live Preview SDK
ContentstackLivePreview.init({
  enable: true,
  ssr: false, // Use postMessage-based updates (no SSR)
  mode: "builder", // Enable Visual Builder mode
  stackSdk: Stack,
  clientUrlParams: {
    protocol: "https",
    host: process.env.CONTENTSTACK_APP_HOST,
    port: 443,
  },
  stackDetails: {
    apiKey: process.env.CONTENTSTACK_API_KEY,
    environment: process.env.CONTENTSTACK_ENVIRONMENT,
    branch: process.env.CONTENTSTACK_BRANCH || "main",
    locale: getLocaleForURL(),
  },
})

// Set the CDN host
Stack.setHost(process.env.CONTENTSTACK_CDN_HOST)

/**
 * Helper function to get CSLP (Contentstack Live Preview) attributes
 * @param {Object} content - Entry content with $ metadata
 * @param {string} key - Field key
 * @param {number} index - Index for array fields
 * @returns {Object} CSLP attributes for the element
 */
export function cslp(content, key, index) {
  if (!content?.$) return {}
  return content.$[key + index] || {}
}

// Export the stack and onEntryChange for external use
export default {
  /**
   * Fetch a single entry by ID
   */
  getElement(id, type, locale) {
    return new Promise((resolve, reject) => {
      Stack.ContentType(type)
        .Entry(id)
        .language(locale || "en")
        .toJSON()
        .fetch()
        .then(
          function success(entry) {
            // Add editable tags when in preview iframe
            if (window.self !== window.top) {
              Contentstack.Utils.addEditableTags(entry[0][0], type, true, locale)
            }
            resolve(entry)
          },
          function error(err) {
            console.error("Error fetching entry:", err)
            reject(err)
          }
        )
    })
  },

  /**
   * Fetch entry by URL
   */
  getElementByUrl(type, url, locale) {
    return new Promise((resolve, reject) => {
      Stack.ContentType(type)
        .Query()
        .where("url", { $eq: url })
        .language(locale || "en")
        .toJSON()
        .find()
        .then(
          function success(data) {
            const entry = data[0][0]
            if (window.self !== window.top) {
              Contentstack.Utils.addEditableTags(entry, type, true, locale)
            }
            resolve(entry)
          },
          function error(err) {
            reject(err)
          }
        )
    })
  },

  /**
   * Fetch entries by content type
   */
  getElementByType(type, locale) {
    return new Promise((resolve, reject) => {
      Stack.ContentType(type)
        .Query()
        .language(locale || "en")
        .toJSON()
        .find()
        .then(
          function success(entry) {
            if (window.self !== window.top) {
              for (let x = 0; x < entry[0].length; x++) {
                Contentstack.Utils.addEditableTags(entry[0][x], type, true, locale)
              }
            }
            resolve(entry)
          },
          function error(err) {
            console.error("Error:", err)
            reject(err)
          }
        )
    })
  },

  /**
   * Fetch entries with references
   */
  getElementWithRefs(id, type, locale, references) {
    return new Promise((resolve, reject) => {
      Stack.ContentType(type)
        .Entry(id)
        .includeReference(...references)
        .language(locale || "en")
        .toJSON()
        .fetch()
        .then(
          function success(entry) {
            if (window.self !== window.top) {
              Contentstack.Utils.addEditableTags(entry[0][0], type, true, locale)
            }
            resolve(entry)
          },
          function error(err) {
            console.error("Error:", err)
            reject(err)
          }
        )
    })
  },

  getStack() {
    return Stack
  },
}

// Export onEntryChange for subscribing to content updates
export const onEntryChange = ContentstackLivePreview.onEntryChange
```

---

## Live Preview Initialization

The Live Preview SDK is initialized with these key options:

| Option | Description |
|--------|-------------|
| `enable` | Set to `true` to enable Live Preview |
| `ssr` | Set to `false` for postMessage-based updates (recommended for SPAs) |
| `mode` | Set to `"builder"` to enable Visual Builder mode |
| `stackSdk` | The initialized Contentstack Stack instance |
| `clientUrlParams` | Protocol, host, and port for the Contentstack app |
| `stackDetails` | API key, environment, branch, and locale |

**SSR Modes:**
- `ssr: false` - Uses postMessage for real-time updates without page reload
- `ssr: true` - Uses hash-based preview with server-side rendering

---

## Studio Renderer Component

Create `src/components/StudioRenderer.js`:

```javascript
"use client"

import "@/lib/studio" // Initialize Studio SDK
import { onEntryChange } from "@/lib/cstack"
import {
  StudioComponent,
  useCompositionData,
} from "@contentstack/studio-react"
import { useEffect, useRef, useState } from "react"

/**
 * StudioRenderer Component
 *
 * Renders Studio compositions with support for:
 * 1. Composition UID lookup (for embedded sections)
 * 2. URL-based lookup (for dynamic pages)
 * 3. Studio Editor mode (when editing via Visual Builder)
 *
 * CRITICAL: searchParams must be passed to the hook for Studio to work!
 * Studio passes live_preview, content_type_uid, entry_uid via URL params.
 *
 * @param {Object} props
 * @param {string} [props.compositionUid] - Content type UID for Studio compositions
 * @param {string} [props.url] - URL path to look up composition
 * @param {Object} [props.searchParams] - Next.js search params (contains Studio params)
 * @param {string} [props.locale] - Locale for localized content
 */
export default function StudioRenderer(props) {
  const searchParams = props.searchParams || {}
  const debounceTimerRef = useRef(null)
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false)

  // Detect Studio editor mode from search params
  const isStudioMode = !!(
    searchParams?.live_preview ||
    searchParams?.content_type_uid ||
    searchParams?.entry_uid
  )

  // Build fetch options
  const fetchOptions = {
    // CRITICAL: Pass searchQuery for Studio to resolve composition in edit mode
    searchQuery: searchParams,
  }

  // Add compositionUid if provided
  if (props.compositionUid) {
    fetchOptions.compositionUid = props.compositionUid
  }

  // Add URL for URL-based lookup (published pages)
  if (props.url) {
    fetchOptions.url = props.url
  }

  // Fetch composition data
  const { specOptions, isLoading, error, refetchSpec } = useCompositionData(
    fetchOptions,
    {
      /**
       * extendQuery ensures required fields are always included.
       * This is important when:
       * 1. `locale` needs to be present for CSLP tags
       * 2. Asset fields need parent objects for `.url` bindings
       */
      extendQuery: {
        // Example: ensure locale and image fields are included
        your_content_type: {
          only: ["locale", "main_image"],
        },
      },
    }
  )

  // Track initial load for stale-while-revalidate pattern
  useEffect(() => {
    if (specOptions?.spec && !isLoading && !hasLoadedOnce) {
      setHasLoadedOnce(true)
    }
  }, [specOptions?.spec, isLoading, hasLoadedOnce])

  // Reset when switching composition target
  useEffect(() => {
    setHasLoadedOnce(false)
  }, [props.url, props.compositionUid])

  // Subscribe to entry changes for real-time sync (debounced)
  useEffect(() => {
    if (!isStudioMode) return

    const unsubscribe = onEntryChange(() => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }

      debounceTimerRef.current = setTimeout(() => {
        refetchSpec()
      }, 300)
    })

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
      if (typeof unsubscribe === "function") {
        unsubscribe()
      }
    }
  }, [isStudioMode, refetchSpec])

  // Loading state (only on initial load)
  if (isLoading && !hasLoadedOnce) {
    return (
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 200,
        width: "100%",
      }}>
        <div style={{
          border: "4px solid #f3f3f3",
          borderTop: "4px solid #999",
          borderRadius: "50%",
          width: 32,
          height: 32,
          animation: "spin 1s linear infinite",
          marginBottom: 12,
        }} />
        <span style={{ color: "#666", fontSize: 16 }}>Loading...</span>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    )
  }

  // Error handling
  if (error) {
    const errorId = error?.id
    const canFallback = typeof error?.canFallback === "function" ? error.canFallback() : false

    // Keep rendering existing spec on transient errors
    if (specOptions?.spec) {
      console.log("Studio composition refetch error (keeping last good spec):", error)
      return <StudioComponent specOptions={specOptions} />
    }

    // Studio mode: show builder-friendly empty state
    if (isStudioMode && (errorId === "COMPOSITION_NOT_FOUND" || canFallback)) {
      return (
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 400,
          width: "100%",
          backgroundColor: "#fafafa",
          border: "2px dashed #e0e0e0",
          borderRadius: 12,
          padding: 48,
        }}>
          <div style={{ fontSize: 56, marginBottom: 20 }}>🎨</div>
          <h2 style={{ margin: 0, marginBottom: 12, color: "#333", fontWeight: 500 }}>
            Ready to Build
          </h2>
          <p style={{
            margin: 0,
            color: "#666",
            textAlign: "center",
            maxWidth: 420,
            lineHeight: 1.6
          }}>
            Start building your page by dragging components from the
            Registered Components panel on the left.
          </p>
        </div>
      )
    }

    // Published page: show error
    return (
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 300,
        padding: 40,
      }}>
        <h3 style={{ margin: 0, marginBottom: 8, color: "#333" }}>
          Page Not Found
        </h3>
        <p style={{ margin: 0, color: "#666" }}>
          The requested content could not be found.
        </p>
      </div>
    )
  }

  // Render the composition
  return <StudioComponent specOptions={specOptions} />
}
```

---

## onEntryChange Hook Usage

The `onEntryChange` hook from `@contentstack/live-preview-utils` allows you to subscribe to content changes and refetch data:

```javascript
"use client"

import { onEntryChange } from "@/lib/cstack"
import { useEffect, useState } from "react"

export default function MyComponent({ initialData, contentType, locale }) {
  const [data, setData] = useState(initialData)

  useEffect(() => {
    // Subscribe to entry changes
    const unsubscribe = onEntryChange(() => {
      // Refetch data when content changes
      fetchData().then(setData)
    })

    return () => {
      if (typeof unsubscribe === "function") {
        unsubscribe()
      }
    }
  }, [])

  return <div>{/* Render data */}</div>
}
```

**Best Practices:**
- Debounce refetch calls to avoid excessive API calls during typing
- Use stale-while-revalidate pattern to avoid UI flashing
- Always cleanup the subscription on unmount

---

## Routing Integration

### Homepage with Studio Section

```javascript
// src/app/[locale]/page.js
"use client"

import StudioRenderer from "@/components/StudioRenderer"
import { useSearchParams } from "next/navigation"

export default function HomePage({ params }) {
  const searchParams = useSearchParams()
  const searchParamsObj = Object.fromEntries(searchParams.entries())

  return (
    <main>
      {/* Other content */}
      
      {/* Studio-rendered section */}
      <StudioRenderer
        compositionUid="featured"
        searchParams={searchParamsObj}
        locale={params.locale}
      />
    </main>
  )
}
```

### Dynamic Catch-All Route for Studio Pages

```javascript
// src/app/[locale]/[...all-pages]/page.js
"use client"

import StudioRenderer from "@/components/StudioRenderer"

export default function StudioPage({ params, searchParams }) {
  const url = `/${params['all-pages'].join('/')}`
  
  return (
    <StudioRenderer
      url={url}
      searchParams={searchParams}
      locale={params.locale}
    />
  )
}
```

---

## CSLP Editable Tags

CSLP (Contentstack Live Preview) tags enable click-to-edit functionality. They are added via `Contentstack.Utils.addEditableTags()`.

**Automatic tagging:**
```javascript
// In your fetch functions
if (window.self !== window.top) {
  Contentstack.Utils.addEditableTags(entry, contentType, true, locale)
}
```

**Using CSLP in components:**
```javascript
// The $ prefix props contain CSLP attributes
function MyComponent({ title, $title, description, $description }) {
  return (
    <div>
      <h1 {...$title}>{title}</h1>
      <p {...$description}>{description}</p>
    </div>
  )
}
```

---

## Studio Mode Detection

Detect when the app is running inside Visual Builder:

```javascript
function isStudioOrVisualBuilder() {
  if (typeof window === "undefined") return false

  // Visual Builder loads the site inside an iframe
  if (window.self !== window.top) return true

  // Fallback: detect via URL params
  const searchParams = new URLSearchParams(window.location.search)
  return Boolean(
    searchParams.get("live_preview") ||
    searchParams.get("content_type_uid") ||
    searchParams.get("entry_uid")
  )
}
```

**URL Parameters in Studio Mode:**

| Parameter | Description |
|-----------|-------------|
| `live_preview` | Preview hash for unpublished content |
| `content_type_uid` | Content type being edited |
| `entry_uid` | Entry being edited |
| `variantAlias` | Personalization variant (if applicable) |

---

## Common Patterns & Workarounds

### 1. Image Bindings in Visual Builder

When binding to image URLs, the SDK may generate projections that don't return the full asset object. Fix with `extendQuery`:

```javascript
const { specOptions } = useCompositionData(fetchOptions, {
  extendQuery: {
    your_content_type: {
      only: ["locale", "main_image"],
    },
  },
})
```

### 2. Nested Repeater/Condition Block Issues

In Studio/Visual Builder, nested repeater patterns can cause invalid `only` projections. Create a patched stack:

```javascript
// src/lib/studio/create-studio-stack.js
import Contentstack from "contentstack"

function isStudioOrVisualBuilder() {
  if (typeof window === "undefined") return false
  if (window.self !== window.top) return true
  
  const searchParams = new URLSearchParams(window.location.search)
  return Boolean(
    searchParams.get("live_preview") ||
    searchParams.get("content_type_uid") ||
    searchParams.get("entry_uid")
  )
}

function patchOnly(queryOrEntry) {
  if (!queryOrEntry || typeof queryOrEntry.only !== "function") return queryOrEntry

  const originalOnly = queryOrEntry.only.bind(queryOrEntry)

  queryOrEntry.only = (reference, field) => {
    // In Studio contexts, skip projections to fetch full entries
    if (isStudioOrVisualBuilder()) return queryOrEntry
    return originalOnly(reference, field)
  }

  return queryOrEntry
}

function patchContentType(contentType) {
  if (!contentType) return contentType

  if (typeof contentType.Query === "function") {
    const originalQuery = contentType.Query.bind(contentType)
    contentType.Query = (...args) => patchOnly(originalQuery(...args))
  }

  if (typeof contentType.Entry === "function") {
    const originalEntry = contentType.Entry.bind(contentType)
    contentType.Entry = (...args) => patchOnly(originalEntry(...args))
  }

  return contentType
}

export function createStudioStack() {
  const stack = Contentstack.Stack({
    api_key: process.env.CONTENTSTACK_API_KEY,
    delivery_token: process.env.CONTENTSTACK_DELIVERY_TOKEN,
    environment: process.env.CONTENTSTACK_ENVIRONMENT,
    branch: process.env.CONTENTSTACK_BRANCH || "main",
    live_preview: {
      preview_token: process.env.CONTENTSTACK_PREVIEW_TOKEN,
      enable: true,
      host: process.env.CONTENTSTACK_PREVIEW_HOST,
    },
  })

  stack.setHost(process.env.CONTENTSTACK_CDN_HOST)

  // Patch ContentType to handle nested repeater issues
  const originalContentType = stack.ContentType.bind(stack)
  stack.ContentType = (...args) => patchContentType(originalContentType(...args))

  return stack
}
```

### 3. Stale-While-Revalidate Pattern

Avoid UI flashing during refetches by keeping the last good spec:

```javascript
const [hasLoadedOnce, setHasLoadedOnce] = useState(false)

// Only show loading on initial load
if (isLoading && !hasLoadedOnce) {
  return <LoadingSpinner />
}

// On refetch errors, keep rendering existing spec
if (error && specOptions?.spec) {
  console.log("Keeping last good spec")
  return <StudioComponent specOptions={specOptions} />
}
```

### 4. Asset Shape Handling

Components should handle both string URLs and asset objects:

```javascript
const imageUrl =
  typeof image === "string"
    ? image
    : image && typeof image === "object"
      ? image.url || image.image?.url || image.asset?.url
      : ""
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Live Preview not updating | Check that `onEntryChange` is subscribed and `refetchSpec` is called |
| 422 errors in Visual Builder | Ensure `locale` is included via `extendQuery` |
| CSLP tags not working | Verify `addEditableTags()` is called and iframe is detected |
| Composition not found | Check that `searchQuery` is passed to `useCompositionData` |
| Blank canvas on save | Implement stale-while-revalidate pattern |

---

## File Structure

```
src/
├── lib/
│   ├── cstack.js                    # Main Contentstack + Live Preview init
│   └── studio/
│       ├── index.js                 # Studio SDK initialization
│       ├── create-studio-stack.js   # Patched stack for Studio
│       ├── register-components.js   # Component registration
│       └── register-design-tokens.js # Design token registration
├── components/
│   ├── StudioRenderer.js            # Main composition renderer
│   └── studio/                      # Studio-specific components
└── app/
    └── [locale]/
        ├── page.js                  # Homepage with Studio section
        └── [...all-pages]/
            └── page.js              # Catch-all for Studio pages
```
