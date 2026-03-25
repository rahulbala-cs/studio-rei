'use client'

/**
 * PageHero Component
 * A full-width hero section with background image, centered text overlay, and CTA.
 * Designed for landing pages and campaign pages.
 *
 * @param {Object} props - Component props
 * @param {string} props.backgroundImage - Background image URL
 * @param {string} props.title - Hero headline
 * @param {string} props.subtitle - Supporting text
 * @param {string} props.ctaText - CTA button text
 * @param {string} props.ctaLink - CTA button URL
 * @param {number} props.overlayOpacity - Dark overlay opacity (0–1)
 * @param {string} props.textAlignment - Text alignment (left, center, right)
 */
export default function PageHero({
	backgroundImage,
	$backgroundImage,
	title = 'Your Headline Here',
	$title,
	subtitle = 'A compelling subtitle that supports your main message and drives action.',
	$subtitle,
	ctaText = 'Get Started',
	$ctaText,
	ctaLink = '#',
	overlayOpacity = 0.5,
	textAlignment = 'center',
	className = '',
	titleStyles = '',
	subtitleStyles = '',
	ctaStyles = '',
	overlayStyles = '',
}) {
	const imageUrl =
		typeof backgroundImage === 'string'
			? backgroundImage
			: backgroundImage && typeof backgroundImage === 'object'
				? backgroundImage.url || backgroundImage.image?.url || backgroundImage.asset?.url
				: ''

	const alignmentClasses = {
		left: 'text-left items-start',
		center: 'text-center items-center',
		right: 'text-right items-end',
	}

	return (
		<section
			className={`relative min-h-[70vh] flex items-center justify-center overflow-hidden ${className}`}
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
					className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900"
					{...$backgroundImage}
				/>
			)}

			<div
				className={`absolute inset-0 bg-black ${overlayStyles}`}
				style={{ opacity: overlayOpacity }}
			/>

			<div
				className={`relative z-10 max-w-4xl mx-auto px-6 lg:px-16 py-24 flex flex-col ${
					alignmentClasses[textAlignment] || alignmentClasses.center
				}`}
			>
				<h1
					className={`text-4xl md:text-5xl lg:text-6xl font-light text-white leading-tight mb-6 ${titleStyles}`}
					style={{ fontFamily: "'Playfair Display', serif" }}
					{...$title}
				>
					{title}
				</h1>

				<p
					className={`text-lg md:text-xl text-white/90 font-light max-w-2xl mb-10 leading-relaxed ${subtitleStyles}`}
					{...$subtitle}
				>
					{subtitle}
				</p>

				{ctaText && (
					<a
						href={ctaLink}
						className={`inline-block bg-cyan-600 hover:bg-cyan-700 text-white px-10 py-4 text-sm font-semibold uppercase tracking-widest transition-colors ${ctaStyles}`}
						{...$ctaText}
					>
						{ctaText}
					</a>
				)}
			</div>
		</section>
	)
}
