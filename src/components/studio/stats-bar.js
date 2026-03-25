'use client'

/**
 * StatsBar Component
 * A container section for displaying stat counters in a grid.
 * Use with StatItem components dropped into the items slot.
 *
 * @param {Object} props - Component props
 * @param {string} props.label - Section label
 * @param {string} props.title - Section title
 * @param {React.ReactNode} props.items - Slot for StatItem components
 * @param {string} props.columns - Number of grid columns (2, 3, 4)
 * @param {string} props.theme - Color theme (light, dark)
 */
export default function StatsBar({
	label = 'By the Numbers',
	$label,
	title = '',
	$title,
	items,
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
		'3': 'grid-cols-1 md:grid-cols-3',
		'4': 'grid-cols-2 md:grid-cols-4',
	}

	const themeClasses = {
		light: 'bg-white text-neutral-900',
		dark: 'bg-neutral-900 text-white',
	}

	return (
		<section className={`py-20 px-6 lg:px-16 ${themeClasses[theme] || themeClasses.light} ${className}`}>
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
					{items || (
						<div className="col-span-full text-center text-neutral-400 py-12">
							Drop Stat Item components here...
						</div>
					)}
				</div>
			</div>
		</section>
	)
}
