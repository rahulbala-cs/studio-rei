"use client"
import { useState, useEffect } from "react"
import Stack, { onEntryChange } from "@/lib/cstack"
import Footer from "@/components/footer"
import Header from "@/components/header"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeftIcon, ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline"
import { useRouter } from "next/navigation"

export default function BagDetail({ params }) {
	const [bag, setBag] = useState(null)
	const [isLoading, setIsLoading] = useState(true)
	const [selectedColor, setSelectedColor] = useState(null)
	const [selectedSize, setSelectedSize] = useState(null)
	const [expandedSections, setExpandedSections] = useState({})
	const router = useRouter()

	const getContent = async () => {
		try {
			const bagUrl = "/bags/" + params.id
			const bagData = await Stack.getBagByUrl(bagUrl, params.locale)
			console.log("bag detail", bagData)
			setBag(bagData)

			// Set default selections
			if (bagData?.color_variants?.length > 0) {
				const inStock = bagData.color_variants.find(c => c.in_stock)
				setSelectedColor(inStock || bagData.color_variants[0])
			}
			if (bagData?.size_variants?.length > 0) {
				const inStock = bagData.size_variants.find(s => s.size_in_stock)
				setSelectedSize(inStock || bagData.size_variants[0])
			}

			setIsLoading(false)
		} catch (error) {
			console.error("Error fetching bag:", error)
			setIsLoading(false)
		}
	}

	useEffect(() => {
		getContent()
		onEntryChange(() => {
			getContent()
		})
	}, [])

	const toggleSection = (sectionId) => {
		setExpandedSections(prev => ({
			...prev,
			[sectionId]: !prev[sectionId]
		}))
	}

	const calculatePrice = () => {
		if (!bag?.price) return 0
		const basePrice = bag.price
		const sizeModifier = selectedSize?.price_modifier || 0
		return basePrice + sizeModifier
	}

	const getSustainabilityIcon = (badge) => {
		const icons = {
			recycled: "♻️",
			organic: "🌿",
			fair_trade: "🤝",
			carbon_neutral: "🌍",
			none: ""
		}
		return icons[badge] || ""
	}

	const getCareIcon = (icon) => {
		const icons = {
			wash: "🧺",
			iron: "🔥",
			bleach: "⚗️",
			dry_clean: "👔",
			do_not_tumble_dry: "❌",
			spot_clean: "💧",
			air_dry: "💨"
		}
		return icons[icon] || "📋"
	}

	if (isLoading) {
		return (
			<div className="min-h-screen bg-white">
				<Header locale={params.locale} />
				<div className="flex items-center justify-center h-[60vh]">
					<div className="animate-pulse text-gray-400">Loading...</div>
				</div>
			</div>
		)
	}

	if (!bag) {
		return (
			<div className="min-h-screen bg-white">
				<Header locale={params.locale} />
				<div className="flex flex-col items-center justify-center h-[60vh]">
					<p className="text-gray-500 mb-4">Bag not found</p>
					<Link href={`/${params.locale}/bags`} className="text-cyan-600 hover:underline">
						← Back to all bags
					</Link>
				</div>
			</div>
		)
	}

	return (
		<div
			className="min-h-screen bg-white"
			data-pageref={bag?.uid}
			data-contenttype="bags"
			data-locale={params.locale}
		>
			<Header locale={params.locale} />

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{/* Breadcrumb */}
				<button
					onClick={() => router.back()}
					className="flex items-center text-cyan-600 hover:text-cyan-700 transition-colors mb-8"
				>
					<ArrowLeftIcon className="h-5 w-5 mr-2" />
					<span className="text-sm tracking-wide">Back to bags</span>
				</button>

				{/* Main Product Section */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
					{/* Product Image */}
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5 }}
						className="relative"
					>
						<div
							className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden"
							style={{ backgroundColor: selectedColor?.color_code || '#f3f4f6' }}
						>
							{bag.main_product_image?.url ? (
								<img
									src={bag.main_product_image.url}
									alt={bag.title}
									className="w-full h-full object-cover"
									{...bag.$?.main_product_image}
								/>
							) : (
								<div className="text-white text-center p-8">
									<svg
										className="w-32 h-32 mx-auto opacity-30"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={1}
											d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
										/>
									</svg>
								</div>
							)}
						</div>

						{/* Lifestyle Image (if available) */}
						{bag.lifestyle_hero_image?.url && (
							<div className="mt-4 aspect-video overflow-hidden">
								<img
									src={bag.lifestyle_hero_image.url}
									alt={`${bag.title} lifestyle`}
									className="w-full h-full object-cover"
									{...bag.$?.lifestyle_hero_image}
								/>
							</div>
						)}
					</motion.div>

					{/* Product Info */}
					<motion.div
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5, delay: 0.1 }}
						className="flex flex-col"
					>
						<h1 className="text-3xl md:text-4xl font-light tracking-wide text-gray-900" {...bag.$?.title}>
							{bag.title}
						</h1>

						<p className="mt-4 text-xl text-gray-600" {...bag.$?.short_description}>
							{bag.short_description}
						</p>

						<p className="mt-6 text-3xl font-medium text-gray-900">
							${calculatePrice().toFixed(2)}
							{selectedSize?.price_modifier > 0 && (
								<span className="text-sm text-gray-500 ml-2">
									(+${selectedSize.price_modifier} for {selectedSize.size_name})
								</span>
							)}
							{selectedSize?.price_modifier < 0 && (
								<span className="text-sm text-green-600 ml-2">
									(${selectedSize.price_modifier} for {selectedSize.size_name})
								</span>
							)}
						</p>

						{/* Color Selection */}
						{bag.color_variants?.length > 0 && (
							<div className="mt-8">
								<p className="text-sm font-medium text-gray-700 mb-3">
									Color: <span className="font-light">{selectedColor?.color_name}</span>
								</p>
								<div className="flex gap-3">
									{bag.color_variants.map((color, index) => (
										<button
											key={index}
											onClick={() => color.in_stock && setSelectedColor(color)}
											className={`w-10 h-10 rounded-full border-2 transition-all relative ${
												selectedColor?.color_code === color.color_code
													? 'border-gray-900 ring-2 ring-offset-2 ring-gray-900'
													: 'border-gray-300 hover:border-gray-500'
											} ${!color.in_stock ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
											style={{ backgroundColor: color.color_code }}
											title={color.color_name}
										>
											{!color.in_stock && (
												<span className="absolute inset-0 flex items-center justify-center">
													<span className="w-full h-0.5 bg-gray-500 rotate-45 absolute" />
												</span>
											)}
										</button>
									))}
								</div>
							</div>
						)}

						{/* Size Selection */}
						{bag.size_variants?.length > 0 && (
							<div className="mt-8">
								<p className="text-sm font-medium text-gray-700 mb-3">Size</p>
								<div className="flex flex-wrap gap-3">
									{bag.size_variants.map((size, index) => (
										<button
											key={index}
											onClick={() => size.size_in_stock && setSelectedSize(size)}
											className={`px-4 py-3 border transition-all ${
												selectedSize?.size_code === size.size_code
													? 'border-gray-900 bg-gray-900 text-white'
													: 'border-gray-300 hover:border-gray-500'
											} ${!size.size_in_stock ? 'opacity-40 cursor-not-allowed line-through' : 'cursor-pointer'}`}
											disabled={!size.size_in_stock}
										>
											<span className="text-sm font-medium">{size.size_name}</span>
											{size.capacity && (
												<span className="block text-xs opacity-75">{size.capacity}</span>
											)}
										</button>
									))}
								</div>
								{selectedSize?.dimensions && (
									<p className="mt-2 text-xs text-gray-500">
										Dimensions: {selectedSize.dimensions}
									</p>
								)}
							</div>
						)}

						{/* Add to Cart Button */}
						<button className="mt-8 w-full bg-cyan-600 text-white py-4 px-8 text-sm tracking-widest uppercase font-bold hover:bg-cyan-700 transition-colors">
							Add to Bag
						</button>

						{/* Tech Specs */}
						{bag.tech_specs?.length > 0 && (
							<div className="mt-10 border-t pt-6">
								<h3 className="text-sm font-medium text-gray-700 mb-4 tracking-wide uppercase">
									Technical Specifications
								</h3>
								<dl className="grid grid-cols-2 gap-4">
									{bag.tech_specs.map((spec, index) => (
										<div key={index} className="border-b pb-2">
											<dt className="text-xs text-gray-500 uppercase tracking-wide">
												{spec.spec_name}
											</dt>
											<dd className="text-sm text-gray-900 mt-1">
												{spec.spec_value}
											</dd>
										</div>
									))}
								</dl>
							</div>
						)}
					</motion.div>
				</div>

				{/* Long Description */}
				{bag.long_description && (
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.2 }}
						className="mt-16 max-w-3xl"
					>
						<h2 className="text-2xl font-light tracking-wide text-gray-900 mb-6">
							Product Story
						</h2>
						<div
							className="prose prose-lg prose-gray"
							dangerouslySetInnerHTML={{ __html: bag.long_description }}
							{...bag.$?.long_description}
						/>
					</motion.div>
				)}

				{/* Supplementary Content Blocks */}
				{bag.supplementary_content?.length > 0 && (
					<div className="mt-16 space-y-6">
						{bag.supplementary_content.map((block, blockIndex) => {
							// FAQ Section
							if (block.faq_section) {
								const section = block.faq_section
								const sectionId = `faq-${blockIndex}`
								return (
									<motion.div
										key={blockIndex}
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.5, delay: 0.3 + blockIndex * 0.1 }}
										className="border rounded-lg overflow-hidden"
									>
										<button
											onClick={() => toggleSection(sectionId)}
											className="w-full px-6 py-4 bg-gray-50 flex justify-between items-center hover:bg-gray-100 transition-colors"
										>
											<h3 className="text-lg font-light tracking-wide">
												{section.section_title || "Frequently Asked Questions"}
											</h3>
											{expandedSections[sectionId] ? (
												<ChevronUpIcon className="w-5 h-5" />
											) : (
												<ChevronDownIcon className="w-5 h-5" />
											)}
										</button>
										<AnimatePresence>
											{expandedSections[sectionId] && (
												<motion.div
													initial={{ height: 0, opacity: 0 }}
													animate={{ height: "auto", opacity: 1 }}
													exit={{ height: 0, opacity: 0 }}
													transition={{ duration: 0.3 }}
													className="overflow-hidden"
												>
													<div className="p-6 space-y-6">
														{section.faq_items?.map((faq, faqIndex) => (
															<div key={faqIndex} className="border-b pb-4 last:border-b-0">
																<h4 className="font-medium text-gray-900 mb-2">
																	{faq.question}
																</h4>
																<p className="text-gray-600 text-sm leading-relaxed">
																	{faq.answer}
																</p>
															</div>
														))}
													</div>
												</motion.div>
											)}
										</AnimatePresence>
									</motion.div>
								)
							}

							// Care Instructions
							if (block.care_instructions) {
								const section = block.care_instructions
								const sectionId = `care-${blockIndex}`
								return (
									<motion.div
										key={blockIndex}
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.5, delay: 0.3 + blockIndex * 0.1 }}
										className="border rounded-lg overflow-hidden"
									>
										<button
											onClick={() => toggleSection(sectionId)}
											className="w-full px-6 py-4 bg-gray-50 flex justify-between items-center hover:bg-gray-100 transition-colors"
										>
											<h3 className="text-lg font-light tracking-wide">
												{section.section_title || "Care Instructions"}
											</h3>
											{expandedSections[sectionId] ? (
												<ChevronUpIcon className="w-5 h-5" />
											) : (
												<ChevronDownIcon className="w-5 h-5" />
											)}
										</button>
										<AnimatePresence>
											{expandedSections[sectionId] && (
												<motion.div
													initial={{ height: 0, opacity: 0 }}
													animate={{ height: "auto", opacity: 1 }}
													exit={{ height: 0, opacity: 0 }}
													transition={{ duration: 0.3 }}
													className="overflow-hidden"
												>
													<div className="p-6">
														<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
															{section.care_items?.map((care, careIndex) => (
																<div
																	key={careIndex}
																	className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
																>
																	<span className="text-2xl">{getCareIcon(care.icon)}</span>
																	<p className="text-sm text-gray-700">
																		{care.instruction_text}
																	</p>
																</div>
															))}
														</div>
													</div>
												</motion.div>
											)}
										</AnimatePresence>
									</motion.div>
								)
							}

							// Feature Highlights
							if (block.feature_highlights) {
								const section = block.feature_highlights
								const sectionId = `features-${blockIndex}`
								return (
									<motion.div
										key={blockIndex}
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.5, delay: 0.3 + blockIndex * 0.1 }}
										className="border rounded-lg overflow-hidden"
									>
										<button
											onClick={() => toggleSection(sectionId)}
											className="w-full px-6 py-4 bg-gray-50 flex justify-between items-center hover:bg-gray-100 transition-colors"
										>
											<h3 className="text-lg font-light tracking-wide">
												{section.section_title || "Features"}
											</h3>
											{expandedSections[sectionId] ? (
												<ChevronUpIcon className="w-5 h-5" />
											) : (
												<ChevronDownIcon className="w-5 h-5" />
											)}
										</button>
										<AnimatePresence>
											{expandedSections[sectionId] && (
												<motion.div
													initial={{ height: 0, opacity: 0 }}
													animate={{ height: "auto", opacity: 1 }}
													exit={{ height: 0, opacity: 0 }}
													transition={{ duration: 0.3 }}
													className="overflow-hidden"
												>
													<div className="p-6">
														<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
															{section.features?.map((feature, featureIndex) => (
																<div key={featureIndex} className="text-center">
																	{feature.feature_image?.url && (
																		<img
																			src={feature.feature_image.url}
																			alt={feature.feature_title}
																			className="w-full h-40 object-cover rounded-lg mb-4"
																		/>
																	)}
																	<h4 className="font-medium text-gray-900">
																		{feature.feature_title}
																	</h4>
																	{feature.feature_description && (
																		<p className="mt-2 text-sm text-gray-600">
																			{feature.feature_description}
																		</p>
																	)}
																</div>
															))}
														</div>
													</div>
												</motion.div>
											)}
										</AnimatePresence>
									</motion.div>
								)
							}

							// Material Details
							if (block.material_details) {
								const section = block.material_details
								const sectionId = `materials-${blockIndex}`
								return (
									<motion.div
										key={blockIndex}
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.5, delay: 0.3 + blockIndex * 0.1 }}
										className="border rounded-lg overflow-hidden"
									>
										<button
											onClick={() => toggleSection(sectionId)}
											className="w-full px-6 py-4 bg-gray-50 flex justify-between items-center hover:bg-gray-100 transition-colors"
										>
											<h3 className="text-lg font-light tracking-wide">
												{section.section_title || "Materials & Sustainability"}
											</h3>
											{expandedSections[sectionId] ? (
												<ChevronUpIcon className="w-5 h-5" />
											) : (
												<ChevronDownIcon className="w-5 h-5" />
											)}
										</button>
										<AnimatePresence>
											{expandedSections[sectionId] && (
												<motion.div
													initial={{ height: 0, opacity: 0 }}
													animate={{ height: "auto", opacity: 1 }}
													exit={{ height: 0, opacity: 0 }}
													transition={{ duration: 0.3 }}
													className="overflow-hidden"
												>
													<div className="p-6">
														<div className="space-y-6">
															{section.materials?.map((material, materialIndex) => (
																<div
																	key={materialIndex}
																	className="flex items-start gap-4 p-4 border rounded-lg"
																>
																	<span className="text-2xl">
																		{getSustainabilityIcon(material.sustainability_badge)}
																	</span>
																	<div>
																		<h4 className="font-medium text-gray-900">
																			{material.material_name}
																		</h4>
																		{material.material_description && (
																			<p className="mt-1 text-sm text-gray-600">
																				{material.material_description}
																			</p>
																		)}
																		{material.sustainability_badge && material.sustainability_badge !== "none" && (
																			<span className="inline-block mt-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full capitalize">
																				{material.sustainability_badge.replace("_", " ")}
																			</span>
																		)}
																	</div>
																</div>
															))}
														</div>
													</div>
												</motion.div>
											)}
										</AnimatePresence>
									</motion.div>
								)
							}

							return null
						})}
					</div>
				)}
			</div>

			<Footer />
		</div>
	)
}

