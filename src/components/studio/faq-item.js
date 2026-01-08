'use client'

import { useState } from 'react'

/**
 * FAQItem Component
 * An individual FAQ accordion item with question and answer.
 *
 * @param {Object} props - Component props
 * @param {string} props.question - The FAQ question
 * @param {string} props.answer - The FAQ answer
 * @param {boolean} props.defaultOpen - Whether the item is open by default
 */
export default function FAQItem({
	question = 'What is the answer to this question?',
	$question,
	answer = 'Here is a detailed answer that provides helpful information to the user.',
	$answer,
	defaultOpen = false,
	className = '',
	questionStyles = '',
	answerStyles = '',
}) {
	const [isOpen, setIsOpen] = useState(defaultOpen)

	return (
		<div className={`border-b border-neutral-200 ${className}`}>
			<button
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				className={`w-full flex justify-between items-center py-5 text-left hover:text-cyan-600 transition-colors ${questionStyles}`}
			>
				<span
					className="text-base font-medium pr-4"
					{...$question}
				>
					{question}
				</span>
				<svg
					className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
						isOpen ? 'rotate-180' : ''
					}`}
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M19 9l-7 7-7-7"
					/>
				</svg>
			</button>

			<div
				className={`overflow-hidden transition-all duration-300 ${
					isOpen ? 'max-h-96 pb-5' : 'max-h-0'
				}`}
			>
				<p
					className={`text-neutral-600 leading-relaxed ${answerStyles}`}
					{...$answer}
				>
					{answer}
				</p>
			</div>
		</div>
	)
}

