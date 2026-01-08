import { registerComponents } from '@contentstack/studio-react'

// Existing Components
import UserTestimony from '@/components/studio/user-testimony'
import TestimonySection from '@/components/studio/testimony-section'

// Product Spotlight Components
import SpotlightHero from '@/components/studio/spotlight-hero'
import StorySection from '@/components/studio/story-section'
import ImageBanner from '@/components/studio/image-banner'
import SpecsGrid from '@/components/studio/specs-grid'
import SpecItem from '@/components/studio/spec-item'
import FeatureCards from '@/components/studio/feature-cards'
import FeatureCard from '@/components/studio/feature-card'
import FAQSection from '@/components/studio/faq-section'
import FAQItem from '@/components/studio/faq-item'
import CTABanner from '@/components/studio/cta-banner'
import ColorSwatches from '@/components/studio/color-swatches'
import ColorCard from '@/components/studio/color-card'
import SizesSection from '@/components/studio/sizes-section'
import SizeCard from '@/components/studio/size-card'






/**
 * Register custom Studio components
 * These components will appear in the Registered Components panel in Studio
 */
registerComponents([
  // ============================================
  // PRODUCT SPOTLIGHT COMPONENTS
  // ============================================

  // Spotlight Hero - Main hero section for product pages
  {
    type: 'spotlight-hero',
    displayName: 'Spotlight Hero',
    description: 'A split-layout hero section with product image, title, description, price, and CTA',
    component: SpotlightHero,
    sections: 'Product Spotlight',

    props: {
      image: {
        type: 'imageurl',
        displayName: 'Product Image',
        helpText: 'Main product image (high resolution recommended)',
      },
      title: {
        type: 'string',
        displayName: 'Title',
        defaultValue: 'Product Title',
        helpText: 'Product name or headline',
      },
      subtitle: {
        type: 'string',
        displayName: 'Subtitle',
        defaultValue: 'A compelling product description that captures the essence of what makes this product special.',
        helpText: 'Short product description or tagline',
      },
      price: {
        type: 'number',
        displayName: 'Price',
        defaultValue: 169,
        helpText: 'Product price (number). Bind to the CMS "price" field.',
      },
      ctaText: {
        type: 'string',
        displayName: 'CTA Text',
        defaultValue: 'Shop Now',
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
        defaultValue: 'image-left',
        helpText: 'Layout direction: "image-left" or "image-right"',
      },
    },

    styles: {
      default: {
        displayName: 'Section Container',
        defaultStyles: {
          minHeight: '100vh',
        },
      },
      imageContainerStyles: {
        displayName: 'Image Container',
      },
      contentContainerStyles: {
        displayName: 'Content Container',
      },
      titleStyles: {
        displayName: 'Title',
        styleSections: ['typography'],
      },
      subtitleStyles: {
        displayName: 'Subtitle',
        styleSections: ['typography'],
      },
      priceStyles: {
        displayName: 'Price',
        styleSections: ['typography'],
      },
      ctaStyles: {
        displayName: 'CTA Button',
      },
    },
  },

  // Story Section - Rich text storytelling block with description field
  {
    type: 'story-section',
    displayName: 'Story Section',
    description: 'A text content section for product storytelling with label and description',
    component: StorySection,
    sections: 'Product Spotlight',

    props: {
      label: {
        type: 'string',
        displayName: 'Section Label',
        defaultValue: 'The Story',
        helpText: 'Small label above the content (e.g., "The Story", "Our Vision")',
      },
      description: {
        type: 'string',
        displayName: 'Description',
        defaultValue: '<p>Enter your product story here. This section supports rich text formatting.</p><p>You can add multiple paragraphs, <strong>bold text</strong>, and more to tell your product\'s story.</p>',
        helpText: 'Main content text - supports HTML formatting. Map to long_description field.',
      },
    },

    styles: {
      default: {
        displayName: 'Section Container',
        defaultStyles: {
          paddingTop: '6rem',
          paddingBottom: '6rem',
          backgroundColor: '#ffffff',
        },
      },
      containerStyles: {
        displayName: 'Content Container',
      },
      labelStyles: {
        displayName: 'Label',
        styleSections: ['typography'],
      },
      descriptionStyles: {
        displayName: 'Description',
        styleSections: ['typography'],
      },
    },
  },

  // Image Banner - Full-width lifestyle image
  {
    type: 'image-banner',
    displayName: 'Image Banner',
    description: 'A full-width image section for lifestyle or editorial imagery',
    component: ImageBanner,
    sections: 'Product Spotlight',

    props: {
      image: {
        type: 'imageurl',
        displayName: 'Image',
        helpText: 'Banner image (high resolution recommended)',
      },
      alt: {
        type: 'string',
        displayName: 'Alt Text',
        defaultValue: 'Banner image',
        helpText: 'Accessibility text for the image',
      },
      height: {
        type: 'string',
        displayName: 'Height',
        defaultValue: 'medium',
        helpText: 'Banner height: "small", "medium", "large", or "full"',
      },
      overlay: {
        type: 'boolean',
        displayName: 'Show Overlay',
        defaultValue: false,
        helpText: 'Add a dark overlay on the image',
      },
      overlayText: {
        type: 'string',
        displayName: 'Overlay Text',
        defaultValue: '',
        helpText: 'Optional text to display over the image',
      },
    },

    styles: {
      default: {
        displayName: 'Section Container',
      },
      imageStyles: {
        displayName: 'Image',
      },
      overlayStyles: {
        displayName: 'Overlay',
      },
      textStyles: {
        displayName: 'Overlay Text',
        styleSections: ['typography'],
      },
    },
  },

  // CTA Banner - Call to action section
  {
    type: 'cta-banner',
    displayName: 'CTA Banner',
    description: 'A call-to-action section for driving conversions',
    component: CTABanner,
    sections: 'Product Spotlight',

    props: {
      label: {
        type: 'string',
        displayName: 'Label',
        defaultValue: 'Ready for Adventure?',
        helpText: 'Small label above the title',
      },
      title: {
        type: 'string',
        displayName: 'Title',
        defaultValue: 'Product Name',
        helpText: 'Main title',
      },
      subtitle: {
        type: 'string',
        displayName: 'Subtitle',
        defaultValue: '',
        helpText: 'Supporting text (optional)',
      },
      price: {
        type: 'number',
        displayName: 'Price',
        defaultValue: 169,
        helpText: 'Product price (number). Bind to the CMS "price" field.',
      },
      ctaText: {
        type: 'string',
        displayName: 'CTA Text',
        defaultValue: 'Add to Bag',
        helpText: 'Primary button text',
      },
      ctaLink: {
        type: 'string',
        displayName: 'CTA Link',
        defaultValue: '#',
        helpText: 'Primary button link',
      },
      secondaryCtaText: {
        type: 'string',
        displayName: 'Secondary CTA Text',
        defaultValue: '',
        helpText: 'Secondary button text (optional)',
      },
      secondaryCtaLink: {
        type: 'string',
        displayName: 'Secondary CTA Link',
        defaultValue: '#',
        helpText: 'Secondary button link',
      },
      backgroundColor: {
        type: 'string',
        displayName: 'Background Color',
        defaultValue: '#fef7ed',
        helpText: 'Section background color (hex)',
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
      containerStyles: {
        displayName: 'Content Container',
      },
      labelStyles: {
        displayName: 'Label',
        styleSections: ['typography'],
      },
      titleStyles: {
        displayName: 'Title',
        styleSections: ['typography'],
      },
      subtitleStyles: {
        displayName: 'Subtitle',
        styleSections: ['typography'],
      },
      priceStyles: {
        displayName: 'Price',
        styleSections: ['typography'],
      },
      ctaStyles: {
        displayName: 'Primary CTA Button',
      },
      secondaryCtaStyles: {
        displayName: 'Secondary CTA Button',
      },
    },
  },

  // ============================================
  // PRODUCT DETAILS - SPECS
  // ============================================

  // Specs Grid - Container for spec items
  {
    type: 'specs-grid',
    displayName: 'Specs Grid',
    description: 'A grid container for displaying technical specifications',
    component: SpecsGrid,
    sections: 'Product Details',

    props: {
      label: {
        type: 'string',
        displayName: 'Section Label',
        defaultValue: 'Technical Details',
        helpText: 'Small label above the title',
      },
      title: {
        type: 'string',
        displayName: 'Title',
        defaultValue: 'Built to Perform',
        helpText: 'Section title',
      },
      items: {
        type: 'slot',
        displayName: 'Spec Items',
        helpText: 'Drop Spec Item components here (use repeater for dynamic data)',
      },
      columns: {
        type: 'string',
        displayName: 'Columns',
        defaultValue: '3',
        helpText: 'Number of columns: "2", "3", or "4"',
      },
    },

    styles: {
      default: {
        displayName: 'Section Container',
        defaultStyles: {
          paddingTop: '6rem',
          paddingBottom: '6rem',
          backgroundColor: '#171717',
        },
      },
      containerStyles: {
        displayName: 'Content Container',
      },
      labelStyles: {
        displayName: 'Label',
        styleSections: ['typography'],
      },
      titleStyles: {
        displayName: 'Title',
        styleSections: ['typography'],
      },
      gridStyles: {
        displayName: 'Grid Container',
      },
    },
  },

  // Spec Item - Individual specification
  {
    type: 'spec-item',
    displayName: 'Spec Item',
    description: 'An individual specification card with name and value',
    component: SpecItem,
    sections: 'Product Details',

    props: {
      specName: {
        type: 'string',
        displayName: 'Spec Name',
        defaultValue: 'Specification',
        helpText: 'The specification label (e.g., "Weight", "Material")',
      },
      specValue: {
        type: 'string',
        displayName: 'Spec Value',
        defaultValue: 'Value',
        helpText: 'The specification value (e.g., "850g", "Recycled Polyester")',
      },
    },

    styles: {
      default: {
        displayName: 'Card Container',
        defaultStyles: {
          padding: '1.5rem',
          backgroundColor: 'rgba(255,255,255,0.05)',
        },
      },
      nameStyles: {
        displayName: 'Spec Name',
        styleSections: ['typography'],
      },
      valueStyles: {
        displayName: 'Spec Value',
        styleSections: ['typography'],
      },
    },
  },

  // ============================================
  // PRODUCT DETAILS - COLORS
  // ============================================

  // Color Swatches - Container for color cards
  {
    type: 'color-swatches',
    displayName: 'Color Swatches',
    description: 'Container for color variant options - use with Color Card components',
    component: ColorSwatches,
    sections: 'Product Details',

    props: {
      label: {
        type: 'string',
        displayName: 'Label',
        defaultValue: 'Choose Your Color',
        helpText: 'Small label above the title',
      },
      title: {
        type: 'string',
        displayName: 'Title',
        defaultValue: 'Available Colors',
        helpText: 'Section title',
      },
      colors: {
        type: 'slot',
        displayName: 'Colors',
        helpText: 'Drop Color Card components here (use repeater for dynamic data)',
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
          paddingTop: '4rem',
          paddingBottom: '4rem',
        },
      },
      containerStyles: {
        displayName: 'Content Container',
      },
      labelStyles: {
        displayName: 'Label',
        styleSections: ['typography'],
      },
      titleStyles: {
        displayName: 'Title',
        styleSections: ['typography'],
      },
      swatchesStyles: {
        displayName: 'Swatches Container',
      },
    },
  },

  // Color Card - Individual color swatch
  {
    type: 'color-card',
    displayName: 'Color Card',
    description: 'An individual color swatch - use inside Color Swatches with repeater',
    component: ColorCard,
    sections: 'Product Details',

    props: {
      colorName: {
        type: 'string',
        displayName: 'Color Name',
        defaultValue: 'Black',
        helpText: 'Name of the color',
      },
      colorCode: {
        type: 'string',
        displayName: 'Color Code',
        defaultValue: '#1a1a1a',
        helpText: 'Hex color code (e.g., #1a1a1a)',
      },
      inStock: {
        type: 'boolean',
        displayName: 'In Stock',
        defaultValue: true,
        helpText: 'Whether this color is available',
      },
      colorImage: {
        type: 'imageurl',
        displayName: 'Color Image',
        helpText: 'Optional product image for this color variant',
      },
      selected: {
        type: 'boolean',
        displayName: 'Selected',
        defaultValue: false,
        helpText: 'Whether this color is selected by default',
      },
    },

    styles: {
      default: {
        displayName: 'Card Container',
      },
      swatchStyles: {
        displayName: 'Color Swatch',
      },
      nameStyles: {
        displayName: 'Color Name',
        styleSections: ['typography'],
      },
      statusStyles: {
        displayName: 'Status Text',
        styleSections: ['typography'],
      },
    },
  },

  // ============================================
  // PRODUCT DETAILS - SIZES
  // ============================================

  // Sizes Section - Container for size cards
  {
    type: 'sizes-section',
    displayName: 'Sizes Section',
    description: 'Container for size variant options - use with Size Card components',
    component: SizesSection,
    sections: 'Product Details',

    props: {
      label: {
        type: 'string',
        displayName: 'Label',
        defaultValue: 'Choose Your Size',
        helpText: 'Small label above the title',
      },
      title: {
        type: 'string',
        displayName: 'Title',
        defaultValue: 'Available Sizes',
        helpText: 'Section title',
      },
      sizes: {
        type: 'slot',
        displayName: 'Sizes',
        helpText: 'Drop Size Card components here (use repeater for dynamic data)',
      },
      layout: {
        type: 'string',
        displayName: 'Layout',
        defaultValue: 'vertical',
        helpText: 'Layout style: "horizontal", "vertical", or "grid"',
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
          paddingTop: '4rem',
          paddingBottom: '4rem',
        },
      },
      containerStyles: {
        displayName: 'Content Container',
      },
      labelStyles: {
        displayName: 'Label',
        styleSections: ['typography'],
      },
      titleStyles: {
        displayName: 'Title',
        styleSections: ['typography'],
      },
      sizesContainerStyles: {
        displayName: 'Sizes Container',
      },
    },
  },

  // Size Card - Individual size option
  {
    type: 'size-card',
    displayName: 'Size Card',
    description: 'An individual size variant - use inside Sizes Section with repeater',
    component: SizeCard,
    sections: 'Product Details',

    props: {
      sizeName: {
        type: 'string',
        displayName: 'Size Name',
        defaultValue: '32L',
        helpText: 'Size name or label',
      },
      sizeCode: {
        type: 'string',
        displayName: 'Size Code',
        defaultValue: '32L',
        helpText: 'Size code (e.g., "M", "L", "32L")',
      },
      dimensions: {
        type: 'string',
        displayName: 'Dimensions',
        defaultValue: '53cm x 31cm x 18cm',
        helpText: 'Size dimensions',
      },
      capacity: {
        type: 'string',
        displayName: 'Capacity',
        defaultValue: '32 Liters',
        helpText: 'Size capacity',
      },
      price: {
        type: 'string',
        displayName: 'Price',
        defaultValue: '$169',
        helpText: 'Price for this size',
      },
      priceModifier: {
        type: 'string',
        displayName: 'Price Modifier',
        defaultValue: '',
        helpText: 'Price modifier text (e.g., "+$30", "-$20")',
      },
      inStock: {
        type: 'boolean',
        displayName: 'In Stock',
        defaultValue: true,
        helpText: 'Whether this size is available',
      },
      selected: {
        type: 'boolean',
        displayName: 'Selected',
        defaultValue: false,
        helpText: 'Whether this size is selected by default',
      },
      variant: {
        type: 'string',
        displayName: 'Variant',
        defaultValue: 'card',
        helpText: 'Display variant: "card" (detailed) or "button" (compact)',
      },
    },

    styles: {
      default: {
        displayName: 'Card Container',
      },
      cardStyles: {
        displayName: 'Card Styles',
      },
      nameStyles: {
        displayName: 'Size Name',
        styleSections: ['typography'],
      },
      detailsStyles: {
        displayName: 'Details Text',
        styleSections: ['typography'],
      },
      priceStyles: {
        displayName: 'Price',
        styleSections: ['typography'],
      },
    },
  },

  // ============================================
  // FEATURES & FAQ
  // ============================================

  // Feature Cards - Container for feature cards
  {
    type: 'feature-cards',
    displayName: 'Feature Cards',
    description: 'A grid container for displaying feature highlights',
    component: FeatureCards,
    sections: 'Features & FAQ',

    props: {
      label: {
        type: 'string',
        displayName: 'Section Label',
        defaultValue: 'Key Features',
        helpText: 'Small label above the title',
      },
      title: {
        type: 'string',
        displayName: 'Title',
        defaultValue: 'Built for Adventure',
        helpText: 'Section title',
      },
      cards: {
        type: 'slot',
        displayName: 'Feature Cards',
        helpText: 'Drop Feature Card components here (use repeater for dynamic data)',
      },
      columns: {
        type: 'string',
        displayName: 'Columns',
        defaultValue: '3',
        helpText: 'Number of columns: "2", "3", or "4"',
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
      containerStyles: {
        displayName: 'Content Container',
      },
      labelStyles: {
        displayName: 'Label',
        styleSections: ['typography'],
      },
      titleStyles: {
        displayName: 'Title',
        styleSections: ['typography'],
      },
      gridStyles: {
        displayName: 'Grid Container',
      },
    },
  },

  // Feature Card - Individual feature
  {
    type: 'feature-card',
    displayName: 'Feature Card',
    description: 'An individual feature card with icon, title, and description',
    component: FeatureCard,
    sections: 'Features & FAQ',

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
        defaultValue: 'A brief description of this amazing feature and how it benefits the user.',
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
      imageStyles: {
        displayName: 'Image',
      },
    },
  },

  // FAQ Section - Container for FAQ items
  {
    type: 'faq-section',
    displayName: 'FAQ Section',
    description: 'A container for FAQ accordion items',
    component: FAQSection,
    sections: 'Features & FAQ',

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
      containerStyles: {
        displayName: 'Content Container',
      },
      labelStyles: {
        displayName: 'Label',
        styleSections: ['typography'],
      },
      titleStyles: {
        displayName: 'Title',
        styleSections: ['typography'],
      },
      listStyles: {
        displayName: 'FAQ List',
      },
    },
  },

  // FAQ Item - Individual Q&A
  {
    type: 'faq-item',
    displayName: 'FAQ Item',
    description: 'An individual FAQ accordion item with question and answer',
    component: FAQItem,
    sections: 'Features & FAQ',

    props: {
      question: {
        type: 'string',
        displayName: 'Question',
        defaultValue: 'What is the answer to this question?',
        helpText: 'The FAQ question',
      },
      answer: {
        type: 'string',
        displayName: 'Answer',
        defaultValue: 'Here is a detailed answer that provides helpful information to the user.',
        helpText: 'The FAQ answer',
      },
      defaultOpen: {
        type: 'boolean',
        displayName: 'Open by Default',
        defaultValue: false,
        helpText: 'Whether this item is expanded by default',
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
  // TESTIMONIALS (Existing)
  // ============================================

  // User Testimony - A testimonial card component
  {
    type: 'user-testimony',
    displayName: 'User Testimony',
    description: 'A testimonial card with quote, name, and profile image',
    component: UserTestimony,
    sections: 'Testimonials',

    props: {
      quote: {
        type: 'string',
        displayName: 'Quote',
        defaultValue: 'This product is amazing! It has completely transformed how we work.',
        helpText: 'The testimonial quote text',
      },
      userName: {
        type: 'string',
        displayName: 'User Name',
        defaultValue: 'John Doe',
        helpText: 'Name of the person giving the testimony',
      },
      userTitle: {
        type: 'string',
        displayName: 'User Title',
        defaultValue: 'Marketing Manager',
        helpText: 'Job title or role of the person',
      },
      userImage: {
        type: 'imageurl',
        displayName: 'Profile Picture',
        helpText: 'Profile image of the user (optional)',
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
      quoteSectionStyles: {
        displayName: 'Quote Section',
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
      imageStyles: {
        displayName: 'Profile Image',
        styleSections: ['border'],
      },
    },
  },

  // Testimony Section - Container for multiple testimonies
  {
    type: 'testimony-section',
    displayName: 'Testimony Section',
    description: 'Container section for multiple testimonies with title area',
    component: TestimonySection,
    sections: 'Testimonials',

    props: {
      titleSection: {
        type: 'slot',
        displayName: 'Title Section',
        helpText: 'Add a header or title component here',
      },
      testimonies: {
        type: 'slot',
        displayName: 'Testimonies',
        helpText: 'Drag and drop User Testimony components here',
      },
    },

    styles: {
      default: {
        displayName: 'Section Container',
        defaultStyles: {
          paddingTop: '4rem',
          paddingBottom: '4rem',
        },
      },
      titleContainerStyles: {
        displayName: 'Title Container',
      },
      gridContainerStyles: {
        displayName: 'Grid Container',
      },
    },
  },

  


 

  
])