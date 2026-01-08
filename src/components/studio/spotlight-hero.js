'use client'

/**
 * SpotlightHero Component
 * A hero section for product spotlight pages with split layout.
 * Left side: Product image, Right side: Title, description, price, CTA
 *
 * @param {Object} props - Component props
 * @param {string} props.image - URL of the product image
 * @param {string} props.title - Product title
 * @param {string} props.subtitle - Product description/tagline
 * @param {string} props.price - Product price
 * @param {string} props.ctaText - Call-to-action button text
 * @param {string} props.ctaLink - Call-to-action button link
 * @param {string} props.layout - Layout direction ('image-left' or 'image-right')
 */
export default function SpotlightHero({
	image,
	$image,
	title = 'Product Title',
	$title,
	subtitle = 'A compelling product description that captures the essence of what makes this product special.',
	$subtitle,
	price = 0,
	$price,
	ctaText = 'Shop Now',
	$ctaText,
	ctaLink = '#',
	$ctaLink,
	layout = 'image-left',
	className = '',
	imageContainerStyles = '',
	contentContainerStyles = '',
	titleStyles = '',
	subtitleStyles = '',
	priceStyles = '',
	ctaStyles = '',
}) {
	const isImageLeft = layout === 'image-left'
	const imageUrl =
		typeof image === 'string'
			? image
			: image && typeof image === 'object'
				? image.url || image.image?.url || image.asset?.url
				: ''

	const formattedPrice =
		typeof price === 'number'
			? `$${Number.isInteger(price) ? price : price.toFixed(2)}`
			: price

	return (
		<section className={`min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-neutral-900 ${className}`}>
			{/* Image Section */}
			<div
				className={`relative bg-neutral-800 flex items-center justify-center min-h-[50vh] lg:min-h-screen ${
					isImageLeft ? 'order-1' : 'order-1 lg:order-2'
				} ${imageContainerStyles}`}
			>
				{imageUrl ? (
					<img
						src={imageUrl}
						alt={title}
						className="w-full h-full object-cover"
						{...$image}
					/>
				) : (
					<div className="text-center text-neutral-500 p-8">
						<svg
							className="w-24 h-24 mx-auto mb-4 opacity-50"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={1}
								d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
							/>
						</svg>
						<p className="text-sm uppercase tracking-widest">Product Image</p>
					</div>
				)}
			</div>

			{/* Content Section */}
			<div
				className={`flex flex-col justify-center p-8 lg:p-16 text-white ${
					isImageLeft ? 'order-2' : 'order-2 lg:order-1'
				} ${contentContainerStyles}`}
			>
				<h1
					className={`text-4xl lg:text-5xl font-light leading-tight mb-6 ${titleStyles}`}
					style={{ fontFamily: "'Playfair Display', serif" }}
					{...$title}
				>
					{title}
				</h1>

				<p
					className={`text-lg lg:text-xl font-light opacity-90 mb-8 leading-relaxed ${subtitleStyles}`}
					{...$subtitle}
				>
					{subtitle}
				</p>

				<div
					className={`text-4xl lg:text-5xl mb-8 ${priceStyles}`}
					style={{ fontFamily: "'Playfair Display', serif" }}
					{...$price}
				>
					{formattedPrice}
				</div>

				<a
					href={ctaLink}
					className={`inline-block self-start bg-cyan-600 hover:bg-cyan-700 text-white px-10 py-4 text-sm font-semibold uppercase tracking-widest transition-colors ${ctaStyles}`}
					{...$ctaText}
				>
					{ctaText}
				</a>
			</div>
		</section>
	)
}

