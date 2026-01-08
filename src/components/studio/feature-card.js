'use client'

/**
 * FeatureCard Component
 * An individual feature card with icon, title, and description.
 *
 * @param {Object} props - Component props
 * @param {string} props.icon - Emoji or icon character
 * @param {string} props.title - Feature title
 * @param {string} props.description - Feature description
 * @param {string} props.image - Optional feature image URL
 */
export default function FeatureCard({
	icon = '✨',
	$icon,
	title = 'Feature Title',
	$title,
	description = 'A brief description of this amazing feature and how it benefits the user.',
	$description,
	image,
	$image,
	className = '',
	iconStyles = '',
	titleStyles = '',
	descriptionStyles = '',
	imageStyles = '',
}) {
	const imageUrl =
		typeof image === 'string'
			? image
			: image && typeof image === 'object'
				? image.url || image.image?.url || image.asset?.url
				: ''

	return (
		<div className={`text-center p-6 ${className}`}>
			{imageUrl ? (
				<div className="mb-6">
					<img
						src={imageUrl}
						alt={title}
						className={`w-full h-40 object-cover rounded-lg ${imageStyles}`}
						{...$image}
					/>
				</div>
			) : (
				<div
					className={`text-4xl mb-6 ${iconStyles}`}
					{...$icon}
				>
					{icon}
				</div>
			)}

			<h3
				className={`text-lg font-semibold uppercase tracking-wide mb-4 ${titleStyles}`}
				{...$title}
			>
				{title}
			</h3>

			<p
				className={`text-sm text-neutral-500 leading-relaxed ${descriptionStyles}`}
				{...$description}
			>
				{description}
			</p>
		</div>
	)
}

