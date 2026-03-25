'use client'

/**
 * BannerSlide Component
 * An individual slide for use inside BannerCarousel.
 * Full-bleed image with text overlay, eyebrow, headline, subtitle, and CTA.
 *
 * @param {string|Object} props.backgroundImage - Slide background image
 * @param {string} props.eyebrow - Small label above the headline
 * @param {string} props.headline - Main headline text
 * @param {string} props.subtitle - Supporting text below the headline
 * @param {string} props.ctaText - CTA button label
 * @param {string} props.ctaLink - CTA button URL
 * @param {number} props.overlayOpacity - Dark overlay opacity (0–1)
 * @param {string} props.textAlignment - left | center | right
 * @param {string} props.accentColor - Eyebrow + CTA button color
 */
export default function BannerSlide({
	backgroundImage,
	$backgroundImage,
	eyebrow = '',
	$eyebrow,
	headline = 'New Season. New Standards.',
	$headline,
	subtitle = 'Discover our latest collection of adventure-ready gear.',
	$subtitle,
	ctaText = 'Shop Now',
	$ctaText,
	ctaLink = '#',
	overlayOpacity = 0.35,
	textAlignment = 'center',
	accentColor = '#0891b2',
	headlineStyles = '',
	subtitleStyles = '',
	ctaStyles = '',
}) {
	const imageUrl =
		typeof backgroundImage === 'string'
			? backgroundImage
			: backgroundImage?.url ||
			  backgroundImage?.image?.url ||
			  backgroundImage?.asset?.url ||
			  ''

	const alignMap = {
		left: 'text-left items-start',
		center: 'text-center items-center',
		right: 'text-right items-end',
	}
	const alignClass = alignMap[textAlignment] || alignMap.center

	return (
		<div className="relative w-full h-full flex items-center justify-center overflow-hidden">
			{/* Background */}
			{imageUrl ? (
				<img
					src={imageUrl}
					alt=""
					className="absolute inset-0 w-full h-full object-cover"
					{...$backgroundImage}
				/>
			) : (
				<div
					className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900"
					{...$backgroundImage}
				/>
			)}

			{/* Overlay */}
			<div className="absolute inset-0 bg-black" style={{ opacity: overlayOpacity }} />

			{/* Content */}
			<div
				className={`relative z-10 max-w-4xl mx-auto px-6 lg:px-16 py-16 flex flex-col gap-4 ${alignClass}`}
			>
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
					className={`text-3xl md:text-4xl lg:text-5xl font-light text-white leading-tight ${headlineStyles}`}
					style={{ fontFamily: "'Playfair Display', serif" }}
					{...$headline}
				>
					{headline}
				</h2>

				{subtitle && (
					<p
						className={`text-base md:text-lg text-white/85 max-w-2xl font-light leading-relaxed ${subtitleStyles}`}
						{...$subtitle}
					>
						{subtitle}
					</p>
				)}

				{ctaText && (
					<a
						href={ctaLink}
						className={`inline-block px-8 py-3 text-sm font-semibold uppercase tracking-widest text-white transition-opacity hover:opacity-80 ${ctaStyles}`}
						style={{ backgroundColor: accentColor }}
						{...$ctaText}
					>
						{ctaText}
					</a>
				)}
			</div>
		</div>
	)
}
