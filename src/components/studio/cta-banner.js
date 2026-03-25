'use client'

/**
 * CTABanner Component
 * A call-to-action section for driving conversions.
 *
 * @param {Object} props - Component props
 * @param {string} props.label - Section label
 * @param {string} props.title - Main title
 * @param {string} props.subtitle - Supporting text
 * @param {number | string} props.price - Product price
 * @param {string} props.ctaText - Primary CTA button text
 * @param {string} props.ctaLink - Primary CTA button link
 * @param {string} props.secondaryCtaText - Secondary CTA button text
 * @param {string} props.secondaryCtaLink - Secondary CTA button link
 */
export default function CTABanner({
	label = 'Ready for Adventure?',
	$label,
	title = 'Product Name',
	$title,
	subtitle = '',
	$subtitle,
	price = 0,
	$price,
	ctaText = 'Add to Bag',
	$ctaText,
	ctaLink = '#',
	secondaryCtaText = '',
	$secondaryCtaText,
	secondaryCtaLink = '#',
	backgroundColor = '#fef7ed',
	textAlignment = 'center',
	className = '',
	containerStyles = '',
	labelStyles = '',
	titleStyles = '',
	subtitleStyles = '',
	priceStyles = '',
	ctaStyles = '',
	secondaryCtaStyles = '',
}) {
	const alignmentClasses = {
		left: 'text-left',
		center: 'text-center',
		right: 'text-right',
	}

	const normalizedPrice = (() => {
		if (typeof price === 'number' && Number.isFinite(price)) {
			return price
		}

		if (typeof price === 'string') {
			const cleaned = price.replace(/[^0-9.-]/g, '')
			const parsed = Number(cleaned)

			return Number.isFinite(parsed) ? parsed : null
		}

		return null
	})()

	const formattedPrice =
		typeof normalizedPrice === 'number'
			? `$${Number.isInteger(normalizedPrice) ? normalizedPrice : normalizedPrice.toFixed(2)}`
			: typeof price === 'string'
				? price
				: ''

	return (
		<section
			className={`py-24 px-6 lg:px-16 ${alignmentClasses[textAlignment] || alignmentClasses.center} ${className}`}
			style={{ backgroundColor }}
		>
			<div className={`max-w-2xl mx-auto ${containerStyles}`}>
				{label && (
					<span
						className={`block text-xs text-cyan-600 uppercase tracking-[0.2em] mb-4 ${labelStyles}`}
						{...$label}
					>
						{label}
					</span>
				)}

				<h2
					className={`text-3xl lg:text-4xl font-light mb-6 ${titleStyles}`}
					style={{ fontFamily: "'Playfair Display', serif" }}
					{...$title}
				>
					{title}
				</h2>

				{subtitle && (
					<p
						className={`text-neutral-600 mb-8 ${subtitleStyles}`}
						{...$subtitle}
					>
						{subtitle}
					</p>
				)}

				<div
					className={`text-4xl lg:text-5xl font-light mb-8 ${priceStyles}`}
					style={{ fontFamily: "'Playfair Display', serif" }}
					{...$price}
				>
					{formattedPrice}
				</div>

				<div className={`flex flex-col sm:flex-row gap-4 ${
					textAlignment === 'left' ? 'justify-start' : textAlignment === 'right' ? 'justify-end' : 'justify-center'
				}`}>
					<a
						href={ctaLink}
						className={`inline-block bg-cyan-600 hover:bg-cyan-700 text-white px-12 py-4 text-sm font-semibold uppercase tracking-widest transition-colors ${ctaStyles}`}
						{...$ctaText}
					>
						{ctaText}
					</a>

					{secondaryCtaText && (
						<a
							href={secondaryCtaLink}
							className={`inline-block border-2 border-neutral-900 hover:bg-neutral-900 hover:text-white text-neutral-900 px-12 py-4 text-sm font-semibold uppercase tracking-widest transition-colors ${secondaryCtaStyles}`}
							{...$secondaryCtaText}
						>
							{secondaryCtaText}
						</a>
					)}
				</div>
			</div>
		</section>
	)
}

