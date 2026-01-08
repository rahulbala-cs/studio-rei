import StudioRenderer from "@/components/StudioRenderer";

/**
 * Catch-All Dynamic Route for Studio-built pages
 * 
 * This route handles ANY URL path created in Studio, including nested paths:
 * - /campaign → ["campaign"]
 * - /campaign/product-name → ["campaign", "product-name"]
 * - /landing/summer/2024/promo → ["landing", "summer", "2024", "promo"]
 * 
 * How it works:
 * 1. Studio Editor Mode (Visual Builder):
 *    - Studio passes search params: content_type_uid, entry_uid, live_preview
 *    - StudioRenderer uses these to fetch/create the composition
 * 
 * 2. Published Pages (on the website):
 *    - Uses the URL path to look up the published composition
 * 
 * Note: Specific routes like /bags, /articles take precedence over this catch-all
 */
export default async function StudioPage(props) {
  const [params, searchParams] = await Promise.all([
    props.params,
    props.searchParams,
  ]);

  const { "all-pages": slugSegments, locale } = params;

  // slugSegments is an array: ["campaign", "product-name"]
  // Join them to build the full URL path
  const slugArray = Array.isArray(slugSegments) ? slugSegments : [slugSegments];
  const url = "/" + slugArray.join("/");

  return (
    <StudioRenderer
      // Full URL path for looking up published compositions
      url={url}
      // Search params for Studio editor mode
      searchParams={searchParams}
      // Locale for localized content
      locale={locale}
    />
  );
}

