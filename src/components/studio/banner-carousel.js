'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

/**
 * BannerCarousel Component
 * A multi-visible peek carousel — shows 1–3 images at a time with partial
 * peek of the next image. Each image has its own optional CTA button.
 *
 * Upload images in Image 1–5. Empty slots are skipped automatically.
 */
export default function BannerCarousel({
	// Images + per-image CTA
	image1, $image1, cta1Text = '', cta1Link = '#',
	image2, $image2, cta2Text = '', cta2Link = '#',
	image3, $image3, cta3Text = '', cta3Link = '#',
	image4, $image4, cta4Text = '', cta4Link = '#',
	image5, $image5, cta5Text = '', cta5Link = '#',

	// Layout
	visibleSlides = '2.5',
	height = 'standard',
	gap = 'medium',
	cornerRadius = 'medium',
	objectFit = 'cover',

	// Behaviour
	autoPlay = false,
	autoPlayInterval = 4000,
	showDots = true,
	showArrows = true,

	className = '',
}) {
	const [currentIndex, setCurrentIndex] = useState(0)
	const [containerWidth, setContainerWidth] = useState(0)
	const trackRef = useRef(null)

	const getUrl = (img) =>
		typeof img === 'string' ? img : img?.url || img?.image?.url || img?.asset?.url || ''

	const images = [
		{ src: getUrl(image1), spread: $image1, ctaText: cta1Text, ctaLink: cta1Link },
		{ src: getUrl(image2), spread: $image2, ctaText: cta2Text, ctaLink: cta2Link },
		{ src: getUrl(image3), spread: $image3, ctaText: cta3Text, ctaLink: cta3Link },
		{ src: getUrl(image4), spread: $image4, ctaText: cta4Text, ctaLink: cta4Link },
		{ src: getUrl(image5), spread: $image5, ctaText: cta5Text, ctaLink: cta5Link },
	].filter((img) => img.src)

	const count = images.length
	const visibleNum = parseFloat(visibleSlides) || 2.5

	const gapMap   = { none: 0, small: 8, medium: 16, large: 24 }
	const gapPx    = gapMap[gap] ?? 16

	const radiusMap = { none: '0', small: '0.375rem', medium: '0.75rem', large: '1.25rem' }
	const radius    = radiusMap[cornerRadius] || '0.75rem'

	const heightMap = { compact: '200px', standard: '280px', tall: '380px', large: '480px' }
	const resolvedHeight = heightMap[height] || '280px'

	// Measure the track container so we can calculate pixel-accurate item widths
	useEffect(() => {
		if (!trackRef.current) return
		const ro = new ResizeObserver((entries) => {
			setContainerWidth(entries[0].contentRect.width)
		})
		ro.observe(trackRef.current)
		setContainerWidth(trackRef.current.offsetWidth)
		return () => ro.disconnect()
	}, [])

	// Item width: fit N.x items inside the container accounting for gaps
	// total gap space = (floor(visibleNum)) gaps between visible items
	const itemWidth = containerWidth > 0
		? (containerWidth - gapPx * (visibleNum - 1)) / visibleNum
		: 0

	// Max position we can scroll to (so the last item doesn't scroll past view)
	const maxIndex = Math.max(0, count - Math.ceil(visibleNum))

	const goTo = useCallback(
		(i) => setCurrentIndex(Math.min(Math.max(0, i), maxIndex)),
		[maxIndex]
	)
	const next = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo])
	const prev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo])

	useEffect(() => {
		if (!autoPlay || count <= 1) return
		const timer = setInterval(next, autoPlayInterval)
		return () => clearInterval(timer)
	}, [autoPlay, autoPlayInterval, next, count])

	const translateX = -(currentIndex * (itemWidth + gapPx))

	if (count === 0) {
		return (
			<div
				className={`flex flex-col items-center justify-center bg-gray-100 text-gray-400 text-sm gap-2 ${className}`}
				style={{ height: resolvedHeight }}
			>
				<svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="opacity-40">
					<rect x="3" y="3" width="18" height="18" rx="2" />
					<path d="M3 9h18M9 21V9" />
				</svg>
				<span>Add images in Image 1 – 5 to populate the carousel</span>
			</div>
		)
	}

	return (
		<div className={className}>
			{/* Track wrapper — arrows are positioned relative to this div (track height only, not dots) */}
			<div className="relative">
				{/* Carousel track */}
				<div ref={trackRef} className="overflow-hidden" style={{ height: resolvedHeight }}>
					<div
						className="flex h-full transition-transform duration-500 ease-out"
						style={{ gap: `${gapPx}px`, transform: `translateX(${translateX}px)` }}
					>
						{images.map((img, i) => (
							<div
								key={i}
								className="relative flex-shrink-0 overflow-hidden"
								style={{
									width: itemWidth > 0 ? `${itemWidth}px` : `${100 / visibleNum}%`,
									height: '100%',
									borderRadius: radius,
								}}
							>
								<img
									src={img.src}
									alt=""
									className="w-full h-full block"
									style={{ objectFit }}
									{...img.spread}
								/>

								{/* Per-image CTA overlay */}
								{img.ctaText && (
									<div
										className="absolute bottom-0 left-0 right-0 px-4 py-4"
										style={{
											background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)',
										}}
									>
										<a
											href={img.ctaLink}
											className="inline-block bg-white text-gray-900 px-5 py-2 text-xs font-bold uppercase tracking-widest hover:bg-gray-100 transition-colors"
											style={{ borderRadius: '2px' }}
										>
											{img.ctaText}
										</a>
									</div>
								)}
							</div>
						))}
					</div>
				</div>

				{/* Prev / Next arrows — positioned relative to track height (not dots) */}
				{showArrows && count > 1 && (
					<>
						<button
							onClick={prev}
							disabled={currentIndex === 0}
							className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center bg-white/90 hover:bg-white text-gray-800 rounded-full shadow-md transition-all disabled:opacity-25 disabled:cursor-default"
							aria-label="Previous"
						>
							<svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
							</svg>
						</button>
						<button
							onClick={next}
							disabled={currentIndex >= maxIndex}
							className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center bg-white/90 hover:bg-white text-gray-800 rounded-full shadow-md transition-all disabled:opacity-25 disabled:cursor-default"
							aria-label="Next"
						>
							<svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
							</svg>
						</button>
					</>
				)}
			</div>

			{/* Dot navigation — rendered below the track */}
			{showDots && maxIndex > 0 && (
				<div className="flex justify-center gap-1.5 mt-3">
					{Array.from({ length: maxIndex + 1 }).map((_, i) => (
						<button
							key={i}
							onClick={() => goTo(i)}
							className="rounded-full transition-all duration-300"
							style={{
								width: i === currentIndex ? 20 : 8,
								height: 8,
								backgroundColor: i === currentIndex ? '#004D6E' : '#d4d4d4',
							}}
							aria-label={`Go to position ${i + 1}`}
						/>
					))}
				</div>
			)}
		</div>
	)
}
