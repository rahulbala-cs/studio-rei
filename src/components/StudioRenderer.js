"use client";

import "@/lib/studio";
import { onEntryChange } from "@/lib/cstack";
import { usePersonalize } from "@/lib/personalize.context";
import {
  StudioComponent,
  useCompositionData,
} from "@contentstack/studio-react";
import { useEffect, useRef, useState } from "react";

/**
 * StudioRenderer Component
 * 
 * Renders Studio compositions with support for:
 * 1. Composition UID lookup (for embedded sections or specific compositions)
 * 2. URL-based lookup (for dynamic pages)
 * 3. Studio Editor mode (when editing via Visual Builder)
 * 
 * Key: searchParams/searchQuery must be passed to the hook for Studio to work!
 * Studio passes live_preview, content_type_uid, entry_uid etc. via URL params
 * which the SDK uses to fetch the correct composition being edited.
 * 
 * @param {Object} props
 * @param {string} [props.compositionUid] - Content type UID for Studio compositions
 * @param {string} [props.url] - URL path to look up composition
 * @param {Object} [props.searchParams] - Next.js search params (contains Studio params)
 * @param {string} [props.locale] - Locale for localized content
 */
export default function StudioRenderer(props) {
  const searchParams = props.searchParams || {};
  const debounceTimerRef = useRef(null);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

  const safeStringify = (value) => {
    try {
      const seen = new WeakSet();
      return JSON.stringify(
        value,
        (key, val) => {
          if (val instanceof Error) {
            return {
              name: val.name,
              message: val.message,
              stack: val.stack,
              ...val,
            };
          }

          if (typeof val === "object" && val !== null) {
            if (seen.has(val)) return "[Circular]";
            seen.add(val);
          }

          return val;
        },
        2
      );
    } catch (err) {
      return String(value);
    }
  };

  const personalizeSDK = usePersonalize();

  // Get variant alias from the Personalize Edge SDK (same approach as cstack.js)
  // Falls back to URL search params for Studio Visual Builder preview
  const variantAlias = personalizeSDK
    ? personalizeSDK.getVariantAliases().join(',') || undefined
    : searchParams?.variantAlias || undefined;

  // Detect Studio editor mode from search params
  const isStudioMode = !!(
    searchParams?.live_preview ||
    searchParams?.content_type_uid ||
    searchParams?.entry_uid
  );

  // Build fetch options according to SDK documentation
  // searchQuery is passed in the first argument, not as an option
  const fetchOptions = {
    // CRITICAL: Pass searchQuery for Studio to resolve composition in edit mode
    searchQuery: searchParams,
  };

  // Add compositionUid if provided
  if (props.compositionUid) {
    fetchOptions.compositionUid = props.compositionUid;
  }

  // Add URL for URL-based lookup (published pages)
  if (props.url) {
    fetchOptions.url = props.url;
  }

  // Fetch composition data
  const { specOptions, isLoading, error, refetchSpec } = useCompositionData(
    fetchOptions,
    {
      variantAlias: variantAlias,
      /**
       * Ensure `BASE.locale` is always present for connected/template entries.
       *
       * Studio uses `only` projections derived from bindings; if `locale` is not
       * part of those bindings, the template entry can be returned without a
       * `locale` field. That makes CSLP tags default to "en-us", which causes
       * Visual Builder to treat tags as invalid (and can lead to 422s when the
       * editor tries to resolve entries by locale).
       */
      extendQuery: {
        bags_gears: {
          // Note: Studio generates `only` projections from binding paths. When an
          // image binding is created against an asset URL field (e.g.
          // `main_product_image.url`), the generated projection can become
          // `only: ["main_product_image.url"]` which does not reliably return the
          // asset object from the Delivery API. Adding the parent field ensures
          // the asset object is present so `.url` bindings resolve in Visual Builder.
          only: ["locale", "main_product_image", "lifestyle_hero_image"],
        },
        bags: {
          only: ["locale", "main_product_image", "lifestyle_hero_image"],
        },
      },
    }
  );

  // Mark as "loaded once" so we don't blank out the canvas on subsequent refetches.
  useEffect(() => {
    if (specOptions?.spec && !isLoading && !hasLoadedOnce) {
      setHasLoadedOnce(true);
    }
  }, [specOptions?.spec, isLoading, hasLoadedOnce]);

  // Reset when switching composition target (mostly relevant if this component is reused).
  useEffect(() => {
    setHasLoadedOnce(false);
  }, [props.url, props.compositionUid]);

  // Keep Studio compositions in sync when editors update connected entries via forms.
  // Debounced to avoid flashing/unmounting on every keystroke.
  useEffect(() => {
    if (!isStudioMode) return;

    const unsubscribe = onEntryChange(() => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      debounceTimerRef.current = setTimeout(() => {
        refetchSpec();
      }, 300);
    });

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      if (typeof unsubscribe === "function") {
        unsubscribe();
      }
    };
  }, [isStudioMode, refetchSpec]);

  // Loading state
  // Only show the loading screen on the initial load. During refetches, keep rendering
  // the existing spec to avoid a "page reload" feel inside Visual Builder.
  if (isLoading && !hasLoadedOnce) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 200,
          width: "100%",
        }}
      >
        <div
          className="loader"
          style={{
            border: "4px solid #f3f3f3",
            borderTop: "4px solid #999",
            borderRadius: "50%",
            width: 32,
            height: 32,
            animation: "spin 1s linear infinite",
            marginBottom: 12,
          }}
        />
        <span style={{ color: "#666", fontSize: 16 }}>Loading...</span>
        <style>
          {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
        </style>
      </div>
    );
  }

  // Error state
  if (error) {
    const errorId = error?.id;
    const canFallback = typeof error?.canFallback === "function" ? error.canFallback() : false;

    // If we already have a spec, keep rendering it and avoid blanking the canvas.
    // This prevents the Visual Builder iframe from feeling like it "reloads" on transient fetch errors.
    if (specOptions?.spec) {
      console.log("Studio composition refetch error (keeping last good spec):", error);
      return <StudioComponent specOptions={specOptions} />;
    }

    // Show a user-friendly message in Studio mode
    if (isStudioMode) {
      console.error("Studio mode - composition loading error:", error);

      // If this is a brand-new URL with no saved composition, show the builder-friendly empty state.
      if (errorId === "COMPOSITION_NOT_FOUND" || canFallback) {
        return (
          <div
            style={{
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
            }}
          >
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
            {process.env.NODE_ENV === "development" && (
              <details style={{ marginTop: 24, color: "#666", fontSize: 12 }}>
                <summary style={{ cursor: "pointer" }}>Debug Info</summary>
                <pre style={{ 
                  textAlign: "left", 
                  backgroundColor: "#f0f0f0", 
                  padding: 12, 
                  borderRadius: 4,
                  overflow: "auto",
                  maxWidth: 500
                }}>
                  {safeStringify({ errorId, error, searchParams, fetchOptions })}
                </pre>
              </details>
            )}
          </div>
        );
      }

      return (
        <div
          style={{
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
          }}
        >
          <div style={{ fontSize: 56, marginBottom: 20 }}>🎨</div>
          <h2 style={{ margin: 0, marginBottom: 12, color: "#333", fontWeight: 500 }}>
            Couldn’t load this composition
          </h2>
          <p style={{ 
            margin: 0, 
            color: "#666", 
            textAlign: "center", 
            maxWidth: 420,
            lineHeight: 1.6 
          }}>
            The Visual Builder couldn’t fetch connected data for this layout.
            Open the debug panel below to see the exact error payload.
          </p>
          {process.env.NODE_ENV === "development" && (
            <details style={{ marginTop: 24, color: "#666", fontSize: 12 }}>
              <summary style={{ cursor: "pointer" }}>Debug Info</summary>
              <pre style={{ 
                textAlign: "left", 
                backgroundColor: "#f0f0f0", 
                padding: 12, 
                borderRadius: 4,
                overflow: "auto",
                maxWidth: 500
              }}>
                {safeStringify({ errorId, error, searchParams, fetchOptions })}
              </pre>
            </details>
          )}
        </div>
      );
    }

    // For published pages, silently hide the zone if no composition has been created yet
    if (errorId === "COMPOSITION_NOT_FOUND" || canFallback) {
      return null;
    }

    // Other errors — render nothing on published pages to avoid breaking the layout
    return null;
  }

  // Render the composition
  return <StudioComponent specOptions={specOptions} />;
}
