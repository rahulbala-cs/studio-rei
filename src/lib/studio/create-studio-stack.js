import Contentstack from "contentstack"

function isStudioOrVisualBuilder () {
	if (typeof window === "undefined") return false

	// Visual Builder loads the site inside an iframe
	if (window.self !== window.top) return true

	// Fallback: Studio mode can also be detected via URL params
	const searchParams = new URLSearchParams(window.location.search)
	return Boolean(
		searchParams.get("live_preview") ||
			searchParams.get("content_type_uid") ||
			searchParams.get("entry_uid")
	)
}

function patchOnly (queryOrEntry) {
	if (!queryOrEntry || typeof queryOrEntry.only !== "function") return queryOrEntry

	const originalOnly = queryOrEntry.only.bind(queryOrEntry)

	queryOrEntry.only = (reference, field) => {
		/**
		 * Workaround: In Studio/Visual Builder, nested repeater → condition-block →
		 * repeater patterns can make the SDK generate invalid `only[BASE][]` fields
		 * (e.g. modular-block keys / leaf repeater fields). That can cause the
		 * connected/template entry fetch to fail entirely.
		 *
		 * In Studio contexts, we prefer correctness over projections: fetch the full
		 * entry and let the renderer resolve bindings locally.
		 */
		if (isStudioOrVisualBuilder()) return queryOrEntry

		return originalOnly(reference, field)
	}

	return queryOrEntry
}

function patchContentType (contentType) {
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

export function createStudioStack () {
	const stack = Contentstack.Stack({
		api_key: process.env.CONTENTSTACK_API_KEY,
		delivery_token: process.env.CONTENTSTACK_DELIVERY_TOKEN,
		environment: process.env.CONTENTSTACK_ENVIRONMENT,
		branch: process.env.CONTENTSTACK_BRANCH ? process.env.CONTENTSTACK_BRANCH : "main",
		live_preview: {
			preview_token: process.env.CONTENTSTACK_PREVIEW_TOKEN,
			enable: true,
			host: process.env.CONTENTSTACK_PREVIEW_HOST,
		},
	})

	stack.setHost(process.env.CONTENTSTACK_CDN_HOST)

	const originalContentType = stack.ContentType.bind(stack)
	stack.ContentType = (...args) => patchContentType(originalContentType(...args))

	return stack
}


