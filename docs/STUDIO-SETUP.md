# Contentstack Studio Setup Guide

This guide provides complete implementation details for setting up Contentstack Studio in a Next.js application, including SDK initialization, design token registration, and component registration.

## Table of Contents

1. [Dependencies](#dependencies)
2. [Studio SDK Initialization](#studio-sdk-initialization)
3. [Design Token Registration](#design-token-registration)
4. [Component Registration](#component-registration)
5. [Creating Studio Components](#creating-studio-components)
6. [Component Props Reference](#component-props-reference)
7. [Component Styles Reference](#component-styles-reference)
8. [Complete Examples](#complete-examples)
9. [Best Practices](#best-practices)
10. [File Structure](#file-structure)

---

## Dependencies

Install the required packages:

```bash
npm install contentstack @contentstack/live-preview-utils @contentstack/studio-react
```

**Package versions (known working):**
- `contentstack`: `^3.26.0`
- `@contentstack/live-preview-utils`: `^4.1.1`
- `@contentstack/studio-react`: `^1.1.3`

---

## Studio SDK Initialization

Create `src/lib/studio/index.js`:

```javascript
import { studioSdk } from "@contentstack/studio-react"
import { createStudioStack } from "./create-studio-stack"

// Register design tokens and components (side-effect imports)
import "./register-design-tokens"
import "./register-components"

studioSdk.init({
  // Use a Studio-specific stack with Visual Builder workarounds
  stackSdk: createStudioStack(),
  cslp: {
    appendTags: true, // Enable CSLP editable tags
  },
})
```

**Key Options:**
- `stackSdk`: The Contentstack Stack instance (can be patched for Studio workarounds)
- `cslp.appendTags`: Enables click-to-edit functionality in Visual Builder

---

## Design Token Registration

Create `src/lib/studio/register-design-tokens.js`:

```javascript
import { registerDesignTokens } from '@contentstack/studio-react'

registerDesignTokens(
  {
    // Color tokens
    colorTokens: {
      // Primary brand colors
      primary: '#004D6E',
      secondary: '#EBF9FB',
      accent: '#38748e',
      
      // Neutral colors
      white: '#FFFFFF',
      black: '#000000',
      'neutral-50': '#fafafa',
      'neutral-100': '#f5f5f5',
      'neutral-200': '#e5e5e5',
      'neutral-300': '#d4d4d4',
      'neutral-400': '#a3a3a3',
      'neutral-500': '#737373',
      'neutral-600': '#525252',
      'neutral-700': '#404040',
      'neutral-800': '#262626',
      'neutral-900': '#171717',
      
      // Semantic colors
      success: '#22c55e',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6',
    },
    
    // Spacing tokens
    spaceTokens: {
      xs: '0.25rem',    // 4px
      sm: '0.5rem',     // 8px
      md: '1rem',       // 16px
      lg: '1.5rem',     // 24px
      xl: '2rem',       // 32px
      '2xl': '2.5rem',  // 40px
      '3xl': '3rem',    // 48px
      '4xl': '4rem',    // 64px
      '5xl': '5rem',    // 80px
    },
    
    // Border tokens
    border: {
      color: {
        primary: '#004D6E',
        secondary: '#E7ECFF',
        neutral: '#d4d4d4',
        transparent: 'transparent',
      },
      radius: {
        none: '0',
        sm: '0.125rem',   // 2px
        md: '0.375rem',   // 6px
        lg: '0.5rem',     // 8px
        xl: '0.75rem',    // 12px
        '2xl': '1rem',    // 16px
        full: '9999px',
      },
    },
    
    // Typography tokens
    typography: {
      fontFamily: {
        // Reference CSS custom properties for fonts
        sans: 'var(--font-sans)',
        serif: 'var(--font-serif)',
        mono: 'var(--font-mono)',
        // Specific font families
        poppins: 'var(--font-poppins)',
        playfair: 'var(--font-playfair)',
        raleway: 'var(--font-raleway)',
      },
      fontSize: {
        xs: '0.75rem',    // 12px
        sm: '0.875rem',   // 14px
        base: '1rem',     // 16px
        lg: '1.125rem',   // 18px
        xl: '1.25rem',    // 20px
        '2xl': '1.5rem',  // 24px
        '3xl': '1.875rem',// 30px
        '4xl': '2.25rem', // 36px
        '5xl': '3rem',    // 48px
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
    },
  },
  {
    // Allow default Studio tokens in addition to custom tokens
    allowDefaultDesignTokens: true,
    
    // Control allowed values:
    // 'tokens' - Only allow registered tokens
    // 'arbitrary' - Allow any values
    allowedValuesLevel: 'tokens',
  }
)
```

**Token Categories:**
| Category | Purpose |
|----------|---------|
| `colorTokens` | Colors for backgrounds, text, borders |
| `spaceTokens` | Spacing for margins, padding, gaps |
| `border.color` | Border colors |
| `border.radius` | Border radius values |
| `typography.fontFamily` | Font family options |
| `typography.fontSize` | Font size options |
| `typography.fontWeight` | Font weight options |

**Options:**
| Option | Description |
|--------|-------------|
| `allowDefaultDesignTokens` | Include Studio's default tokens |
| `allowedValuesLevel` | `'tokens'` restricts to registered tokens, `'arbitrary'` allows any values |

---

## Component Registration

Create `src/lib/studio/register-components.js`:

```javascript
import { registerComponents } from '@contentstack/studio-react'

// Import your components
import HeroSection from '@/components/studio/hero-section'
import FeatureCard from '@/components/studio/feature-card'
import FAQSection from '@/components/studio/faq-section'
import FAQItem from '@/components/studio/faq-item'
import TestimonialsSection from '@/components/studio/testimonials-section'
import TestimonialCard from '@/components/studio/testimonial-card'

/**
 * Register custom Studio components
 * These components appear in the Registered Components panel in Visual Builder
 */
registerComponents([
  // ============================================
  // HERO COMPONENTS
  // ============================================
  {
    type: 'hero-section',
    displayName: 'Hero Section',
    description: 'A full-width hero section with image, title, and CTA',
    component: HeroSection,
    sections: 'Hero',

    props: {
      image: {
        type: 'imageurl',
        displayName: 'Background Image',
        helpText: 'Hero background image (high resolution recommended)',
      },
      title: {
        type: 'string',
        displayName: 'Title',
        defaultValue: 'Welcome to Our Site',
        helpText: 'Main headline',
      },
      subtitle: {
        type: 'string',
        displayName: 'Subtitle',
        defaultValue: 'A compelling description that captures attention.',
        helpText: 'Supporting text below the title',
      },
      ctaText: {
        type: 'string',
        displayName: 'CTA Text',
        defaultValue: 'Learn More',
        helpText: 'Call-to-action button text',
      },
      ctaLink: {
        type: 'string',
        displayName: 'CTA Link',
        defaultValue: '#',
        helpText: 'URL for the CTA button',
      },
      layout: {
        type: 'string',
        displayName: 'Layout',
        defaultValue: 'centered',
        helpText: 'Layout style: "centered", "left", or "right"',
      },
    },

    styles: {
      default: {
        displayName: 'Section Container',
        defaultStyles: {
          minHeight: '100vh',
        },
      },
      titleStyles: {
        displayName: 'Title',
        styleSections: ['typography'],
      },
      subtitleStyles: {
        displayName: 'Subtitle',
        styleSections: ['typography'],
      },
      ctaStyles: {
        displayName: 'CTA Button',
      },
    },
  },

  // ============================================
  // FEATURE COMPONENTS
  // ============================================
  {
    type: 'feature-card',
    displayName: 'Feature Card',
    description: 'A card highlighting a feature with icon, title, and description',
    component: FeatureCard,
    sections: 'Features',

    props: {
      icon: {
        type: 'string',
        displayName: 'Icon',
        defaultValue: '✨',
        helpText: 'Emoji or icon character',
      },
      title: {
        type: 'string',
        displayName: 'Title',
        defaultValue: 'Feature Title',
        helpText: 'Feature heading',
      },
      description: {
        type: 'string',
        displayName: 'Description',
        defaultValue: 'A brief description of this feature.',
        helpText: 'Feature description text',
      },
      image: {
        type: 'imageurl',
        displayName: 'Image',
        helpText: 'Optional feature image (replaces icon)',
      },
    },

    styles: {
      default: {
        displayName: 'Card Container',
        defaultStyles: {
          padding: '1.5rem',
          textAlign: 'center',
        },
      },
      iconStyles: {
        displayName: 'Icon',
      },
      titleStyles: {
        displayName: 'Title',
        styleSections: ['typography'],
      },
      descriptionStyles: {
        displayName: 'Description',
        styleSections: ['typography'],
      },
    },
  },

  // ============================================
  // FAQ COMPONENTS
  // ============================================
  {
    type: 'faq-section',
    displayName: 'FAQ Section',
    description: 'A container for FAQ accordion items',
    component: FAQSection,
    sections: 'FAQ',

    props: {
      label: {
        type: 'string',
        displayName: 'Section Label',
        defaultValue: 'Questions & Answers',
        helpText: 'Small label above the title',
      },
      title: {
        type: 'string',
        displayName: 'Title',
        defaultValue: 'Frequently Asked Questions',
        helpText: 'Section title',
      },
      items: {
        type: 'slot',
        displayName: 'FAQ Items',
        helpText: 'Drop FAQ Item components here (use repeater for dynamic data)',
      },
      theme: {
        type: 'string',
        displayName: 'Theme',
        defaultValue: 'light',
        helpText: 'Color theme: "light", "dark", or "gray"',
      },
    },

    styles: {
      default: {
        displayName: 'Section Container',
        defaultStyles: {
          paddingTop: '6rem',
          paddingBottom: '6rem',
        },
      },
      labelStyles: {
        displayName: 'Label',
        styleSections: ['typography'],
      },
      titleStyles: {
        displayName: 'Title',
        styleSections: ['typography'],
      },
    },
  },

  {
    type: 'faq-item',
    displayName: 'FAQ Item',
    description: 'An individual FAQ accordion item',
    component: FAQItem,
    sections: 'FAQ',

    props: {
      question: {
        type: 'string',
        displayName: 'Question',
        defaultValue: 'What is the answer?',
        helpText: 'The FAQ question',
      },
      answer: {
        type: 'string',
        displayName: 'Answer',
        defaultValue: 'Here is a detailed answer.',
        helpText: 'The FAQ answer',
      },
      defaultOpen: {
        type: 'boolean',
        displayName: 'Open by Default',
        defaultValue: false,
        helpText: 'Whether expanded by default',
      },
    },

    styles: {
      default: {
        displayName: 'Item Container',
      },
      questionStyles: {
        displayName: 'Question',
        styleSections: ['typography'],
      },
      answerStyles: {
        displayName: 'Answer',
        styleSections: ['typography'],
      },
    },
  },

  // ============================================
  // TESTIMONIAL COMPONENTS
  // ============================================
  {
    type: 'testimonials-section',
    displayName: 'Testimonials Section',
    description: 'A section displaying customer testimonials',
    component: TestimonialsSection,
    sections: 'Testimonials',
    thumbnailUrl: 'https://example.com/thumbnail.png', // Optional thumbnail

    props: {
      mainTitle: {
        type: 'string',
        displayName: 'Main Title',
        defaultValue: 'What Our Customers Say',
      },
      subtitle: {
        type: 'string',
        displayName: 'Subtitle',
        defaultValue: 'Hear from our satisfied customers',
      },
      testimonials: {
        type: 'array',
        displayName: 'Testimonials',
        items: {
          type: 'object',
          properties: {
            avatarImage: {
              type: 'imageurl',
              displayName: 'Avatar Image',
            },
            userName: {
              type: 'string',
              displayName: 'User Name',
            },
            userLocation: {
              type: 'string',
              displayName: 'User Location',
            },
            rating: {
              type: 'string',
              displayName: 'Rating',
            },
            testimonialText: {
              type: 'string',
              displayName: 'Testimonial Text',
            },
          },
        },
        defaultValue: [
          {
            avatarImage: '',
            userName: 'John Doe',
            userLocation: 'New York, USA',
            rating: '5.0',
            testimonialText: '"Amazing product and excellent service!"',
          },
        ],
      },
      viewMoreText: {
        type: 'string',
        displayName: 'View More Button Text',
        defaultValue: 'View More',
      },
    },
  },

  {
    type: 'testimonial-card',
    displayName: 'Testimonial Card',
    description: 'A single testimonial card',
    component: TestimonialCard,
    sections: 'Testimonials',

    props: {
      quote: {
        type: 'string',
        displayName: 'Quote',
        defaultValue: 'This product is amazing!',
        helpText: 'The testimonial quote text',
      },
      userName: {
        type: 'string',
        displayName: 'User Name',
        defaultValue: 'John Doe',
        helpText: 'Name of the person',
      },
      userTitle: {
        type: 'string',
        displayName: 'User Title',
        defaultValue: 'Marketing Manager',
        helpText: 'Job title or role',
      },
      userImage: {
        type: 'imageurl',
        displayName: 'Profile Picture',
        helpText: 'Profile image (optional)',
      },
    },

    styles: {
      default: {
        displayName: 'Card Container',
        defaultStyles: {
          backgroundColor: '#f5f5f5',
          borderRadius: '0.75rem',
          padding: '1.5rem',
        },
      },
      quoteStyles: {
        displayName: 'Quote Text',
        styleSections: ['typography'],
      },
      nameStyles: {
        displayName: 'User Name',
        styleSections: ['typography'],
      },
      titleStyles: {
        displayName: 'User Title',
        styleSections: ['typography'],
      },
    },
  },
])
```

---

## Creating Studio Components

Studio components receive props with a `$` prefix for CSLP (editable) attributes.

### Basic Component Structure

```javascript
'use client'

/**
 * MyComponent - A Studio-compatible component
 *
 * @param {Object} props
 * @param {string} props.title - The title text
 * @param {Object} props.$title - CSLP attributes for title (editable binding)
 * @param {string} props.description - The description text
 * @param {Object} props.$description - CSLP attributes for description
 * @param {string} props.image - Image URL or asset object
 * @param {Object} props.$image - CSLP attributes for image
 * @param {string} props.className - Additional CSS classes (from styles.default)
 * @param {string} props.titleStyles - CSS classes for title
 */
export default function MyComponent({
  // Content props
  title = 'Default Title',
  $title,
  description = 'Default description text.',
  $description,
  image,
  $image,
  
  // Style props (from styles configuration)
  className = '',
  titleStyles = '',
  descriptionStyles = '',
  imageStyles = '',
}) {
  // Handle image as string URL or asset object
  const imageUrl =
    typeof image === 'string'
      ? image
      : image && typeof image === 'object'
        ? image.url || image.image?.url || image.asset?.url
        : ''

  return (
    <section className={`py-16 ${className}`}>
      <div className="max-w-4xl mx-auto px-4">
        {/* Title with CSLP binding */}
        <h2
          className={`text-3xl font-bold mb-4 ${titleStyles}`}
          {...$title}
        >
          {title}
        </h2>

        {/* Description with CSLP binding */}
        <p
          className={`text-lg text-gray-600 ${descriptionStyles}`}
          {...$description}
        >
          {description}
        </p>

        {/* Image with CSLP binding */}
        {imageUrl && (
          <img
            src={imageUrl}
            alt={title}
            className={`mt-8 w-full rounded-lg ${imageStyles}`}
            {...$image}
          />
        )}
      </div>
    </section>
  )
}
```

### Component with Slots (Children)

```javascript
'use client'

/**
 * GridSection - A container with slot for child components
 */
export default function GridSection({
  title = 'Section Title',
  $title,
  items, // Slot prop - receives children from Studio
  columns = '3',
  className = '',
  titleStyles = '',
  gridStyles = '',
}) {
  const gridCols = {
    '2': 'grid-cols-1 md:grid-cols-2',
    '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    '4': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }

  return (
    <section className={`py-16 ${className}`}>
      <div className="max-w-6xl mx-auto px-4">
        <h2
          className={`text-3xl font-bold mb-8 text-center ${titleStyles}`}
          {...$title}
        >
          {title}
        </h2>

        {/* Slot renders children here */}
        <div className={`grid ${gridCols[columns]} gap-6 ${gridStyles}`}>
          {items}
        </div>
      </div>
    </section>
  )
}
```

### Component with Array Props

```javascript
'use client'

/**
 * TestimonialsSection - Renders array of testimonials
 */
export default function TestimonialsSection({
  mainTitle = 'What Our Customers Say',
  $mainTitle,
  subtitle = '',
  $subtitle,
  testimonials = [],
  viewMoreText = 'View More',
  className = '',
}) {
  return (
    <section className={`py-16 bg-gray-50 ${className}`}>
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" {...$mainTitle}>
            {mainTitle}
          </h2>
          {subtitle && (
            <p className="text-gray-600" {...$subtitle}>
              {subtitle}
            </p>
          )}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-sm"
            >
              <div className="flex items-center mb-4">
                {testimonial.avatarImage && (
                  <img
                    src={
                      typeof testimonial.avatarImage === 'string'
                        ? testimonial.avatarImage
                        : testimonial.avatarImage?.url
                    }
                    alt={testimonial.userName}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                )}
                <div>
                  <div className="font-semibold">{testimonial.userName}</div>
                  <div className="text-sm text-gray-500">
                    {testimonial.userLocation}
                  </div>
                </div>
              </div>
              <p className="text-gray-700">{testimonial.testimonialText}</p>
              {testimonial.rating && (
                <div className="mt-4 text-yellow-500">
                  ⭐ {testimonial.rating}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* View More Button */}
        {viewMoreText && (
          <div className="text-center mt-8">
            <button className="px-6 py-3 bg-primary text-white rounded-lg">
              {viewMoreText}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
```

---

## Component Props Reference

### Prop Types

| Type | Description | Example |
|------|-------------|---------|
| `string` | Text input | `{ type: 'string', defaultValue: 'Hello' }` |
| `number` | Numeric input | `{ type: 'number', defaultValue: 100 }` |
| `boolean` | Toggle switch | `{ type: 'boolean', defaultValue: true }` |
| `imageurl` | Image picker | `{ type: 'imageurl' }` |
| `slot` | Container for child components | `{ type: 'slot' }` |
| `array` | List of objects | `{ type: 'array', items: { ... } }` |
| `object` | Nested object | `{ type: 'object', properties: { ... } }` |

### Prop Configuration

```javascript
props: {
  myProp: {
    type: 'string',           // Required: prop type
    displayName: 'My Prop',   // Display name in Studio UI
    defaultValue: 'default',  // Default value
    helpText: 'Help text',    // Tooltip/help text
  },
}
```

### Array Prop Example

```javascript
props: {
  items: {
    type: 'array',
    displayName: 'Items',
    items: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          displayName: 'Title',
        },
        image: {
          type: 'imageurl',
          displayName: 'Image',
        },
        isActive: {
          type: 'boolean',
          displayName: 'Active',
        },
      },
    },
    defaultValue: [
      { title: 'Item 1', image: '', isActive: true },
    ],
  },
}
```

---

## Component Styles Reference

### Style Configuration

```javascript
styles: {
  // 'default' applies to the root element via className prop
  default: {
    displayName: 'Container',
    defaultStyles: {
      padding: '2rem',
      backgroundColor: '#ffffff',
    },
  },

  // Named styles become props (e.g., titleStyles)
  titleStyles: {
    displayName: 'Title',
    styleSections: ['typography'], // Enable typography controls
  },

  buttonStyles: {
    displayName: 'Button',
    styleSections: ['typography', 'border'], // Multiple sections
  },
}
```

### Style Sections

| Section | Controls |
|---------|----------|
| `typography` | Font family, size, weight, color |
| `border` | Border color, radius, width |

### Default Styles

```javascript
defaultStyles: {
  // CSS properties in camelCase
  padding: '1rem',
  margin: '0',
  backgroundColor: '#f5f5f5',
  borderRadius: '8px',
  minHeight: '200px',
}
```

---

## Complete Examples

### Spotlight Hero Component

**Registration (`register-components.js`):**

```javascript
{
  type: 'spotlight-hero',
  displayName: 'Spotlight Hero',
  description: 'A split-layout hero section with product image and content',
  component: SpotlightHero,
  sections: 'Product Spotlight',

  props: {
    image: {
      type: 'imageurl',
      displayName: 'Product Image',
      helpText: 'Main product image (high resolution)',
    },
    title: {
      type: 'string',
      displayName: 'Title',
      defaultValue: 'Product Title',
    },
    subtitle: {
      type: 'string',
      displayName: 'Subtitle',
      defaultValue: 'Product description.',
    },
    price: {
      type: 'number',
      displayName: 'Price',
      defaultValue: 99,
      helpText: 'Bind to CMS price field',
    },
    ctaText: {
      type: 'string',
      displayName: 'CTA Text',
      defaultValue: 'Shop Now',
    },
    ctaLink: {
      type: 'string',
      displayName: 'CTA Link',
      defaultValue: '#',
    },
    layout: {
      type: 'string',
      displayName: 'Layout',
      defaultValue: 'image-left',
      helpText: '"image-left" or "image-right"',
    },
  },

  styles: {
    default: {
      displayName: 'Section Container',
      defaultStyles: { minHeight: '100vh' },
    },
    imageContainerStyles: { displayName: 'Image Container' },
    contentContainerStyles: { displayName: 'Content Container' },
    titleStyles: { displayName: 'Title', styleSections: ['typography'] },
    subtitleStyles: { displayName: 'Subtitle', styleSections: ['typography'] },
    priceStyles: { displayName: 'Price', styleSections: ['typography'] },
    ctaStyles: { displayName: 'CTA Button' },
  },
}
```

**Component (`src/components/studio/spotlight-hero.js`):**

```javascript
'use client'

export default function SpotlightHero({
  image,
  $image,
  title = 'Product Title',
  $title,
  subtitle = 'A compelling product description.',
  $subtitle,
  price = 0,
  $price,
  ctaText = 'Shop Now',
  $ctaText,
  ctaLink = '#',
  layout = 'image-left',
  className = '',
  imageContainerStyles = '',
  contentContainerStyles = '',
  titleStyles = '',
  subtitleStyles = '',
  priceStyles = '',
  ctaStyles = '',
}) {
  const isImageLeft = layout === 'image-left'
  
  // Handle image as string or asset object
  const imageUrl =
    typeof image === 'string'
      ? image
      : image && typeof image === 'object'
        ? image.url || image.image?.url || image.asset?.url
        : ''

  // Format price
  const formattedPrice =
    typeof price === 'number'
      ? `$${Number.isInteger(price) ? price : price.toFixed(2)}`
      : price

  return (
    <section className={`min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-neutral-900 ${className}`}>
      {/* Image Section */}
      <div
        className={`relative bg-neutral-800 flex items-center justify-center min-h-[50vh] lg:min-h-screen ${
          isImageLeft ? 'order-1' : 'order-1 lg:order-2'
        } ${imageContainerStyles}`}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
            {...$image}
          />
        ) : (
          <div className="text-center text-neutral-500 p-8">
            <svg className="w-24 h-24 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm uppercase tracking-widest">Product Image</p>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div
        className={`flex flex-col justify-center p-8 lg:p-16 text-white ${
          isImageLeft ? 'order-2' : 'order-2 lg:order-1'
        } ${contentContainerStyles}`}
      >
        <h1
          className={`text-4xl lg:text-5xl font-light leading-tight mb-6 ${titleStyles}`}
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
          {...$price}
        >
          {formattedPrice}
        </div>

        <a
          href={ctaLink}
          className={`inline-block self-start bg-cyan-600 hover:bg-cyan-700 text-white px-10 py-4 text-sm font-semibold uppercase tracking-widest transition-colors ${ctaStyles}`}
          {...$ctaText}
        >
          {ctaText}
        </a>
      </div>
    </section>
  )
}
```

---

## Best Practices

### 1. Always Use 'use client' Directive

Studio components must be client components:

```javascript
'use client'

export default function MyComponent({ ... }) {
  // ...
}
```

### 2. Handle Image Shapes

Always handle both string URLs and asset objects:

```javascript
const imageUrl =
  typeof image === 'string'
    ? image
    : image && typeof image === 'object'
      ? image.url || image.image?.url || image.asset?.url
      : ''
```

### 3. Spread CSLP Attributes

Always spread the `$propName` attributes for editability:

```javascript
<h1 {...$title}>{title}</h1>
```

### 4. Use Default Values

Always provide sensible defaults for props:

```javascript
function MyComponent({
  title = 'Default Title',
  description = '',
  price = 0,
}) {
  // ...
}
```

### 5. Use className for Default Styles

The `className` prop receives styles from `styles.default`:

```javascript
function MyComponent({ className = '' }) {
  return <section className={`base-classes ${className}`}>...</section>
}
```

### 6. Group Components by Section

Use the `sections` property to organize components:

```javascript
{
  type: 'hero-banner',
  sections: 'Hero',  // Groups in "Hero" section
  // ...
}
```

### 7. Use Slots for Nested Components

For components that contain other components, use `slot` type:

```javascript
props: {
  items: {
    type: 'slot',
    displayName: 'Items',
    helpText: 'Drop components here',
  },
}
```

---

## File Structure

```
src/
├── lib/
│   └── studio/
│       ├── index.js                    # SDK initialization (imports everything)
│       ├── create-studio-stack.js      # Patched stack for Studio workarounds
│       ├── register-design-tokens.js   # Design token registration
│       └── register-components.js      # Component registration
├── components/
│   └── studio/
│       ├── spotlight-hero.js           # Hero component
│       ├── story-section.js            # Text content section
│       ├── image-banner.js             # Full-width image
│       ├── cta-banner.js               # Call-to-action section
│       ├── specs-grid.js               # Specs container
│       ├── spec-item.js                # Individual spec
│       ├── color-swatches.js           # Color options container
│       ├── color-card.js               # Individual color
│       ├── sizes-section.js            # Size options container
│       ├── size-card.js                # Individual size
│       ├── feature-cards.js            # Features container
│       ├── feature-card.js             # Individual feature
│       ├── faq-section.js              # FAQ container
│       ├── faq-item.js                 # Individual FAQ
│       ├── testimonials-section.js     # Testimonials container
│       └── testimonial-card.js         # Individual testimonial
└── app/
    └── [locale]/
        └── page.js                     # Page using StudioRenderer
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Component not appearing in Studio | Check that it's registered in `register-components.js` |
| Styles not applying | Verify `styles.default` and prop naming |
| Click-to-edit not working | Ensure `{...$propName}` is spread on elements |
| Images not displaying | Handle both string and object image shapes |
| TypeScript errors | Add proper type definitions for props |
| Design tokens not showing | Check `register-design-tokens.js` imports |

---

## TypeScript Types (Optional)

For TypeScript projects, add type definitions:

```typescript
// types/studio.ts
export interface CslpTag {
  'data-cslp'?: string
}

export interface StudioComponentProps {
  className?: string
  [key: string]: any
}

export interface ImageAsset {
  url?: string
  image?: { url?: string }
  asset?: { url?: string }
}

export type ImageProp = string | ImageAsset | undefined
```

Usage:

```typescript
import { CslpTag, ImageProp } from '@/types/studio'

interface MyComponentProps {
  title: string
  $title?: CslpTag
  image?: ImageProp
  $image?: CslpTag
  className?: string
}

export default function MyComponent({
  title,
  $title,
  image,
  $image,
  className = '',
}: MyComponentProps) {
  // ...
}
```
