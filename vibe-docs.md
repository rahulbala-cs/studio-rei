# Contentstack with Next.js

Complete patterns for Next.js App Router with Contentstack and Live Preview.

## Installation

```bash
npm install @contentstack/delivery-sdk @contentstack/live-preview-utils
```

## Stack Configuration

```typescript
// lib/contentstack.ts
import contentstack from "@contentstack/delivery-sdk";
import ContentstackLivePreview, {
  IStackSdk,
} from "@contentstack/live-preview-utils";

export const stack = contentstack.stack({
  apiKey: process.env.NEXT_PUBLIC_CONTENTSTACK_API_KEY!,
  deliveryToken: process.env.NEXT_PUBLIC_CONTENTSTACK_DELIVERY_TOKEN!,
  environment: process.env.NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT!,
  region: "us",
  live_preview: {
    enable: true,
    preview_token: process.env.NEXT_PUBLIC_CONTENTSTACK_PREVIEW_TOKEN,
    host: "rest-preview.contentstack.com",
  },
});

// ssr: false = postMessage updates, client re-fetches via onEntryChange()
// ssr: true = iframe refresh with query params, server reads them
export function initLivePreview(ssrMode: boolean = false) {
  ContentstackLivePreview.init({
    ssr: ssrMode,
    enable: true,
    mode: "preview",
    stackSdk: stack.config as IStackSdk,
    stackDetails: {
      apiKey: process.env.NEXT_PUBLIC_CONTENTSTACK_API_KEY!,
      environment: process.env.NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT!,
    },
    editButton: { enable: true },
  });
}
```

## Environment Variables

```bash
# .env.local
NEXT_PUBLIC_CONTENTSTACK_API_KEY=your_api_key
NEXT_PUBLIC_CONTENTSTACK_DELIVERY_TOKEN=your_delivery_token
NEXT_PUBLIC_CONTENTSTACK_PREVIEW_TOKEN=your_preview_token
NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT=preview
```

---

## `ssr: false` Pattern (Client-Side Data Fetching)

Best for: Pages that fetch data client-side. Preview updates instantly via postMessage without iframe refresh.

```typescript
// app/page.tsx
"use client";
import { useEffect, useState } from "react";
import contentstack from "@contentstack/delivery-sdk";
import ContentstackLivePreview from "@contentstack/live-preview-utils";
import { stack, initLivePreview } from "@/lib/contentstack";

interface PageEntry {
  title: string;
  description: string;
  $?: Record<string, any>;
}

export default function HomePage() {
  const [page, setPage] = useState<PageEntry | null>(null);

  useEffect(() => {
    initLivePreview(false); // postMessage mode - client re-fetches on changes

    async function fetchPage() {
      const entry = await stack.contentType("page").entry("home").fetch();
      contentstack.Utils.addEditableTags(entry, "page", true);
      setPage(entry as PageEntry);
    }

    ContentstackLivePreview.onEntryChange(fetchPage);
    fetchPage();
  }, []);

  if (!page) return <div>Loading...</div>;

  return (
    <main>
      <h1 {...(page?.$ && page?.$.title)}>{page.title}</h1>
      <p {...(page?.$ && page?.$.description)}>{page.description}</p>
    </main>
  );
}
```

---

## `ssr: true` Pattern (Server-Side Data Fetching)

Best for: Pages that fetch data server-side. CMS refreshes iframe with query params (`?live_preview=...`).

### Server Component (Page)

```typescript
// app/[slug]/page.tsx
import contentstack from "@contentstack/delivery-sdk";
import { stack } from "@/lib/contentstack";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    live_preview?: string;
    entry_uid?: string;
    content_type_uid?: string;
  }>;
}

export default async function Page({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { live_preview, entry_uid, content_type_uid } = await searchParams;

  // Apply preview query if hash exists
  if (live_preview) {
    stack.livePreviewQuery({
      live_preview,
      contentTypeUid: content_type_uid || "page",
      entryUid: entry_uid || "",
    });
  }

  const entry = await stack.contentType("page").entry(slug).fetch();
  contentstack.Utils.addEditableTags(entry, "page", true);

  return (
    <main>
      <h1 {...(entry?.$ && entry?.$.title)}>{entry.title}</h1>
      <p {...(entry?.$ && entry?.$.description)}>{entry.description}</p>
    </main>
  );
}
```

### Client Component (SDK Init)

```typescript
// components/LivePreviewProvider.tsx
"use client";
import { useEffect } from "react";
import { initLivePreview } from "@/lib/contentstack";

export function LivePreviewProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    initLivePreview(true); // iframe refresh mode - CMS adds query params
  }, []);

  return <>{children}</>;
}
```

### Layout

```typescript
// app/layout.tsx
import { LivePreviewProvider } from "@/components/LivePreviewProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <LivePreviewProvider>{children}</LivePreviewProvider>
      </body>
    </html>
  );
}
```

---

## Fetching Patterns

### Get Entry by URL

```typescript
// lib/contentstack.ts
import { QueryOperation } from "@contentstack/delivery-sdk";

export async function getPageByUrl(url: string) {
  const result = await stack
    .contentType("page")
    .entry()
    .query()
    .where("url", QueryOperation.EQUALS, url)
    .find();

  const entry = result.entries[0];
  if (entry) {
    contentstack.Utils.addEditableTags(entry, "page", true);
  }
  return entry || null;
}
```

### Get Blog Posts with Pagination

```typescript
export async function getBlogPosts(page: number = 1, pageSize: number = 10) {
  const skip = (page - 1) * pageSize;

  const result = await stack
    .contentType("blog_post")
    .entry()
    .query()
    .skip(skip)
    .limit(pageSize)
    .includeCount()
    .includeReference(["author"])
    .descending("published_date")
    .find();

  return {
    posts: result.entries,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(result.count / pageSize),
      totalEntries: result.count,
    },
  };
}
```

---

## Modular Blocks

```typescript
// components/BlockRenderer.tsx
import { HeroBlock } from "./blocks/HeroBlock";
import { ContentBlock } from "./blocks/ContentBlock";
import { CTABlock } from "./blocks/CTABlock";

interface Block {
  block: {
    _content_type_uid: string;
    [key: string]: any;
  };
  _metadata: { uid: string };
}

export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks?.map((item) => {
        const blockType = item.block._content_type_uid;

        switch (blockType) {
          case "hero_block":
            return <HeroBlock key={item._metadata.uid} block={item.block} />;
          case "content_block":
            return <ContentBlock key={item._metadata.uid} block={item.block} />;
          case "cta_block":
            return <CTABlock key={item._metadata.uid} block={item.block} />;
          default:
            return null;
        }
      })}
    </>
  );
}
```

---

## Image Optimization

```typescript
// components/ContentstackImage.tsx
import Image from "next/image";

interface Asset {
  url: string;
  title?: string;
  filename: string;
  dimension?: { width: number; height: number };
}

export function ContentstackImage({
  asset,
  width,
  height,
  className,
}: {
  asset: Asset;
  width?: number;
  height?: number;
  className?: string;
}) {
  // Add Contentstack image params
  const src =
    width || height
      ? `${asset.url}?${width ? `width=${width}` : ""}${
          height ? `&height=${height}` : ""
        }`
      : asset.url;

  return (
    <Image
      src={src}
      alt={asset.title || asset.filename}
      width={width || asset.dimension?.width || 800}
      height={height || asset.dimension?.height || 600}
      className={className}
    />
  );
}
```

---

## TypeScript Types

```typescript
// types/contentstack.ts
import { Entry } from "@contentstack/delivery-sdk";

export interface Asset {
  uid: string;
  url: string;
  title: string;
  filename: string;
  dimension?: { width: number; height: number };
}

export interface PageEntry extends Entry {
  title: string;
  url: string;
  description?: string;
  featured_image?: Asset;
  blocks?: Array<{
    block: any;
    _metadata: { uid: string };
  }>;
  $?: Record<string, any>;
}

export interface BlogPost extends Entry {
  title: string;
  url: string;
  excerpt: string;
  content: string;
  published_date: string;
  author?: Author;
  featured_image?: Asset;
  $?: Record<string, any>;
}

export interface Author extends Entry {
  name: string;
  bio: string;
  avatar?: Asset;
}
```

---

## Next.js Config

```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.contentstack.io",
      },
      {
        protocol: "https",
        hostname: "**.contentstack.com",
      },
    ],
  },
};

export default nextConfig;
```

---

## Troubleshooting

### Hydration Errors

Ensure client components are properly marked with `"use client"` directive.

### Preview Not Working

1. Check HTTPS is enabled
2. Verify preview token is correct
3. Ensure site allows iframe embedding
4. Check `searchParams` is awaited (Next.js 15+)

### Images Not Loading

Add Contentstack domains to `next.config.ts` image configuration.

# Live Preview Concepts

Understanding Contentstack's Live Preview feature before implementation.

## What is Live Preview?

Live Preview lets content managers see changes **instantly before publishing**. When an editor opens an entry, the CMS generates a preview hash that links the editor with a website preview loaded in an iframe.

## How It Works

```
Editor opens entry in CMS
        ↓
CMS generates Live Preview hash
        ↓
Website loads in iframe
        ↓
Live Preview SDK initializes and connects to CMS
        ↓
Editor makes changes to content
        ↓
ssr:false → CMS sends data via postMessage, client re-fetches
ssr:true  → CMS refreshes iframe with query params, server reads them
```

**Important**: Live Preview is a development/preview feature only. It is never enabled in production builds.

## Key Concepts

### Live Preview Hash

A session-specific ID appended to preview URLs (e.g., `?live_preview=abc123`). Identifies the editor session and ensures the preview shows latest unpublished changes.

### Preview Token

A special API token (generated from **Settings → Tokens → Delivery Tokens**) that allows calling preview endpoints. Associated with a delivery token.

### Live Preview Utils SDK

JavaScript library (`@contentstack/live-preview-utils`) that connects CMS and frontend:
- Listens for entry-change events
- Injects updated content
- Adds edit buttons
- Supports edit tags

### Live Edit Tags

Special `data-cslp` attributes pointing to field paths:
```html
<h1 data-cslp="blog_post.blt123.en-us.title">Welcome!</h1>
```

The SDK reads these to highlight fields and show Edit buttons.

### The `ssr` Setting

The `ssr` setting in the Live Preview SDK controls **how the preview iframe receives content updates from the CMS**. This is NOT about your website's rendering strategy.

| Setting | Update Mechanism | What Happens |
|---------|------------------|--------------|
| `ssr: false` | postMessage | CMS sends change event → SDK triggers `onEntryChange()` callback → Your client code re-fetches and updates UI |
| `ssr: true` | Iframe refresh | CMS reloads iframe with query params (`?live_preview=hash&entry_uid=...&content_type_uid=...`) → Server reads params and fetches preview data |

**Note**: Your production website can use any rendering strategy (SSR, CSR, SSG, ISR). The `ssr` setting only affects Live Preview behavior during content editing.

## Prerequisites

### 1. Enable Live Preview in Contentstack

1. Navigate to **Settings → Environments**
2. Set **base URL** for each locale (e.g., `https://your-site.com`)
3. Tick **Enable Live Preview**
4. Select default preview environment
5. Save settings

### 2. Generate Preview Token

1. Go to **Settings → Tokens → Delivery Tokens**
2. Select or create a delivery token
3. Toggle **Create preview token**
4. Copy the preview token

### 3. Host Requirements

Your website must:
- **Use HTTPS** (required for iframe embedding)
- **Allow iframe embedding** (configure headers if needed)
- **Be publicly accessible** (Contentstack loads it in iframe)

**Hosting Options:**
- Contentstack Launch (recommended)
- Vercel, Netlify, AWS, etc.
- Local dev with tunneling (ngrok, Cloudflare Tunnel)

## Choosing the `ssr` Setting

### Use `ssr: false` when:
- Your preview pages fetch data **client-side** (useEffect, useSWR, etc.)
- You want instant updates without iframe refresh
- You're using `onEntryChange()` callback to re-fetch data

### Use `ssr: true` when:
- Your preview pages fetch data **server-side** (getServerSideProps, server components, etc.)
- Your server needs to read the `live_preview` query param to fetch preview content
- You can't easily re-fetch data client-side

**Remember**: This only affects preview behavior. Production doesn't use Live Preview at all.

## Region Hosts

| Region | REST Preview | GraphQL Preview |
|--------|--------------|-----------------|
| US | `rest-preview.contentstack.com` | `graphql-preview.contentstack.com` |
| EU | `eu-rest-preview.contentstack.com` | `eu-graphql-preview.contentstack.com` |
| Azure NA | `azure-na-rest-preview.contentstack.com` | `azure-na-graphql-preview.contentstack.com` |
| Azure EU | `azure-eu-rest-preview.contentstack.com` | `azure-eu-graphql-preview.contentstack.com` |
| GCP NA | `gcp-na-rest-preview.contentstack.com` | `gcp-na-graphql-preview.contentstack.com` |
| GCP EU | `gcp-eu-rest-preview.contentstack.com` | `gcp-eu-graphql-preview.contentstack.com` |

## SDK Version 3 Features

- **Mode Property**: `"preview"` for Live Preview, `"builder"` for Visual Builder
- **Edit Button Config**: Customizable position and behavior
- **Clean Production Tags**: `cleanCslpOnProduction` removes `data-cslp` in production

## Next Steps

- [CSR Implementation](./csr-mode.md) - Client-side rendering setup
- [SSR Implementation](./ssr-mode.md) - Server-side rendering setup
- [Framework Patterns](../frameworks/) - Next.js, Nuxt, Gatsby examples


# Live Preview: `ssr: true` Mode

Iframe refresh with query parameters for server-side data fetching.

## What This Mode Does

When `ssr: true`:
1. Editor makes changes in the CMS
2. CMS **refreshes the iframe** with query parameters appended to the URL:
   - `?live_preview=<hash>&entry_uid=<uid>&content_type_uid=<type>`
3. Your server reads these query params
4. Server uses the `live_preview` hash to fetch the preview (unpublished) content
5. Server renders the page with preview data

## When to Use `ssr: true`

- Your preview pages fetch data **server-side** (getServerSideProps, server components, API routes)
- Your server needs to read query params to know which preview content to fetch
- You can't easily trigger client-side re-fetches

## Installation

```bash
npm install @contentstack/delivery-sdk @contentstack/live-preview-utils
```

## Key Differences from `ssr: false`

| Aspect | `ssr: false` | `ssr: true` |
|--------|--------------|-------------|
| Update mechanism | postMessage | Iframe refresh with query params |
| How you get preview hash | SDK provides via `ContentstackLivePreview.hash` | Read from URL query params |
| Data fetching | Client re-fetches via `onEntryChange()` | Server reads params and fetches |
| Page refresh | No | Yes (iframe reloads) |
| Stack instance | Can be shared | **New per request** (to avoid cross-session issues) |

## Implementation Steps

### 1. Configure Stack

```typescript
// lib/contentstack.ts
import contentstack from "@contentstack/delivery-sdk";

export function createStack() {
  return contentstack.stack({
    apiKey: process.env.CONTENTSTACK_API_KEY!,
    deliveryToken: process.env.CONTENTSTACK_DELIVERY_TOKEN!,
    environment: process.env.CONTENTSTACK_ENVIRONMENT!,
    region: "us",
    live_preview: {
      enable: true,
      preview_token: process.env.CONTENTSTACK_PREVIEW_TOKEN,
      host: "rest-preview.contentstack.com",
    },
  });
}
```

### 2. Server-Side: Handle Preview Hash

**CRITICAL**: Create a new stack instance per request to avoid cross-session data.

```typescript
// Server-side handler
export async function getPageData(searchParams: URLSearchParams) {
  const stack = createStack(); // New instance per request
  
  const live_preview = searchParams.get("live_preview");
  const entry_uid = searchParams.get("entry_uid");
  const content_type_uid = searchParams.get("content_type_uid");

  // Apply preview query if hash exists
  if (live_preview) {
    stack.livePreviewQuery({
      live_preview,
      contentTypeUid: content_type_uid || "page",
      entryUid: entry_uid || "",
    });
  }

  const entry = await stack.contentType("page").entry("entry_uid").fetch();
  return entry;
}
```

### 3. Client-Side: Initialize SDK

```typescript
// components/LivePreviewInit.tsx
"use client";
import { useEffect } from "react";
import ContentstackLivePreview, { IStackSdk } from "@contentstack/live-preview-utils";
import { createStack } from "@/lib/contentstack";

export function LivePreviewInit() {
  useEffect(() => {
    const stack = createStack();
    
    ContentstackLivePreview.init({
      ssr: true, // SSR mode
      enable: true,
      mode: "preview",
      stackSdk: stack.config as IStackSdk,
      stackDetails: {
        apiKey: process.env.NEXT_PUBLIC_CONTENTSTACK_API_KEY!,
        environment: process.env.NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT!,
      },
      editButton: { enable: true },
    });
  }, []);

  return null;
}
```

### 4. Add to Layout

```tsx
// app/layout.tsx
import { LivePreviewInit } from "@/components/LivePreviewInit";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <LivePreviewInit />
        {children}
      </body>
    </html>
  );
}
```

## Express.js Example

```typescript
import express from "express";
import contentstack from "@contentstack/delivery-sdk";

const app = express();

app.get("*", async (req, res) => {
  // Create new stack per request
  const stack = contentstack.stack({
    apiKey: process.env.CONTENTSTACK_API_KEY!,
    deliveryToken: process.env.CONTENTSTACK_DELIVERY_TOKEN!,
    environment: process.env.CONTENTSTACK_ENVIRONMENT!,
    region: "us",
    live_preview: {
      enable: true,
      preview_token: process.env.CONTENTSTACK_PREVIEW_TOKEN,
      host: "rest-preview.contentstack.com",
    },
  });

  // Apply preview hash from query params
  if (req.query.live_preview) {
    stack.livePreviewQuery(req.query);
  }

  const entry = await stack.contentType("page").entry("entry_uid").fetch();
  
  // Add editable tags
  contentstack.Utils.addEditableTags(entry, "page", true);

  // Render template with entry data
  res.render("page", { entry });
});
```

## Next.js App Router Example

```typescript
// app/[slug]/page.tsx
import contentstack from "@contentstack/delivery-sdk";
import { createStack } from "@/lib/contentstack";

export default async function Page({ 
  params, 
  searchParams 
}: { 
  params: { slug: string };
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const stack = createStack();
  const { live_preview, entry_uid, content_type_uid } = await searchParams;

  // Apply preview query
  if (live_preview) {
    stack.livePreviewQuery({
      live_preview,
      contentTypeUid: content_type_uid || "page",
      entryUid: entry_uid || "",
    });
  }

  const entry = await stack.contentType("page").entry(params.slug).fetch();
  contentstack.Utils.addEditableTags(entry, "page", true);

  return (
    <div>
      <h1 {...(entry?.$ && entry?.$.title)}>{entry.title}</h1>
    </div>
  );
}
```

## GraphQL SSR Example

```typescript
import { request } from "graphql-request";

async function fetchPage(searchParams: URLSearchParams) {
  const hash = searchParams.get("live_preview");
  const isPreview = Boolean(hash);
  
  const host = isPreview 
    ? "graphql-preview.contentstack.com" 
    : "graphql.contentstack.com";

  const headers: Record<string, string> = {
    api_key: process.env.CONTENTSTACK_API_KEY!,
    access_token: process.env.CONTENTSTACK_DELIVERY_TOKEN!,
  };

  if (isPreview) {
    headers.live_preview = hash!;
    headers.preview_token = process.env.CONTENTSTACK_PREVIEW_TOKEN!;
    headers.include_applied_variants = "true";
  }

  const query = `
    query GetPage($url: String!) {
      allContentstackPage(where: { url: $url }) {
        nodes { uid title url content }
      }
    }
  `;

  return request(`https://${host}/graphql`, query, { url: "/" }, headers);
}
```

## Important Notes

### New Stack Per Request

**CRITICAL**: Always create a new stack instance for each request to avoid:
- Cross-session data leakage
- Cached preview content for wrong users
- Security issues

```typescript
// ❌ WRONG - Shared instance
const stack = createStack();

app.get("*", async (req, res) => {
  stack.livePreviewQuery(req.query); // Affects all requests!
});

// ✅ CORRECT - New instance per request
app.get("*", async (req, res) => {
  const stack = createStack();
  stack.livePreviewQuery(req.query);
});
```

### Edit Tags

Edit tags work the same as CSR:

```typescript
import contentstack from "@contentstack/delivery-sdk";

contentstack.Utils.addEditableTags(entry, "page", true, "en-us");
```

## Troubleshooting

### Page not refreshing on changes

1. Verify `ssr: true` is set in client initialization
2. Check SDK is initialized on client side
3. Verify CMS is configured with correct preview URL

### Query params not appearing

1. Check Live Preview is enabled in Contentstack environment settings
2. Verify the preview URL is correctly configured

### Wrong content shown

1. Ensure new stack instance per request (prevents cross-session data)
2. Check `livePreviewQuery` is called with the query params
3. Verify preview token is valid

### Edit buttons not showing

1. SDK must initialize on client side (even for SSR mode)
2. Editable tags must be added to entry
3. Check site loads correctly in iframe

## Important Note

**This is for preview only**. In production:
- Live Preview is disabled
- No `live_preview` query params are added
- Your site fetches published content normally

## Next Steps

- [CSR Mode](./csr-mode.md) - PostMessage-based alternative
- [Framework Patterns](../frameworks/) - Specific framework examples
# Contentstack Delivery SDK

Complete guide to using the TypeScript Delivery SDK (`@contentstack/delivery-sdk`).

## Installation

```bash
npm install @contentstack/delivery-sdk
```

## Stack Initialization

### Basic Configuration

```typescript
import contentstack from "@contentstack/delivery-sdk";

export const stack = contentstack.stack({
  apiKey: process.env.CONTENTSTACK_API_KEY!,
  deliveryToken: process.env.CONTENTSTACK_DELIVERY_TOKEN!,
  environment: process.env.CONTENTSTACK_ENVIRONMENT!,
  region: "us", // or "eu", "au", "azure-na", "azure-eu", "gcp-na", "gcp-eu"
});
```

### With Live Preview

```typescript
import contentstack from "@contentstack/delivery-sdk";

export const stack = contentstack.stack({
  apiKey: process.env.CONTENTSTACK_API_KEY!,
  deliveryToken: process.env.CONTENTSTACK_DELIVERY_TOKEN!,
  environment: process.env.CONTENTSTACK_ENVIRONMENT!,
  region: "us",
  live_preview: {
    enable: true,
    preview_token: process.env.CONTENTSTACK_PREVIEW_TOKEN,
    host: "rest-preview.contentstack.com",
  },
});
```

### Using Endpoints Package (Recommended)

The `@timbenniks/contentstack-endpoints` package (v2.1.0+) automatically resolves correct endpoints for all regions:

```bash
npm install @timbenniks/contentstack-endpoints
```

**Simple approach** (recommended):

```typescript
import contentstack from "@contentstack/delivery-sdk";
import { getContentstackEndpoints } from "@timbenniks/contentstack-endpoints";

// omitHttps: true removes https:// prefix (needed for SDK host parameter)
const endpoints = getContentstackEndpoints(
  process.env.CONTENTSTACK_REGION || "us",
  true // omitHttps = true
);

export const stack = contentstack.stack({
  apiKey: process.env.CONTENTSTACK_API_KEY!,
  deliveryToken: process.env.CONTENTSTACK_DELIVERY_TOKEN!,
  environment: process.env.CONTENTSTACK_ENVIRONMENT!,
  region: process.env.CONTENTSTACK_REGION || "us",
  live_preview: {
    enable: true,
    preview_token: process.env.CONTENTSTACK_PREVIEW_TOKEN,
    host: endpoints.contentPreview, // Already without https://
  },
});
```

**With region validation** (if you need explicit type checking):

```typescript
import contentstack from "@contentstack/delivery-sdk";
import {
  getContentstackEndpoints,
  getRegionForString,
} from "@timbenniks/contentstack-endpoints";

const region = getRegionForString(process.env.CONTENTSTACK_REGION || "us");
// omitHttps: true removes https:// prefix (needed for SDK host parameter)
const endpoints = getContentstackEndpoints(region, true);

export const stack = contentstack.stack({
  apiKey: process.env.CONTENTSTACK_API_KEY!,
  deliveryToken: process.env.CONTENTSTACK_DELIVERY_TOKEN!,
  environment: process.env.CONTENTSTACK_ENVIRONMENT!,
  region: region,
  live_preview: {
    enable: true,
    preview_token: process.env.CONTENTSTACK_PREVIEW_TOKEN,
    host: endpoints.contentPreview, // Already without https://
  },
});
```

**Available endpoint properties:**

- `endpoints.contentDelivery` - REST CDN endpoint
- `endpoints.contentManagement` - Management API endpoint
- `endpoints.graphqlDelivery` - GraphQL endpoint
- `endpoints.contentPreview` - REST Preview endpoint
- `endpoints.graphqlPreview` - GraphQL Preview endpoint

**Note**: When `omitHttps: true` is passed, all endpoints return domains without `https://` prefix, which is what SDKs expect for the `host` parameter.

See [Regions Guide](../concepts/regions.md) for complete region configuration details.

## Fetching Entries

### Single Entry by UID

```typescript
const entry = await stack.contentType("blog_post").entry("entry_uid").fetch();
```

### With Locale

```typescript
const entry = await stack
  .contentType("blog_post")
  .entry("entry_uid")
  .language("fr-fr")
  .fetch();
```

### With References

```typescript
const entry = await stack
  .contentType("blog_post")
  .entry("entry_uid")
  .includeReference(["author", "category"])
  .fetch();

// Access referenced entries
console.log(entry.author.title);
console.log(entry.category.title);
```

### Multiple Entries

```typescript
const result = await stack.contentType("blog_post").entry().query().find();

console.log(result.entries); // Array of entries
console.log(result.count); // Total count (if includeCount() was called)
```

## Query Building

### Basic Query

```typescript
const result = await stack.contentType("blog_post").entry().query().find();
```

### Filtering with Where

```typescript
import { QueryOperation } from "@contentstack/delivery-sdk";

const result = await stack
  .contentType("blog_post")
  .entry()
  .query()
  .where("title", QueryOperation.EQUALS, "My Post")
  .find();
```

### Multiple Conditions (AND)

```typescript
const result = await stack
  .contentType("blog_post")
  .entry()
  .query()
  .where("category", QueryOperation.EQUALS, "tech")
  .where("published_date", QueryOperation.LESS_THAN_OR_EQUAL, "2024-01-01")
  .find();
```

### Complex Queries

```typescript
const result = await stack
  .contentType("blog_post")
  .entry()
  .query()
  .addQuery({
    $or: [
      { category: { $in: ["tech", "design"] } },
      { tags: { $regex: "javascript", $options: "i" } },
    ],
  })
  .find();
```

### Query Operations

```typescript
import { QueryOperation } from "@contentstack/delivery-sdk";

QueryOperation.EQUALS; // ==
QueryOperation.NOT_EQUAL; // !=
QueryOperation.GREATER_THAN; // >
QueryOperation.GREATER_THAN_OR_EQUAL; // >=
QueryOperation.LESS_THAN; // <
QueryOperation.LESS_THAN_OR_EQUAL; // <=
QueryOperation.IN; // in array
QueryOperation.NOT_IN; // not in array
QueryOperation.EXISTS; // field exists
QueryOperation.CONTAINS; // contains string
QueryOperation.NOT_CONTAINS; // does not contain
```

### Sorting

```typescript
// Ascending
.ascending("published_date")

// Descending
.descending("published_date")

// Multiple
.ascending("category").descending("published_date")
```

### Pagination

```typescript
const result = await stack
  .contentType("blog_post")
  .entry()
  .query()
  .skip(0)
  .limit(10)
  .includeCount()
  .find();

// result.entries.length = current page
// result.count = total matching entries
```

### Field Selection

```typescript
// Only specific fields
.only(["title", "url", "published_date"])

// Exclude fields
.except(["internal_notes", "draft_content"])
```

## Working with Assets

```typescript
// Fetch single asset
const asset = await stack.asset("asset_uid").fetch();
console.log(asset.url, asset.title, asset.filename);

// Query assets
const result = await stack
  .asset()
  .query()
  .where("content_type", QueryOperation.EQUALS, "image/jpeg")
  .find();
```

## TypeScript Support

```typescript
import contentstack, { Entry } from "@contentstack/delivery-sdk";

interface BlogPost extends Entry {
  title: string;
  url: string;
  content: string;
  author: Author;
  published_date: string;
}

interface Author extends Entry {
  name: string;
  bio: string;
  avatar?: Asset;
}

interface Asset {
  uid: string;
  url: string;
  title: string;
  filename: string;
  dimension?: { width: number; height: number };
}

// Type-safe fetch
const result = await stack.contentType("blog_post").entry().query().find();
const entries = result.entries as BlogPost[];
```

## Error Handling

```typescript
try {
  const entry = await stack.contentType("blog_post").entry("entry_uid").fetch();
  return entry;
} catch (error) {
  if (error instanceof Error) {
    console.error("Error fetching entry:", error.message);
  }
  return null;
}
```

## Live Preview Integration

### Apply Live Preview Query (`ssr: true` mode)

When using `ssr: true`, the CMS refreshes the iframe with query params. Read them and apply:

```typescript
// CMS adds: ?live_preview=hash&entry_uid=...&content_type_uid=...
const { live_preview, entry_uid, content_type_uid } = searchParams;

if (live_preview) {
  stack.livePreviewQuery({
    live_preview,
    contentTypeUid: content_type_uid || "blog_post",
    entryUid: entry_uid || "",
  });
}

const entry = await stack.contentType("blog_post").entry("entry_uid").fetch();
```

### Add Editable Tags

```typescript
import contentstack from "@contentstack/delivery-sdk";

const entry = await stack.contentType("blog_post").entry("entry_uid").fetch();

// Add editable tags for Live Preview
contentstack.Utils.addEditableTags(entry, "blog_post", true, "en-us");

// In JSX:
<h1 {...(entry?.$ && entry?.$.title)}>{entry.title}</h1>;
```

## Advanced Configuration

### Custom Headers

```typescript
const stack = contentstack.stack({
  // ... basic config
  headers: {
    "X-Custom-Header": "custom-value",
  },
});
```

### Retry Configuration

```typescript
const stack = contentstack.stack({
  // ... basic config
  retryOptions: {
    retryDelayOptions: { base: 1000 },
    maxRetries: 3,
  },
});
```

## Helper Functions Pattern

```typescript
// lib/contentstack.ts
import contentstack, { QueryOperation } from "@contentstack/delivery-sdk";

export const stack = contentstack.stack({
  apiKey: process.env.CONTENTSTACK_API_KEY!,
  deliveryToken: process.env.CONTENTSTACK_DELIVERY_TOKEN!,
  environment: process.env.CONTENTSTACK_ENVIRONMENT!,
  region: "us",
});

export async function getEntryByUrl(contentType: string, url: string) {
  const result = await stack
    .contentType(contentType)
    .entry()
    .query()
    .where("url", QueryOperation.EQUALS, url)
    .find();
  return result.entries[0] || null;
}

export async function getEntries(
  contentType: string,
  options?: {
    limit?: number;
    skip?: number;
    references?: string[];
  }
) {
  const query = stack.contentType(contentType).entry().query();

  if (options?.limit) query.limit(options.limit);
  if (options?.skip) query.skip(options.skip);
  if (options?.references) query.includeReference(options.references);

  return query.includeCount().find();
}
```

## Best Practices

1. **Create single stack instance** - Reuse across your application
2. **Use environment variables** - Never hardcode credentials
3. **Handle errors gracefully** - Wrap API calls in try-catch
4. **Use TypeScript** - Define interfaces for type safety
5. **Include only needed references** - Keep includes under 10
6. **Implement pagination** - Don't fetch all entries at once
# Package Versions & Compatibility

This documentation is tested and verified with the following package versions.

## Core Packages

| Package                            | Recommended Version | Notes                   |
| ---------------------------------- | ------------------- | ----------------------- |
| `@contentstack/delivery-sdk`       | `^4.10.3`           | TypeScript Delivery SDK |
| `@contentstack/live-preview-utils` | `^4.1.2`            | Live Preview SDK v4     |
| `@contentstack/utils`              | `^1.6.2`            | Utility functions       |
| `@contentstack/app-sdk`            | `^2.3.4`            | Developer Hub App SDK   |

## CLI & Plugin Development

| Package                       | Recommended Version | Notes                  |
| ----------------------------- | ------------------- | ---------------------- |
| `@contentstack/cli`           | `^1.52.0`           | Contentstack CLI       |
| `@contentstack/cli-command`   | `^1.6.1`            | CLI command base class |
| `@contentstack/cli-utilities` | `^1.14.4`           | CLI utility functions  |
| `@contentstack/management`    | `^1.25.1`           | Management SDK         |
| `@oclif/core`                 | `^4.8.0`            | oclif framework        |

## Framework Integrations

| Package                      | Recommended Version | Notes                |
| ---------------------------- | ------------------- | -------------------- |
| `gatsby-source-contentstack` | `^5.4.0`            | Gatsby source plugin |

## Utilities

| Package                              | Recommended Version | Notes                             |
| ------------------------------------ | ------------------- | --------------------------------- |
| `@timbenniks/contentstack-endpoints` | `^2.1.0`            | Region endpoint resolution helper |

## Runtime Requirements

| Requirement | Version    |
| ----------- | ---------- |
| Node.js     | `>=20.0.0` |
| npm         | `>=10.0.0` |

## Installation Commands

### For Content Delivery (Websites/Apps)

```bash
npm install @contentstack/delivery-sdk @contentstack/live-preview-utils
```

### For CLI Plugin Development

```bash
npm install @contentstack/cli-command @contentstack/cli-utilities @contentstack/management @oclif/core
```

### For Developer Hub Apps

```bash
npm install @contentstack/app-sdk
```

## Version Compatibility Notes

### Live Preview Utils v4

Version 4.x features:

- `mode` property (`"preview"` or `"builder"`)
- Improved Edit button configuration
- `cleanCslpOnProduction` option
- Better TypeScript support
- Enhanced postMessage handling

### Delivery SDK v4

Version 4.x features:

- Full TypeScript support
- Improved query builder
- Better error handling
- `QueryOperation` enum for type-safe queries
- Enhanced Live Preview integration

## Checking Installed Versions

```bash
# Check all Contentstack packages
npm list | grep contentstack

# Check specific package
npm list @contentstack/delivery-sdk
```

## Updating Packages

```bash
# Update to latest compatible versions
npm update @contentstack/delivery-sdk @contentstack/live-preview-utils

# Check for outdated packages
npm outdated
```