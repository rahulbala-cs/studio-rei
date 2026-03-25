'use client'

import { useState } from 'react'

/**
 * NewsletterSection Component
 * An email capture section with heading, description, and styled form.
 *
 * @param {Object} props - Component props
 * @param {string} props.title - Section title
 * @param {string} props.description - Supporting description text
 * @param {string} props.placeholder - Input placeholder text
 * @param {string} props.buttonText - Submit button text
 * @param {string} props.backgroundColor - Section background color
 * @param {string} props.theme - Color theme (light, dark)
 */
export default function NewsletterSection({
	title = 'Stay in the Loop',
	$title,
	description = 'Get the latest updates, exclusive offers, and adventure inspiration delivered to your inbox.',
	$description,
	placeholder = 'Enter your email address',
	buttonText = 'Subscribe',
	$buttonText,
	backgroundColor = '',
	theme = 'light',
	className = '',
	containerStyles = '',
	titleStyles = '',
	descriptionStyles = '',
	inputStyles = '',
	buttonStyles = '',
}) {
	const [email, setEmail] = useState('')

	const themeClasses = {
		light: 'bg-neutral-50 text-neutral-900',
		dark: 'bg-neutral-900 text-white',
	}

	const inputThemeClasses = {
		light: 'bg-white border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-cyan-600',
		dark: 'bg-neutral-800 border-neutral-700 text-white placeholder-neutral-500 focus:border-cyan-500',
	}

	return (
		<section
			className={`py-20 px-6 lg:px-16 ${themeClasses[theme] || themeClasses.light} ${className}`}
			style={backgroundColor ? { backgroundColor } : undefined}
		>
			<div className={`max-w-2xl mx-auto text-center ${containerStyles}`}>
				<h2
					className={`text-3xl lg:text-4xl font-light mb-4 ${titleStyles}`}
					style={{ fontFamily: "'Playfair Display', serif" }}
					{...$title}
				>
					{title}
				</h2>

				<p
					className={`text-base opacity-75 mb-8 leading-relaxed ${descriptionStyles}`}
					{...$description}
				>
					{description}
				</p>

				<form
					onSubmit={(e) => e.preventDefault()}
					className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
				>
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder={placeholder}
						className={`flex-1 px-4 py-3 border rounded-sm text-sm outline-none transition-colors ${
							inputThemeClasses[theme] || inputThemeClasses.light
						} ${inputStyles}`}
					/>
					<button
						type="submit"
						className={`bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 text-sm font-semibold uppercase tracking-widest transition-colors ${buttonStyles}`}
						{...$buttonText}
					>
						{buttonText}
					</button>
				</form>
			</div>
		</section>
	)
}
