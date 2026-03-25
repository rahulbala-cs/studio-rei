'use client'

/**
 * LogoStrip Component
 * A row of partner/brand logos with an optional label.
 * Use with LogoItem components dropped into the logos slot.
 *
 * @param {Object} props - Component props
 * @param {string} props.label - Section label (e.g. "Trusted By")
 * @param {React.ReactNode} props.logos - Slot for LogoItem components
 * @param {string} props.backgroundColor - Section background color
 */
export default function LogoStrip({
	label = 'Trusted By',
	$label,
	logos,
	backgroundColor = '',
	className = '',
	containerStyles = '',
	labelStyles = '',
	logosContainerStyles = '',
}) {
	return (
		<section
			className={`py-16 px-6 lg:px-16 bg-neutral-50 ${className}`}
			style={backgroundColor ? { backgroundColor } : undefined}
		>
			<div className={`max-w-6xl mx-auto ${containerStyles}`}>
				{label && (
					<span
						className={`block text-xs text-neutral-400 uppercase tracking-[0.2em] mb-8 text-center ${labelStyles}`}
						{...$label}
					>
						{label}
					</span>
				)}

				<div
					className={`flex flex-wrap items-center justify-center gap-8 md:gap-12 ${logosContainerStyles}`}
				>
					{logos || (
						<div className="text-center text-neutral-400 py-8">
							Drop Logo Item components here...
						</div>
					)}
				</div>
			</div>
		</section>
	)
}
