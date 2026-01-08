'use client'

/**
 * FAQSection Component
 * A container for FAQ items with accordion functionality.
 * Accepts FAQItem components as children via slot.
 *
 * @param {Object} props - Component props
 * @param {string} props.label - Section label
 * @param {string} props.title - Section title
 * @param {React.ReactNode} props.items - Slot for FAQItem components
 */
export default function FAQSection({
	label = 'Questions & Answers',
	$label,
	title = 'Frequently Asked Questions',
	$title,
	items,
	theme = 'light',
	className = '',
	containerStyles = '',
	labelStyles = '',
	titleStyles = '',
	listStyles = '',
}) {
	const themeClasses = {
		light: 'bg-white text-neutral-900',
		dark: 'bg-neutral-900 text-white',
		gray: 'bg-neutral-100 text-neutral-900',
	}

	return (
		<section className={`py-24 px-6 lg:px-16 ${themeClasses[theme] || themeClasses.light} ${className}`}>
			<div className={`max-w-3xl mx-auto ${containerStyles}`}>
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

				<div className={`divide-y divide-neutral-200 ${listStyles}`}>
					{items || (
						<div className="text-center text-neutral-400 py-12">
							Drop FAQ Item components here...
						</div>
					)}
				</div>
			</div>
		</section>
	)
}

