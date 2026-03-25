## Issues & Fixes (Studio / Visual Builder)

This document records the issues encountered while integrating Contentstack
Studio + Visual Builder, why they happened, and what changes fixed them.

### Summary (all issues)

| ID | Issue | Symptoms | Root cause | Fix | Files changed |
| --- | --- | --- | --- | --- | --- |
| G-1 | **Image previews don’t render in Visual Builder when `imageurl` is bound to a field path** | Images show in Studio canvas + actual site, but VB preview shows empty/placeholder when the image prop is linked to a field like `main_product_image.url`. Selecting from Asset works. | Studio SDK builds Delivery API queries using **`only` projections derived from bindings**; a dotted projection like `main_product_image.url` does **not reliably return the full asset object**, so `.url` resolution fails in VB. | Force-include the **parent asset field** in `extendQuery.only` for connected content types; harden components to accept `imageurl` as string or asset-like object. | `src/components/StudioRenderer.js`, `src/components/studio/image-banner.js`, `src/components/studio/feature-card.js` (and `spotlight-hero` already handled object shapes) |
| G-2 | **Hard to debug “composition won’t load” failures inside VB** | Generic “Ready to Build” UI even when the real problem is fetch/connected-data failure; hard to inspect error payload (circular refs, Error objects). | Errors returned by Studio hooks can contain non-serializable payloads / circular references; prior UI didn’t differentiate “no composition exists” vs “fetch failed”. | Added `safeStringify` debug serializer + conditional UX: show “Ready to Build” only for brand-new compositions (`COMPOSITION_NOT_FOUND` / `canFallback`), otherwise show a clear failure state with debug panel (dev only). | `src/components/StudioRenderer.js` |
| S2-1 | **"Composition not found" for new pages** | Creating new pages in Studio showed "composition not found"; couldn't drag components | `StudioRenderer` wasn't passing `searchParams` correctly to `useCompositionData`; Studio needs URL params (`live_preview`, `content_type_uid`, etc.) to identify the composition being edited | Pass `searchQuery: searchParams` directly in fetch options | `src/components/StudioRenderer.js` |
| S2-2 | **404 for nested Studio URLs** | `/campaign` worked, `/campaign/product-slug` returned 404 | Dynamic route was `[all-pages]` (single segment) instead of catch-all `[...all-pages]` | Renamed route folder to `[...all-pages]` and updated page to join slug segments | `src/app/[locale]/(configured)/[...all-pages]/page.js` |
| S2-3 | **"Ready to Build" for saved compositions** | Composed pages showed empty builder state instead of rendered components; API returned 422 errors | Route was incorrectly passing `compositionUid={searchParams.content_type_uid}` — in VB, `content_type_uid` is the content type ("compositions"), not the composition UID | Removed `compositionUid` prop; rely solely on `url` for URL-pattern-based composition lookup | `src/app/[locale]/(configured)/[...all-pages]/page.js` |
| S2-4 | **Invalid CSLP tags / no form sync** | VB showed "invalid cslp tags"; form edits didn't sync to canvas | Studio template queries omitted `locale` field (not in bindings), causing CSLP tags to default to `en-us` | Added `extendQuery` to force `locale` in projections; wired `onEntryChange` → `refetchSpec()` | `src/components/StudioRenderer.js` |
| S2-5 | **Full page reload on every sync** | Every form edit caused canvas to blank and show loading spinner | `StudioRenderer` returned loading UI during refetch instead of keeping stale content | Implemented stale-while-revalidate: only show loader on first load; debounced refetch (300ms) | `src/components/StudioRenderer.js` |
| S2-6 | **Image shows placeholder in VB** | Spotlight Hero image rendered in browser but showed placeholder inside Visual Builder | Component expected `image` to be a string URL; Studio can pass asset objects (`{url: ...}`) | Updated component to resolve `imageUrl` from string or object shapes | `src/components/studio/spotlight-hero.js` |
| S2-7 | **Price prop won't bind to number field** | Couldn't link SpotlightHero `price` to CMS number field | Prop type was `string`; VB won't bind string props to number fields | Changed prop type to `number`; component formats as currency | `src/lib/studio/register-components.js`, `src/components/studio/spotlight-hero.js` |
| S2-8 | **"featured" section at wrong position** | Homepage "featured" Studio section kept moving to the end | `StudioRenderer` call was inside modular blocks loop | Moved `StudioRenderer` outside the loop to a fixed position | `src/app/[locale]/(configured)/page.js` |
| S2-9 | **JSX parse error in bags/page.js** | `next lint` failed with parsing error at line 58 | Tailwind arbitrary value `bg-[url("data:...")]` with quotes/special chars broke JSX parser | Replaced inline SVG data URL with a simpler overlay pattern | `src/app/[locale]/(configured)/bags/page.js` |
| S3-1 | **"Failed to fetch connected data" when nesting repeater → condition-block → repeater** | Composition renders on the frontend URL, but **fails inside Studio/VB**. Console error: `FETCHING_CONNECTED_DATA_FAILED` / "Failed to fetch connected data". | Studio SDK derives Delivery API query projections (**`only` / `includeReference`**) from binding paths. With nested repeaters inside modular-block condition blocks, the derived `only[BASE][]` projections can include **invalid top-level fields** (e.g. modular-block keys like `faq_section` or leaf repeater fields like `question`). That breaks the **template/connected entry** fetch and the renderer never gets data to resolve bindings. | In Studio/VB contexts, prefer correctness over projections: use a Studio-only Contentstack Stack that **no-ops `.only()`** so the connected/template entry fetches the full entry (and bindings resolve locally). | `src/lib/studio/create-studio-stack.js`, `src/lib/studio/index.js` |

---

### Details

#### G-1) Image previews missing in Visual Builder for template-bound `imageurl`

- **Repro**
	- In Studio, add a component with an `imageurl` prop (e.g. `image-banner`, `spotlight-hero`)
	- Bind the prop to a connected entry field path like `main_product_image.url`
	- Result: **VB preview does not show the image**, even though Studio canvas / published site might.
	- Control: If you instead **pick an Asset** (static URL), it previews correctly.

- **Why it happened**
	- Visual Builder needs to fetch connected/template entry data to resolve bindings.
	- The Studio SDK generates Delivery API queries by analyzing bindings and creating
		- `includeReference(...)` paths
		- `only(...)` projections
	- For asset URL fields, a dotted projection like `main_product_image.url` is not a safe way
		to guarantee the asset object is returned; the binder then fails to compute `src`.

- **Fix implemented**
	- Added `extendQuery` projections to always include:
		- `locale` (already required for CSLP/tag correctness in some setups)
		- the **parent asset field** `main_product_image` so `main_product_image.url` exists
	- Hardened Studio components to accept multiple `imageurl` shapes:
		- `string` URL
		- `object` with `.url` / `.image?.url` / `.asset?.url`

- **How to extend this fix (future-proofing)**
	- If you bind images from other fields/content types (e.g. `hero_image.url`,
		`banner_image.url`, `thumbnail.url`, etc.), add their **parent field names**
		to `extendQuery[contentTypeUid].only`.
	- Example pattern: if you bind `foo.bar_image.url`, include `foo.bar_image` (or `bar_image`
		depending on schema shape) in the `only` list.

#### G-2) Better error diagnostics inside Visual Builder

- **Goal**
	- Distinguish:
		- "This URL has no saved composition yet" (expected in builder)
		- "A real fetch/resolution error happened" (action required)
	- Provide a copy-pastable debug payload in dev without crashing on circular structures.

- **Fix implemented**
	- Added `safeStringify` for debug rendering.
	- Added conditional UI:
		- `COMPOSITION_NOT_FOUND` / `canFallback() === true` → "Ready to Build"
		- otherwise → explicit error message + Debug Info panel in development.

---

### Session 2: Studio Integration & Visual Builder Fixes

#### S2-1) "Composition not found" when creating new pages

**Repro:** Create a new page in Studio → Canvas shows "composition not found" → Can't add components.

**Why:** When Studio opens a composition for editing, it appends query params like `live_preview`, `content_type_uid`, `entry_uid`, `studio-composition` to the iframe URL. The `useCompositionData` hook uses these to fetch the correct composition spec from Studio's parent frame. If `searchParams` isn't passed, the SDK can't identify what's being edited.

**Fix:**
```js
// StudioRenderer.js
const fetchOptions = {
  searchQuery: searchParams,  // CRITICAL: Pass search params
  url: props.url,
};
const { specOptions, isLoading, error, refetchSpec } = useCompositionData(fetchOptions, options);
```

---

#### S2-2) 404 for nested Studio page URLs

**Repro:** Studio composition with URL pattern `/campaign/*` → `/campaign` loads → `/campaign/product-slug` returns 404.

**Why:** Next.js dynamic route `[all-pages]` only matches **single** path segments. For `/campaign/product-slug`, you need a catch-all route `[...all-pages]`.

**Fix:**
```
Before: src/app/[locale]/(configured)/[all-pages]/page.js
After:  src/app/[locale]/(configured)/[...all-pages]/page.js
```
```js
// [...all-pages]/page.js
const { "all-pages": slugSegments } = params;
const slugArray = Array.isArray(slugSegments) ? slugSegments : [slugSegments];
const url = "/" + slugArray.join("/");
```

---

#### S2-3) "Ready to Build" shown for saved compositions

**Repro:** Open a composed page in VB → Shows empty "Ready to Build" state → Console shows 422 errors.

**Why:** The route was passing:
```js
<StudioRenderer compositionUid={searchParams.content_type_uid} ... />
```
In VB, `content_type_uid` = `"compositions"` (the content type), not the actual composition UID. When `useCompositionData` receives a `compositionUid`, it fetches **only by UID** and ignores `url`. Result: wrong/empty composition fetched.

**Fix:** Remove `compositionUid` prop for URL-based pages:
```js
<StudioRenderer url={url} searchParams={searchParams} locale={locale} />
```

---

#### S2-4) Invalid CSLP tags / form changes don't sync

**Repro:** Edit form fields in VB → Canvas doesn't update → Hover on elements shows "invalid cslp tags" → Network shows 422 on entry fetch with `locale=en-us`.

**Why:** 
1. Studio generates API projections from bindings. If `locale` isn't bound anywhere, it's not fetched.
2. CSLP tags use the entry's `locale` to build the tag path. Missing `locale` → defaults to `en-us` → API 422 if entry locale is different.
3. Live Preview `onEntryChange` wasn't wired to `refetchSpec()`.

**Fix:**
```js
// StudioRenderer.js
extendQuery: {
  bags_gears: { only: ["locale", "main_product_image"] },
  bags: { only: ["locale", "main_product_image"] },
},

// Wire live preview sync
useEffect(() => {
  onEntryChange(() => refetchSpec());
}, [refetchSpec]);
```

---

#### S2-5) Full reload on every form edit

**Repro:** Type in a form field → Canvas goes blank with spinner → Re-renders → Feels slow/jarring compared to code-driven pages.

**Why:** `StudioRenderer` showed loading UI whenever `isLoading` was true, even during refetches after initial load.

**Fix:** Stale-while-revalidate pattern:
```js
const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

// Only show loading on first load
if (isLoading && !hasLoadedOnce) {
  return <LoadingUI />;
}

// On success, mark as loaded
useEffect(() => {
  if (specOptions?.spec && !hasLoadedOnce) {
    setHasLoadedOnce(true);
  }
}, [specOptions?.spec]);

// Debounce refetch to avoid rapid-fire updates
const debouncedRefetch = useCallback(() => {
  clearTimeout(debounceTimerRef.current);
  debounceTimerRef.current = setTimeout(() => refetchSpec(), 300);
}, [refetchSpec]);
```

---

#### S2-6) Image placeholder in Visual Builder

**Repro:** Bind `image` prop to `main_product_image.url` → Browser preview shows image → VB shows placeholder.

**Why:** Component expected `image` to be a string. Studio can pass:
- `string` (direct URL)
- `object` like `{ url: "..." }` or `{ image: { url: "..." } }`

**Fix:**
```js
// spotlight-hero.js
const resolveImageUrl = (img) => {
  if (!img) return null;
  if (typeof img === 'string') return img;
  return img.url || img.image?.url || img.asset?.url || null;
};
const imageUrl = resolveImageUrl(image);
```

---

#### S2-7) Price prop can't bind to number field

**Repro:** Try to bind SpotlightHero `price` to CMS `price` field (number) → VB doesn't allow it.

**Why:** Prop was registered as `type: 'string'`. VB enforces type compatibility.

**Fix:**
```js
// register-components.js
price: {
  type: 'number',  // Changed from 'string'
  displayName: 'Price',
  defaultValue: 169,
},

// spotlight-hero.js
const formattedPrice = typeof price === 'number' 
  ? `$${price % 1 === 0 ? price : price.toFixed(2)}`
  : price;
```

---

#### S2-8) "featured" section position issue

**Repro:** Homepage "featured" composition section renders at the bottom instead of between modular blocks and footer.

**Why:** `StudioRenderer` was called inside the modular blocks `.map()` loop, causing unpredictable positioning.

**Fix:** Moved to a fixed position outside the loop:
```jsx
{/* Modular blocks loop */}
{entry?.modular_blocks.map((block, index) => (...))}

{/* Fixed position for featured section */}
<StudioRenderer compositionUid="featured" searchParams={searchParamsObj} locale={params.locale} />

<Footer />
```

---

#### S2-9) JSX parse error from Tailwind arbitrary value

**Repro:** `npm run lint` fails with "Unexpected token" at line 58 in `bags/page.js`.

**Why:** Tailwind arbitrary value syntax with embedded SVG data URL:
```jsx
className="bg-[url(\"data:image/svg+xml,...\")]"
```
The nested quotes and special characters broke the JSX parser.

**Fix:** Replaced with a simple CSS-based pattern or inline style.

---

### Session 3: Nested repeater + condition-block breaks connected data fetch (Studio/VB)

#### S3-1) "Failed to fetch connected data" with nested repeater inside modular condition blocks

- **Repro (minimal structure)**
	- Outer `repeater` bound to a template array (e.g. `supplementary_content`)
	- Inside it, a `condition-block` with `metadata.condition.type = "modular_block"`
	- Inside that condition, a section component
	- Inside the section, another `repeater` bound to a child array (e.g. `faq_items`)
	- Bind child props using `repeater` bindings (e.g. `question`, `answer`)

- **Why it happened (in this repo)**
	- The Studio SDK calculates what to fetch for the connected/template entry by traversing
		the composition UI JSON and collecting binding paths.
	- Nested repeater + modular condition-block patterns can produce invalid `only` paths
		for the Delivery API (because some collected keys are not valid as `BASE` fields).
	- Result: the connected/template entry request fails and Studio/VB shows a blank/error
		state, even though the published site can still render (it’s not using the same
		Studio SDK projection logic).

- **Fix implemented**
	- Added a Studio-specific stack wrapper that disables `.only(...)` when inside Studio/VB:
		- Detection: iframe (`window.self !== window.top`) or VB URL params (`live_preview`,
			`content_type_uid`, `entry_uid`)
		- Effect: connected/template entry fetches **full entry** in Studio/VB, avoiding
			bad `only` projections.
	- Wired Studio SDK initialization to use the Studio stack instead of the app’s general
		Contentstack stack.

- **Tradeoff**
	- Studio/VB fetches more data (no projections), but this is limited to builder contexts.
	- Published pages and non-Studio queries are unaffected.


