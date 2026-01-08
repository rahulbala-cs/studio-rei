'use client'

import { useState } from 'react'

/**
 * ColorCard Component
 * An individual color swatch card for use inside ColorSwatches.
 * Can be used with repeater for dynamic color mapping.
 *
 * @param {Object} props - Component props
 * @param {string} props.colorName - Name of the color
 * @param {string} props.colorCode - Hex color code
 * @param {boolean} props.inStock - Whether this color is in stock
 * @param {string} props.colorImage - Optional product image for this color
 */
export default function ColorCard({
	colorName = 'Black',
	$colorName,
	colorCode = '#1a1a1a',
	$colorCode,
	inStock = true,
	$inStock,
	colorImage,
	$colorImage,
	selected = false,
	className = '',
	swatchStyles = '',
	nameStyles = '',
	statusStyles = '',
}) {
	const [isSelected, setIsSelected] = useState(selected)

	const handleClick = () => {
		if (inStock) {
			setIsSelected(!isSelected)
		}
	}

	return (
		<button
			type="button"
			onClick={handleClick}
			className={`text-center transition-transform ${
				inStock ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed'
			} ${className}`}
			disabled={!inStock}
		>
			<div
				className={`w-16 h-16 rounded-full mx-auto mb-3 shadow-lg relative ${
					isSelected ? 'ring-2 ring-offset-2 ring-neutral-900' : ''
				} ${!inStock ? 'opacity-40' : ''} ${swatchStyles}`}
				style={{ backgroundColor: colorCode }}
				{...$colorCode}
			>
				{/* Show image if provided */}
				{colorImage && (
					<img
						src={colorImage}
						alt={colorName}
						className="w-full h-full rounded-full object-cover"
						{...$colorImage}
					/>
				)}

				{/* Out of stock indicator */}
				{!inStock && (
					<span className="absolute inset-0 flex items-center justify-center">
						<span className="w-[70%] h-0.5 bg-neutral-600 rotate-45 absolute" />
					</span>
				)}
			</div>

			<span
				className={`text-sm font-medium block ${nameStyles}`}
				{...$colorName}
			>
				{colorName}
			</span>

			<span className={`text-xs text-neutral-500 ${statusStyles}`}>
				{inStock ? 'In Stock' : 'Out of Stock'}
			</span>
		</button>
	)
}

