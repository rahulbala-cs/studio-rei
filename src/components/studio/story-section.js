'use client'

/**
 * StorySection Component
 * A rich text content section for product storytelling.
 * Features a label and description text field for easy content mapping.
 *
 * @param {Object} props - Component props
 * @param {string} props.label - Section label (e.g., "The Story")
 * @param {string} props.description - Main content text (supports HTML)
 */
export default function StorySection({
	label = 'The Story',
	$label,
	description = '<p>Enter your product story here. This section supports rich text formatting.</p><p>You can add multiple paragraphs, <strong>bold text</strong>, and more to tell your product\'s story.</p>',
	$description,
	textAlignment = 'left',
	className = '',
	containerStyles = '',
	labelStyles = '',
	descriptionStyles = '',
}) {
	const alignmentClasses = {
		left: 'text-left',
		center: 'text-center',
		right: 'text-right',
	}

	return (
		<section className={`py-24 px-6 lg:px-16 bg-white ${className}`}>
			<div className={`max-w-3xl mx-auto ${alignmentClasses[textAlignment] || alignmentClasses.left} ${containerStyles}`}>
				{label && (
					<span
						className={`block text-xs text-cyan-600 uppercase tracking-[0.2em] mb-6 ${labelStyles}`}
						{...$label}
					>
						{label}
					</span>
				)}

				<div
					className={`prose prose-lg prose-neutral max-w-none ${descriptionStyles}`}
					style={{
						fontFamily: "'Inter', sans-serif",
					}}
					dangerouslySetInnerHTML={{ __html: description }}
					{...$description}
				/>
			</div>
		</section>
	)
}
