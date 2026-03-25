'use client'

/**
 * Divider Component
 * A spacer/divider for layout breathing room between sections.
 *
 * @param {Object} props - Component props
 * @param {string} props.height - Spacer height (small, medium, large)
 * @param {boolean} props.showLine - Whether to show a horizontal line
 * @param {string} props.lineColor - Color of the divider line
 */
export default function Divider({
	height = 'medium',
	showLine = false,
	lineColor = '#e5e5e5',
	className = '',
	lineStyles = '',
}) {
	const heightClasses = {
		small: 'py-4',
		medium: 'py-8',
		large: 'py-16',
	}

	return (
		<div className={`${heightClasses[height] || heightClasses.medium} ${className}`}>
			{showLine && (
				<hr
					className={`border-0 h-px max-w-6xl mx-auto ${lineStyles}`}
					style={{ backgroundColor: lineColor }}
				/>
			)}
		</div>
	)
}
