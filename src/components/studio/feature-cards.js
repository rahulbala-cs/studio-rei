'use client'

/**
 * FeatureCards Component
 * A container for displaying feature highlights in a grid layout.
 * Accepts FeatureCard components as children via slot.
 *
 * @param {Object} props - Component props
 * @param {string} props.label - Section label
 * @param {string} props.title - Section title
 * @param {React.ReactNode} props.cards - Slot for FeatureCard components
 */
export default function FeatureCards({
	label = 'Key Features',
	$label,
	title = 'Built for Adventure',
	$title,
	cards,
	columns = '3',
	theme = 'light',
	className = '',
	containerStyles = '',
	labelStyles = '',
	titleStyles = '',
	gridStyles = '',
}) {
	const columnClasses = {
		'2': 'grid-cols-1 md:grid-cols-2',
		'3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
		'4': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
	}

	const themeClasses = {
		light: 'bg-white text-neutral-900',
		dark: 'bg-neutral-900 text-white',
		gray: 'bg-neutral-100 text-neutral-900',
	}

	return (
		<section className={`py-24 px-6 lg:px-16 ${themeClasses[theme] || themeClasses.light} ${className}`}>
			<div className={`max-w-6xl mx-auto ${containerStyles}`}>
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
						className={`text-3xl lg:text-4xl font-light text-center mb-12 ${titleStyles}`}
						style={{ fontFamily: "'Playfair Display', serif" }}
						{...$title}
					>
						{title}
					</h2>
				)}

				<div
					className={`grid ${columnClasses[columns] || columnClasses['3']} gap-8 ${gridStyles}`}
				>
					{cards || (
						<div className="col-span-full text-center text-neutral-400 py-12">
							Drop Feature Card components here...
						</div>
					)}
				</div>
			</div>
		</section>
	)
}

