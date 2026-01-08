'use client'

/**
 * TestimonySection Component
 * A container component for displaying multiple testimonies with a title section.
 * Supports slots for dropping child components in Studio.
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.titleSection - Slot for the header/title components
 * @param {React.ReactNode} props.testimonies - Slot for UserTestimony components
 * @param {string} props.className - Styles for the section container (default style)
 * @param {string} props.titleContainerStyles - Styles for the title container
 * @param {string} props.gridContainerStyles - Styles for the testimonies grid
 */
export default function TestimonySection({
  titleSection,
  testimonies,
  className = '',
  titleContainerStyles = '',
  gridContainerStyles = '',
}) {
  return (
    <section className={`w-full py-16 px-6 md:px-12 ${className}`}>
      {/* Title Section Slot */}
      <div className={`text-center mb-12 ${titleContainerStyles}`}>
        {titleSection || (
          <h2 className="text-3xl font-light tracking-wide text-neutral-800">
            What Our Guests Say
          </h2>
        )}
      </div>

      {/* Testimonies Slot - Grid layout for dropped components */}
      {testimonies && (
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto ${gridContainerStyles}`}
        >
          {testimonies}
        </div>
      )}
    </section>
  )
}

