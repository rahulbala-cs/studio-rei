'use client'

/**
 * EditorialBanner Component
 * A single full-width editorial banner — the focused alternative to BannerCarousel.
 * Use when you have ONE powerful campaign message instead of multiple rotating slides.
 *
 * Supports three layouts:
 *  - full-background: Full-bleed image with text overlay (cinematic)
 *  - split-left:  Image on the left, text panel on the right
 *  - split-right: Image on the right, text panel on the left
 *
 * @param {string|Object} props.backgroundImage - Hero image
 * @param {string} props.layout - full-background | split-left | split-right
 * @param {string} props.height - compact | standard | tall
 * @param {string} props.eyebrow - Small label above headline
 * @param {string} props.headline - Main headline
 * @param {string} props.body - Supporting body copy
 * @param {string} props.ctaText - Primary CTA button label
 * @param {string} props.ctaLink - Primary CTA URL
 * @param {string} props.secondaryCtaText - Optional secondary CTA
 * @param {string} props.secondaryCtaLink - Secondary CTA URL
 * @param {string} props.backgroundColor - Text panel background (split layouts)
 * @param {string} props.textColor - Text color
 * @param {string} props.accentColor - Eyebrow + CTA highlight color
 * @param {number} props.overlayOpacity - Overlay opacity for full-background
 * @param {string} props.textAlignment - left | center | right
 */
export default function EditorialBanner({
	backgroundImage,
	$backgroundImage,
	layout = 'full-background',
	height = 'standard',
	eyebrow = '',
	$eyebrow,
	headline = 'A New Standard in Adventure Gear',
	$headline,
	body = 'Crafted from 100% recycled materials. Built to last a lifetime.',
	$body,
	ctaText = 'Explore the Collection',
	$ctaText,
	ctaLink = '#',
	secondaryCtaText = '',
	$secondaryCtaText,
	secondaryCtaLink = '#',
	backgroundColor = '#004D6E',
	textColor = '#ffffff',
	accentColor = '#22d3ee',
	overlayOpacity = 0.45,
	textAlignment = 'left',
	className = '',
	headlineStyles = '',
	bodyStyles = '',
	ctaStyles = '',
}) {
	const imageUrl =
		typeof backgroundImage === 'string'
			? backgroundImage
			: backgroundImage?.url ||
			  backgroundImage?.image?.url ||
			  backgroundImage?.asset?.url ||
			  ''

	const heightMap = { compact: '320px', standard: '480px', tall: '600px' }
	const resolvedHeight = heightMap[height] || '480px'

	const alignClass = { left: 'text-left', center: 'text-center', right: 'text-right' }[textAlignment] || 'text-left'
	const itemAlignClass = { left: 'items-start', center: 'items-center', right: 'items-end' }[textAlignment] || 'items-start'

	const textContent = (
		<>
			{eyebrow && (
				<span
					className="text-xs uppercase tracking-[0.3em] font-medium"
					style={{ color: accentColor }}
					{...$eyebrow}
				>
					{eyebrow}
				</span>
			)}

			<h2
				className={`text-3xl md:text-4xl lg:text-5xl font-light leading-tight ${headlineStyles}`}
				style={{ fontFamily: "'Playfair Display', serif" }}
				{...$headline}
			>
				{headline}
			</h2>

			{body && (
				<p
					className={`text-base md:text-lg opacity-90 max-w-xl leading-relaxed font-light ${bodyStyles}`}
					{...$body}
				>
					{body}
				</p>
			)}

			<div className="flex flex-wrap gap-3 mt-2">
				{ctaText && (
					<a
						href={ctaLink}
						className={`inline-block px-8 py-3 text-sm font-semibold uppercase tracking-widest transition-opacity hover:opacity-80 ${ctaStyles}`}
						style={{ backgroundColor: accentColor, color: '#000' }}
						{...$ctaText}
					>
						{ctaText}
					</a>
				)}
				{secondaryCtaText && (
					<a
						href={secondaryCtaLink}
						className="inline-block px-8 py-3 text-sm font-semibold uppercase tracking-widest border-2 transition-colors hover:bg-white/10"
						style={{ borderColor: textColor, color: textColor }}
						{...$secondaryCtaText}
					>
						{secondaryCtaText}
					</a>
				)}
			</div>
		</>
	)

	// ── Split layouts ──────────────────────────────────────────────────────────
	if (layout === 'split-left' || layout === 'split-right') {
		const isImageLeft = layout === 'split-left'

		return (
			<section className={`flex flex-col md:flex-row ${className}`}>
				{/* Image side */}
				<div
					className={`flex-1 relative overflow-hidden ${isImageLeft ? 'md:order-1' : 'md:order-2'}`}
					style={{ minHeight: resolvedHeight }}
				>
					{imageUrl ? (
						<img
							src={imageUrl}
							alt=""
							className="absolute inset-0 w-full h-full object-cover"
							{...$backgroundImage}
						/>
					) : (
						<div
							className="absolute inset-0 bg-gradient-to-br from-slate-700 to-cyan-900"
							{...$backgroundImage}
						/>
					)}
				</div>

				{/* Text side */}
				<div
					className={`flex-1 flex flex-col justify-center px-10 py-14 gap-5 ${alignClass} ${itemAlignClass} ${isImageLeft ? 'md:order-2' : 'md:order-1'}`}
					style={{ backgroundColor, color: textColor, minHeight: resolvedHeight }}
				>
					{textContent}
				</div>
			</section>
		)
	}

	// ── Full-background layout ─────────────────────────────────────────────────
	return (
		<section
			className={`relative flex items-center overflow-hidden ${className}`}
			style={{ height: resolvedHeight }}
		>
			{imageUrl ? (
				<img
					src={imageUrl}
					alt=""
					className="absolute inset-0 w-full h-full object-cover"
					{...$backgroundImage}
				/>
			) : (
				<div
					className="absolute inset-0 bg-gradient-to-br from-slate-900 to-cyan-900"
					{...$backgroundImage}
				/>
			)}

			<div className="absolute inset-0 bg-black" style={{ opacity: overlayOpacity }} />

			<div
				className={`relative z-10 max-w-6xl mx-auto w-full px-8 lg:px-16 flex flex-col gap-5 ${alignClass} ${itemAlignClass}`}
				style={{ color: textColor }}
			>
				{textContent}
			</div>
		</section>
	)
}
