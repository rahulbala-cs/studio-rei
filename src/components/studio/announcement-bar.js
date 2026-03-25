'use client'

import { useState, useEffect } from 'react'

/**
 * AnnouncementBar Component
 * A thin notification strip for site-wide announcements.
 * Designed for marketers to swap messaging for seasonal campaigns.
 *
 * @param {Object} props - Component props
 * @param {string} props.message - Announcement message text
 * @param {string} props.linkText - Optional link text
 * @param {string} props.linkUrl - Optional link URL
 * @param {string} props.backgroundColor - Bar background color
 * @param {string} props.textColor - Text color
 * @param {boolean} props.dismissible - Whether the bar can be dismissed
 */
export default function AnnouncementBar({
	message = 'Free shipping on orders over $100',
	$message,
	linkText = '',
	$linkText,
	linkUrl = '#',
	backgroundColor = '#004D6E',
	textColor = '#ffffff',
	dismissible = false,
	className = '',
	containerStyles = '',
	messageStyles = '',
	linkStyles = '',
}) {
	const [dismissed, setDismissed] = useState(false)

	useEffect(() => {
		setDismissed(false)
	}, [message, backgroundColor, dismissible])

	if (dismissed) return null

	return (
		<div
			className={`py-3 px-4 ${className}`}
			style={{ backgroundColor, color: textColor }}
		>
			<div className={`max-w-6xl mx-auto flex items-center justify-center gap-4 text-sm ${containerStyles}`}>
				<span
					className={`${messageStyles}`}
					{...$message}
				>
					{message}
				</span>

				{linkText && (
					<a
						href={linkUrl}
						className={`font-semibold underline underline-offset-2 hover:opacity-80 transition-opacity ${linkStyles}`}
						{...$linkText}
					>
						{linkText}
					</a>
				)}

				{dismissible && (
					<button
						onClick={() => setDismissed(true)}
						className="ml-4 opacity-70 hover:opacity-100 transition-opacity"
						aria-label="Dismiss"
					>
						<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
						</svg>
					</button>
				)}
			</div>
		</div>
	)
}
