'use client'

/**
 * SpecsGrid Component
 * A container for displaying technical specifications in a grid layout.
 * Accepts SpecItem components as children via slot.
 *
 * @param {Object} props - Component props
 * @param {string} props.label - Section label
 * @param {string} props.title - Section title
 * @param {React.ReactNode} props.items - Slot for SpecItem components
 */
export default function SpecsGrid({
	label = 'Technical Details',
	$label,
	title = 'Built to Perform',
	$title,
	items,
	columns = '3',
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

	return (
		<section className={`py-24 px-6 lg:px-16 bg-neutral-900 text-white ${className}`}>
			<div className={`max-w-6xl mx-auto ${containerStyles}`}>
				{label && (
					<span
						className={`block text-xs text-cyan-500 uppercase tracking-[0.2em] mb-4 text-center ${labelStyles}`}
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
					className={`grid ${columnClasses[columns] || columnClasses['3']} gap-6 ${gridStyles}`}
				>
					{items || (
						<div className="col-span-full text-center text-neutral-500 py-12">
							Drop Spec Item components here...
						</div>
					)}
				</div>
			</div>
		</section>
	)
}

