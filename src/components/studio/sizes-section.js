'use client'

/**
 * SizesSection Component
 * A container for displaying size variant options.
 * Accepts SizeCard components as children via slot for dynamic mapping.
 *
 * @param {Object} props - Component props
 * @param {string} props.label - Section label
 * @param {string} props.title - Section title
 * @param {React.ReactNode} props.sizes - Slot for SizeCard components
 */
export default function SizesSection({
	label = 'Choose Your Size',
	$label,
	title = 'Available Sizes',
	$title,
	sizes,
	layout = 'horizontal',
	theme = 'light',
	className = '',
	containerStyles = '',
	labelStyles = '',
	titleStyles = '',
	sizesContainerStyles = '',
}) {
	const themeClasses = {
		light: 'bg-white text-neutral-900',
		dark: 'bg-neutral-900 text-white',
		gray: 'bg-neutral-100 text-neutral-900',
	}

	const layoutClasses = {
		horizontal: 'flex flex-wrap justify-center gap-4',
		vertical: 'flex flex-col gap-4 max-w-md mx-auto',
		grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto',
	}

	return (
		<section className={`py-16 px-6 lg:px-16 ${themeClasses[theme] || themeClasses.light} ${className}`}>
			<div className={`max-w-4xl mx-auto ${containerStyles}`}>
				{label && (
					<span
						className={`block text-xs text-cyan-600 uppercase tracking-[0.2em] mb-4 text-center ${labelStyles}`}
						{...$label}
					>
						{label}
					</span>
				)}

				{title && (
					<h2
						className={`text-2xl lg:text-3xl font-light mb-12 text-center ${titleStyles}`}
						style={{ fontFamily: "'Playfair Display', serif" }}
						{...$title}
					>
						{title}
					</h2>
				)}

				<div className={`${layoutClasses[layout] || layoutClasses.horizontal} ${sizesContainerStyles}`}>
					{sizes || (
						<div className="text-neutral-400 py-8 text-center w-full">
							Drop Size Card components here...
						</div>
					)}
				</div>
			</div>
		</section>
	)
}

