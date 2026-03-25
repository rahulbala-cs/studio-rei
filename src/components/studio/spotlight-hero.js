'use client'

import { useState } from 'react'

/**
 * SpotlightHero Component
 * A hero section for product spotlight pages with split layout.
 * Left side: Product image, Right side: Title, description, price, CTA
 *
 * @param {Object} props - Component props
 * @param {string} props.image - URL of the product image
 * @param {string} props.title - Product title
 * @param {string} props.subtitle - Product description/tagline
 * @param {string} props.price - Product price
 * @param {string} props.ctaText - Call-to-action button text
 * @param {string} props.ctaLink - Call-to-action button link
 * @param {string} props.layout - Layout direction ('image-left' or 'image-right')
 * @param {string} props.theme - Color theme ('light' or 'dark')
 * @param {boolean} props.showEyebrow - Show/hide eyebrow label above title
 * @param {string} props.eyebrowLabel - Small label above the title
 * @param {string} props.badgeText - Floating badge on the image (e.g. "SALE", "NEW")
 * @param {string} props.ctaColor - Custom hex color for the CTA button
 * @param {string} props.imageOverlayColor - Tint color applied over the image
 * @param {number} props.imageOverlayOpacity - Opacity of the image tint (0–1)
 * @param {string} props.urgencyText - Scarcity/urgency text below the CTA
 * @param {string} props.imageAnimation - Animation on the image ('none', 'shimmer', 'kenburns', 'pulse')
 */
export default function SpotlightHero({
	image,
	$image,
	title = 'Product Title',
	$title,
	subtitle = 'A compelling product description that captures the essence of what makes this product special.',
	$subtitle,
	price = 0,
	$price,
	ctaText = 'Shop Now',
	$ctaText,
	ctaLink = '#',
	$ctaLink,
	layout = 'image-left',
	theme = 'dark',
	// Eyebrow
	showEyebrow = false,
	eyebrowLabel = 'New Arrival',
	$eyebrowLabel,
	// Badge
	badgeText = '',
	$badgeText,
	// CTA color
	ctaColor = '',
	// Image overlay
	imageOverlayColor = '#000000',
	imageOverlayOpacity = 0,
	// Urgency
	urgencyText = '',
	$urgencyText,
	// Animation
	imageAnimation = 'none',
	// Styles
	className = '',
	imageContainerStyles = '',
	contentContainerStyles = '',
	titleStyles = '',
	subtitleStyles = '',
	priceStyles = '',
	ctaStyles = '',
	eyebrowStyles = '',
	badgeStyles = '',
	urgencyStyles = '',
}) {
	const [ctaHovered, setCtaHovered] = useState(false)

	const isImageLeft = layout === 'image-left'
	const isDark = theme === 'dark'
	const imageUrl =
		typeof image === 'string'
			? image
			: image && typeof image === 'object'
				? image.url || image.image?.url || image.asset?.url
				: ''

	const formattedPrice =
		typeof price === 'number'
			? `$${Number.isInteger(price) ? price : price.toFixed(2)}`
			: price

	const getImageStyle = () => {
		switch (imageAnimation) {
			case 'kenburns':
				return { animation: 'sh-kenburns 12s ease-in-out infinite' }
			case 'pulse':
				return { animation: 'sh-pulse 3s ease-in-out infinite' }
			case 'float':
				return { animation: 'sh-float 4s ease-in-out infinite' }
			default:
				return {}
		}
	}

	const showShimmer = imageAnimation === 'shimmer'
	const showGlow = imageAnimation === 'glow'

	return (
		<>
			<style>{`
				@keyframes sh-kenburns {
					0%   { transform: scale(1)    translate(0, 0); }
					50%  { transform: scale(1.08) translate(-1%, -1%); }
					100% { transform: scale(1)    translate(0, 0); }
				}
				@keyframes sh-pulse {
					0%, 100% { transform: scale(1); }
					50%       { transform: scale(1.04); }
				}
				@keyframes sh-float {
					0%, 100% { transform: translateY(0); }
					50%       { transform: translateY(-14px); }
				}
				@keyframes sh-shimmer {
					0%   { transform: translateX(-120%) skewX(-20deg); }
					100% { transform: translateX(250%)  skewX(-20deg); }
				}
				@keyframes sh-glow {
					0%, 100% { opacity: 0; }
					50%       { opacity: 0.35; }
				}
			`}</style>

			<section
				className={`min-h-screen grid grid-cols-1 lg:grid-cols-2 ${isDark ? 'bg-neutral-900' : 'bg-white'} ${className}`}
			>
				{/* Image Section */}
				<div
					className={`relative ${isDark ? 'bg-neutral-800' : 'bg-neutral-100'} flex items-center justify-center min-h-[50vh] lg:min-h-screen overflow-hidden ${
						isImageLeft ? 'order-1' : 'order-1 lg:order-2'
					} ${imageContainerStyles}`}
				>
					{imageUrl ? (
						<img
							src={imageUrl}
							alt={title}
							className="w-full h-full object-cover"
							style={getImageStyle()}
							{...$image}
						/>
					) : (
						<div
							className={`text-center ${isDark ? 'text-neutral-500' : 'text-neutral-400'} p-8`}
							{...$image}
						>
							<svg
								className="w-24 h-24 mx-auto mb-4 opacity-50"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={1}
									d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
								/>
							</svg>
							<p className="text-sm uppercase tracking-widest">Product Image</p>
						</div>
					)}

					{/* Image color overlay / tint */}
					{imageOverlayOpacity > 0 && (
						<div
							className="absolute inset-0 pointer-events-none"
							style={{ backgroundColor: imageOverlayColor, opacity: imageOverlayOpacity }}
						/>
					)}

					{/* Shimmer sweep */}
					{showShimmer && (
						<div className="absolute inset-0 pointer-events-none overflow-hidden">
							<div
								style={{
									position: 'absolute',
									top: 0,
									bottom: 0,
									width: '40%',
									background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)',
									animation: 'sh-shimmer 3s ease-in-out infinite',
									animationDelay: '0.8s',
								}}
							/>
						</div>
					)}

					{/* Glow pulse */}
				{showGlow && (
					<div
						className="absolute inset-0 pointer-events-none"
						style={{
							background: 'radial-gradient(circle at 50% 40%, rgba(255,255,255,0.6) 0%, transparent 65%)',
							animation: 'sh-glow 3s ease-in-out infinite',
						}}
					/>
				)}

				{/* Badge */}
					{badgeText && (
						<div
							className={`absolute top-4 left-4 px-3 py-1.5 text-xs font-bold uppercase tracking-widest rounded-full text-white ${badgeStyles}`}
							style={{ backgroundColor: ctaColor || '#0891b2' }}
							{...$badgeText}
						>
							{badgeText}
						</div>
					)}
				</div>

				{/* Content Section */}
				<div
					className={`flex flex-col justify-center p-8 lg:p-16 ${isDark ? 'text-white' : 'text-neutral-900'} ${
						isImageLeft ? 'order-2' : 'order-2 lg:order-1'
					} ${contentContainerStyles}`}
				>
					{/* Eyebrow label */}
					{showEyebrow && eyebrowLabel && (
						<span
							className={`block text-xs uppercase tracking-[0.3em] mb-4 ${isDark ? 'text-cyan-400' : 'text-cyan-600'} ${eyebrowStyles}`}
							{...$eyebrowLabel}
						>
							{eyebrowLabel}
						</span>
					)}

					<h1
						className={`text-4xl lg:text-5xl font-light leading-tight mb-6 ${titleStyles}`}
						style={{ fontFamily: "'Playfair Display', serif" }}
						{...$title}
					>
						{title}
					</h1>

					<p
						className={`text-lg lg:text-xl font-light opacity-90 mb-8 leading-relaxed ${subtitleStyles}`}
						{...$subtitle}
					>
						{subtitle}
					</p>

					<div
						className={`text-4xl lg:text-5xl mb-8 ${priceStyles}`}
						style={{ fontFamily: "'Playfair Display', serif" }}
						{...$price}
					>
						{formattedPrice}
					</div>

					<div className="flex flex-col gap-3 self-start">
						<a
							href={ctaLink}
							className={`inline-block text-white px-10 py-4 text-sm font-semibold uppercase tracking-widest transition-all ${!ctaColor ? 'bg-cyan-600 hover:bg-cyan-700' : ''} ${ctaStyles}`}
							style={
								ctaColor
									? {
											backgroundColor: ctaColor,
											filter: ctaHovered ? 'brightness(0.85)' : 'brightness(1)',
										}
									: {}
							}
							onMouseEnter={() => setCtaHovered(true)}
							onMouseLeave={() => setCtaHovered(false)}
							{...$ctaLink}
							{...$ctaText}
						>
							{ctaText}
						</a>

						{/* Urgency / scarcity text */}
						{urgencyText && (
							<span
								className={`text-sm font-medium flex items-center gap-1.5 ${isDark ? 'text-orange-400' : 'text-orange-600'} ${urgencyStyles}`}
								{...$urgencyText}
							>
								<span className="inline-block w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
								{urgencyText}
							</span>
						)}
					</div>
				</div>
			</section>
		</>
	)
}
