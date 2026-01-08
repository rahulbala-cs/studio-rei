'use client'

import { useState } from 'react'

/**
 * SizeCard Component
 * An individual size variant card for use inside SizesSection.
 * Can be used with repeater for dynamic size mapping.
 *
 * @param {Object} props - Component props
 * @param {string} props.sizeName - Size name (e.g., "32L", "Medium")
 * @param {string} props.sizeCode - Size code (e.g., "M", "32L")
 * @param {string} props.dimensions - Size dimensions
 * @param {string} props.capacity - Size capacity
 * @param {string} props.price - Price or price modifier
 * @param {boolean} props.inStock - Whether this size is in stock
 */
export default function SizeCard({
	sizeName = '32L',
	$sizeName,
	sizeCode = '32L',
	$sizeCode,
	dimensions = '53cm x 31cm x 18cm',
	$dimensions,
	capacity = '32 Liters',
	$capacity,
	price = '$169',
	$price,
	priceModifier = '',
	$priceModifier,
	inStock = true,
	$inStock,
	selected = false,
	variant = 'card',
	className = '',
	cardStyles = '',
	nameStyles = '',
	detailsStyles = '',
	priceStyles = '',
}) {
	const [isSelected, setIsSelected] = useState(selected)

	const handleClick = () => {
		if (inStock) {
			setIsSelected(!isSelected)
		}
	}

	// Compact button variant
	if (variant === 'button') {
		return (
			<button
				type="button"
				onClick={handleClick}
				className={`px-6 py-4 border transition-all ${
					isSelected
						? 'border-neutral-900 bg-neutral-900 text-white'
						: 'border-neutral-300 hover:border-neutral-500'
				} ${!inStock ? 'opacity-40 cursor-not-allowed line-through' : 'cursor-pointer'} ${className}`}
				disabled={!inStock}
			>
				<span className={`text-sm font-medium block ${nameStyles}`} {...$sizeName}>
					{sizeName}
				</span>
				{capacity && (
					<span className={`text-xs opacity-75 block ${detailsStyles}`} {...$capacity}>
						{capacity}
					</span>
				)}
			</button>
		)
	}

	// Full card variant (default)
	return (
		<button
			type="button"
			onClick={handleClick}
			className={`w-full text-left p-4 border-l-4 transition-all ${
				isSelected
					? 'border-l-cyan-600 bg-cyan-50'
					: 'border-l-neutral-300 bg-white hover:border-l-neutral-500'
			} ${!inStock ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'} ${cardStyles} ${className}`}
			disabled={!inStock}
		>
			<div className="flex justify-between items-start">
				<div>
					<div className={`font-semibold text-lg ${nameStyles}`} {...$sizeName}>
						{sizeName}
						{!inStock && <span className="ml-2 text-xs text-red-500">(Out of Stock)</span>}
					</div>
					{(dimensions || capacity) && (
						<div className={`text-sm text-neutral-500 mt-1 ${detailsStyles}`}>
							{dimensions && <span {...$dimensions}>{dimensions}</span>}
							{dimensions && capacity && <span> • </span>}
							{capacity && <span {...$capacity}>{capacity}</span>}
						</div>
					)}
				</div>
				<div className={`text-right ${priceStyles}`}>
					<div className="font-medium text-cyan-600" {...$price}>
						{price}
					</div>
					{priceModifier && (
						<div className="text-xs text-neutral-500" {...$priceModifier}>
							{priceModifier}
						</div>
					)}
				</div>
			</div>
		</button>
	)
}

