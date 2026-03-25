'use client'

/**
 * LogoItem Component
 * An individual logo for use inside LogoStrip.
 *
 * @param {Object} props - Component props
 * @param {string} props.image - Logo image URL
 * @param {string} props.alt - Alt text for the logo
 * @param {string} props.link - Optional link URL
 */
export default function LogoItem({
	image,
	$image,
	alt = 'Partner logo',
	link = '',
	className = '',
	imageStyles = '',
}) {
	const imageUrl =
		typeof image === 'string'
			? image
			: image && typeof image === 'object'
				? image.url || image.image?.url || image.asset?.url
				: ''

	const logoContent = imageUrl ? (
		<img
			src={imageUrl}
			alt={alt}
			className={`h-8 md:h-10 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity ${imageStyles}`}
			{...$image}
		/>
	) : (
		<div
			className={`h-8 w-24 bg-neutral-300 rounded opacity-40 ${imageStyles}`}
			{...$image}
		/>
	)

	if (link) {
		return (
			<a
				href={link}
				className={`block ${className}`}
				target="_blank"
				rel="noopener noreferrer"
			>
				{logoContent}
			</a>
		)
	}

	return (
		<div className={className}>
			{logoContent}
		</div>
	)
}
