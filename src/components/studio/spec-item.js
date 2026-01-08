'use client'

/**
 * SpecItem Component
 * An individual specification card showing name and value.
 *
 * @param {Object} props - Component props
 * @param {string} props.specName - The specification name/label
 * @param {string} props.specValue - The specification value
 */
export default function SpecItem({
	specName = 'Specification',
	$specName,
	specValue = 'Value',
	$specValue,
	className = '',
	nameStyles = '',
	valueStyles = '',
}) {
	return (
		<div
			className={`p-6 bg-white/5 border border-white/10 text-center ${className}`}
		>
			<div
				className={`text-xs text-neutral-400 uppercase tracking-widest mb-2 ${nameStyles}`}
				{...$specName}
			>
				{specName}
			</div>
			<div
				className={`text-lg font-medium text-white ${valueStyles}`}
				{...$specValue}
			>
				{specValue}
			</div>
		</div>
	)
}

