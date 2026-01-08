"use client"
import { useState, useEffect } from "react"
import Stack, { onEntryChange } from "@/lib/cstack"
import Footer from "@/components/footer"
import Header from "@/components/header"
import Link from "next/link"
import { motion } from "framer-motion"

export default function BagsListing({ params }) {
	const [bags, setBags] = useState([])
	const [isLoading, setIsLoading] = useState(true)
	const [selectedColor, setSelectedColor] = useState({})

	const getContent = async () => {
		try {
			const bagsData = await Stack.getAllBags(params.locale)
			console.log("bags", bagsData)
			setBags(bagsData)
			setIsLoading(false)
		} catch (error) {
			console.error("Error fetching bags:", error)
			setIsLoading(false)
		}
	}

	useEffect(() => {
		getContent()
		onEntryChange(() => {
			getContent()
		})
	}, [])

	const handleColorSelect = (bagId, colorCode) => {
		setSelectedColor(prev => ({
			...prev,
			[bagId]: colorCode
		}))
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

	return (
		<div className="min-h-screen bg-white">
			<Header locale={params.locale} />

			{/* Hero Section */}
			<div className="relative h-[400px] bg-gradient-to-br from-slate-900 to-slate-700 overflow-hidden">
				<div className="absolute inset-0 opacity-20">
					<div className="absolute inset-0 bg-white/10" />
				</div>
				<div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
					<motion.h1
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="text-white text-4xl md:text-5xl tracking-wider"
					>
						Adventure Bags
					</motion.h1>
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="mt-6 text-gray-300 max-w-2xl text-lg"
					>
						Built for the long haul. Every bag in our collection is made with recycled materials
						and backed by our ironclad guarantee.
					</motion.p>
				</div>
			</div>

			{/* Products Grid */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{bags.map((bag, index) => {
						const currentColor = selectedColor[bag.uid] || bag.color_variants?.[0]?.color_code
						const inStockColors = bag.color_variants?.filter(c => c.in_stock) || []

						return (
							<motion.div
								key={bag.uid}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: index * 0.1 }}
								className="group"
								data-pageref={bag.uid}
								data-contenttype="bags"
								data-locale={params.locale}
							>
								<Link href={`/${params.locale}/bags${bag.url}`}>
									<div className="relative overflow-hidden bg-gray-100 aspect-[4/5]">
										{/* Placeholder for product image */}
										<div
											className="w-full h-full flex items-center justify-center transition-all duration-500 group-hover:scale-105"
											style={{ backgroundColor: currentColor || '#e5e7eb' }}
										>
											{bag.main_product_image?.url ? (
												<img
													src={bag.main_product_image.url}
													alt={bag.title}
													className="w-full h-full object-cover"
												/>
											) : (
												<div className="text-white text-center p-8">
													<svg
														className="w-24 h-24 mx-auto opacity-50"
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
													<p className="mt-4 text-sm opacity-75">{bag.title}</p>
												</div>
											)}
										</div>

										{/* Quick View Overlay */}
										<div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
											<span className="bg-white text-black px-6 py-3 text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
												View Details
											</span>
										</div>
									</div>
								</Link>

								<div className="mt-4">
									{/* Color Swatches */}
									{bag.color_variants?.length > 0 && (
										<div className="flex gap-2 mb-3">
											{bag.color_variants.map((color, colorIndex) => (
												<button
													key={colorIndex}
													onClick={() => handleColorSelect(bag.uid, color.color_code)}
													className={`w-5 h-5 rounded-full border-2 transition-all ${
														currentColor === color.color_code
															? 'border-gray-900 scale-110'
															: 'border-gray-300 hover:border-gray-500'
													} ${!color.in_stock ? 'opacity-40' : ''}`}
													style={{ backgroundColor: color.color_code }}
													title={color.color_name}
													disabled={!color.in_stock}
												/>
											))}
										</div>
									)}

									<Link href={`/${params.locale}/bags${bag.url}`}>
										<h3
											className="text-lg font-light tracking-wide text-gray-900 group-hover:text-cyan-600 transition-colors"
											{...bag.$?.title}
										>
											{bag.title}
										</h3>
									</Link>

									<p
										className="mt-1 text-sm text-gray-500 line-clamp-2"
										{...bag.$?.short_description}
									>
										{bag.short_description}
									</p>

									<p className="mt-2 text-lg font-medium text-gray-900" {...bag.$?.price}>
										${bag.price}
									</p>

									{/* Size Options */}
									{bag.size_variants?.length > 1 && (
										<p className="mt-1 text-xs text-gray-400">
											{bag.size_variants.length} sizes available
										</p>
									)}
								</div>
							</motion.div>
						)
					})}
				</div>

				{bags.length === 0 && (
					<div className="text-center py-20">
						<p className="text-gray-500">No bags available at the moment.</p>
					</div>
				)}
			</div>

			{/* Features Banner */}
			<div className="bg-slate-100 py-16">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
						<div>
							<div className="w-12 h-12 mx-auto mb-4 rounded-full bg-cyan-600 flex items-center justify-center">
								<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
								</svg>
							</div>
							<h3 className="text-lg font-light tracking-wide">Recycled Materials</h3>
							<p className="mt-2 text-sm text-gray-600">Made from post-consumer recycled plastics</p>
						</div>
						<div>
							<div className="w-12 h-12 mx-auto mb-4 rounded-full bg-cyan-600 flex items-center justify-center">
								<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
								</svg>
							</div>
							<h3 className="text-lg font-light tracking-wide">Ironclad Guarantee</h3>
							<p className="mt-2 text-sm text-gray-600">If it breaks, we fix or replace it</p>
						</div>
						<div>
							<div className="w-12 h-12 mx-auto mb-4 rounded-full bg-cyan-600 flex items-center justify-center">
								<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							</div>
							<h3 className="text-lg font-light tracking-wide">Fair Trade Certified</h3>
							<p className="mt-2 text-sm text-gray-600">Supporting fair wages worldwide</p>
						</div>
					</div>
				</div>
			</div>

			<Footer />
		</div>
	)
}

