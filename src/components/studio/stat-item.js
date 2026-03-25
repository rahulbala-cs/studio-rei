'use client'

/**
 * StatItem Component
 * An individual stat counter card for use inside StatsBar.
 * Displays a large value with a label and optional icon.
 *
 * @param {Object} props - Component props
 * @param {string} props.value - The stat value (e.g. "10K+", "99%")
 * @param {string} props.label - Description label (e.g. "Happy Customers")
 * @param {string} props.icon - Optional emoji or icon character
 */
export default function StatItem({
	value = '100+',
	$value,
	label = 'Stat Label',
	$label,
	icon = '',
	$icon,
	className = '',
	valueStyles = '',
	labelStyles = '',
	iconStyles = '',
}) {
	return (
		<div className={`text-center py-6 ${className}`}>
			{icon && (
				<span
					className={`block text-3xl mb-3 ${iconStyles}`}
					{...$icon}
				>
					{icon}
				</span>
			)}

			<div
				className={`text-4xl lg:text-5xl font-light mb-2 ${valueStyles}`}
				style={{ fontFamily: "'Playfair Display', serif" }}
				{...$value}
			>
				{value}
			</div>

			<div
				className={`text-sm uppercase tracking-[0.15em] opacity-70 ${labelStyles}`}
				{...$label}
			>
				{label}
			</div>
		</div>
	)
}
