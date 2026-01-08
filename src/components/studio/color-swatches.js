'use client'

/**
 * ColorSwatches Component
 * A container for displaying color variant options.
 * Accepts ColorCard components as children via slot for dynamic mapping.
 *
 * @param {Object} props - Component props
 * @param {string} props.label - Section label
 * @param {string} props.title - Section title
 * @param {React.ReactNode} props.colors - Slot for ColorCard components
 */
export default function ColorSwatches({
	label = 'Choose Your Color',
	$label,
	title = 'Available Colors',
	$title,
	colors,
	theme = 'light',
	className = '',
	containerStyles = '',
	labelStyles = '',
	titleStyles = '',
	swatchesStyles = '',
}) {
	const themeClasses = {
		light: 'bg-white text-neutral-900',
		dark: 'bg-neutral-900 text-white',
		gray: 'bg-neutral-100 text-neutral-900',
	}

	return (
		<section className={`py-16 px-6 lg:px-16 ${themeClasses[theme] || themeClasses.light} ${className}`}>
			<div className={`max-w-4xl mx-auto text-center ${containerStyles}`}>
				{label && (
					<span
						className={`block text-xs text-cyan-600 uppercase tracking-[0.2em] mb-4 ${labelStyles}`}
						{...$label}
					>
						{label}
					</span>
				)}

				{title && (
					<h2
						className={`text-2xl lg:text-3xl font-light mb-12 ${titleStyles}`}
						style={{ fontFamily: "'Playfair Display', serif" }}
						{...$title}
					>
						{title}
					</h2>
				)}

				<div className={`flex flex-wrap justify-center gap-8 ${swatchesStyles}`}>
					{colors || (
						<div className="text-neutral-400 py-8">
							Drop Color Card components here...
						</div>
					)}
				</div>
			</div>
		</section>
	)
}
