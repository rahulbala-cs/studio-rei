'use client'

/**
 * PromoBanner Component
 * An eye-catching promotional banner for marketing campaigns.
 * Designed for marketers to update seasonal messaging.
 *
 * @param {Object} props - Component props
 * @param {string} props.headline - Primary headline
 * @param {string} props.subtext - Supporting text
 * @param {string} props.ctaText - CTA button text
 * @param {string} props.ctaLink - CTA button URL
 * @param {string} props.backgroundColor - Banner background color
 * @param {string} props.textColor - Text color
 * @param {string} props.badgeText - Optional badge label (e.g. "SALE", "NEW")
 * @param {string} props.image - Optional side image URL
 */
export default function PromoBanner({
	headline = 'Spring Sale — 30% Off Everything',
	$headline,
	subtext = 'Use code SPRING30 at checkout. Limited time only.',
	$subtext,
	ctaText = 'Shop Now',
	$ctaText,
	ctaLink = '#',
	backgroundColor = '#004D6E',
	textColor = '#ffffff',
	badgeText = '',
	$badgeText,
	image,
	$image,
	className = '',
	containerStyles = '',
	headlineStyles = '',
	subtextStyles = '',
	ctaStyles = '',
	badgeStyles = '',
	imageStyles = '',
}) {
	const imageUrl =
		typeof image === 'string'
			? image
			: image && typeof image === 'object'
				? image.url || image.image?.url || image.asset?.url
				: ''

	return (
		<section
			className={`py-12 px-6 lg:px-16 ${className}`}
			style={{ backgroundColor, color: textColor }}
		>
			<div className={`max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 ${containerStyles}`}>
				<div className="flex-1 text-center md:text-left">
					{badgeText && (
						<span
							className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 mb-4 rounded-sm ${badgeStyles}`}
							style={{
								backgroundColor: 'rgba(255,255,255,0.2)',
								color: textColor,
							}}
							{...$badgeText}
						>
							{badgeText}
						</span>
					)}

					<h2
						className={`text-2xl md:text-3xl lg:text-4xl font-light mb-3 ${headlineStyles}`}
						style={{ fontFamily: "'Playfair Display', serif" }}
						{...$headline}
					>
						{headline}
					</h2>

					{subtext && (
						<p
							className={`text-base opacity-90 mb-6 ${subtextStyles}`}
							{...$subtext}
						>
							{subtext}
						</p>
					)}

					{ctaText && (
						<a
							href={ctaLink}
							className={`inline-block border-2 border-current hover:bg-white hover:text-neutral-900 px-8 py-3 text-sm font-semibold uppercase tracking-widest transition-colors ${ctaStyles}`}
							{...$ctaText}
						>
							{ctaText}
						</a>
					)}
				</div>

				{imageUrl && (
					<div className={`flex-shrink-0 ${imageStyles}`}>
						<img
							src={imageUrl}
							alt=""
							className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-lg"
							{...$image}
						/>
					</div>
				)}
			</div>
		</section>
	)
}
