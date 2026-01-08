'use client'

/**
 * UserTestimony Component
 * A testimonial card component for Studio with quote, user name, title, and profile image.
 * Supports CSLP live preview binding and customizable styles.
 *
 * @param {Object} props - Component props
 * @param {string} props.quote - The testimonial quote text
 * @param {Object} props.$quote - CSLP tag for live preview binding
 * @param {string} props.userName - The name of the person giving the testimony
 * @param {Object} props.$userName - CSLP tag for live preview binding
 * @param {string} props.userTitle - The job title or role of the person
 * @param {Object} props.$userTitle - CSLP tag for live preview binding
 * @param {string} props.userImage - URL of the user's profile image
 * @param {Object} props.$userImage - CSLP tag for live preview binding
 * @param {string} props.className - Styles for the card container (default style)
 * @param {string} props.quoteSectionStyles - Styles for the quote section wrapper
 * @param {string} props.quoteStyles - Styles for the quote text
 * @param {string} props.nameStyles - Styles for the user name
 * @param {string} props.titleStyles - Styles for the user title
 * @param {string} props.imageStyles - Styles for the profile image
 */
export default function UserTestimony({
  quote = 'This product is amazing! It has completely transformed how we work.',
  $quote,
  userName = 'John Doe',
  $userName,
  userTitle = 'Marketing Manager',
  $userTitle,
  userImage,
  $userImage,
  className = '',
  quoteSectionStyles = '',
  quoteStyles = '',
  nameStyles = '',
  titleStyles = '',
  imageStyles = '',
}) {
  return (
    <div className={`bg-neutral-100 rounded-xl p-6 ${className}`}>
      {/* Quote Section */}
      <div className={`mb-4 ${quoteSectionStyles}`}>
        <p
          className={`text-base text-neutral-700 italic leading-relaxed ${quoteStyles}`}
          {...$quote}
        >
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* User Info Section */}
      <div className="flex items-center gap-4 mt-4">
        {userImage && (
          <img
            src={userImage}
            alt={userName}
            className={`w-12 h-12 rounded-full object-cover ${imageStyles}`}
            {...$userImage}
          />
        )}
        <div>
          <h4
            className={`font-semibold text-neutral-800 ${nameStyles}`}
            {...$userName}
          >
            {userName}
          </h4>
          <p
            className={`text-sm text-neutral-500 ${titleStyles}`}
            {...$userTitle}
          >
            {userTitle}
          </p>
        </div>
      </div>
    </div>
  )
}

