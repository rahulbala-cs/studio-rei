'use client'

/**
 * ImageBanner Component
 * A full-width image section for lifestyle/editorial imagery.
 *
 * @param {Object} props - Component props
 * @param {string} props.image - URL of the banner image
 * @param {string} props.alt - Alt text for the image
 * @param {string} props.height - Height of the banner ('small', 'medium', 'large', 'full')
 * @param {boolean} props.overlay - Whether to show a dark overlay
 * @param {string} props.overlayText - Optional text to display over the image
 */
export default function ImageBanner({
	image,
	$image,
	alt = 'Banner image',
	height = 'medium',
	overlay = false,
	overlayText = '',
	$overlayText,
	className = '',
	imageStyles = '',
	overlayStyles = '',
	textStyles = '',
}) {
	const heightClasses = {
		small: 'h-[30vh] min-h-[250px]',
		medium: 'h-[50vh] min-h-[400px]',
		large: 'h-[70vh] min-h-[500px]',
		full: 'h-screen',
	}

	const imageUrl =
		typeof image === 'string'
			? image
			: image && typeof image === 'object'
				? image.url || image.image?.url || image.asset?.url
				: ''

	return (
		<section
			className={`relative w-full ${heightClasses[height] || heightClasses.medium} bg-neutral-200 ${className}`}
		>
			{imageUrl ? (
				<img
					src={imageUrl}
					alt={alt}
					className={`w-full h-full object-cover ${imageStyles}`}
					{...$image}
				/>
			) : (
				<div className="w-full h-full flex items-center justify-center bg-neutral-200">
					<div className="text-center text-neutral-400">
						<svg
							className="w-16 h-16 mx-auto mb-4 opacity-50"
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
						<p className="text-sm uppercase tracking-widest">Lifestyle Image</p>
					</div>
				</div>
			)}

			{/* Overlay */}
			{overlay && (
				<div
					className={`absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none ${overlayStyles}`}
				>
					{overlayText && (
						<h2
							className={`text-white text-3xl lg:text-5xl font-light text-center px-6 pointer-events-auto ${textStyles}`}
							style={{ fontFamily: "'Playfair Display', serif" }}
							{...$overlayText}
						>
							{overlayText}
						</h2>
					)}
				</div>
			)}
		</section>
	)
}

