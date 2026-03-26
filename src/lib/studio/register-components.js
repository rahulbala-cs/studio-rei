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

// Customer Testimonials Component
import CustomerTestimonialsSection from '@/components/CustomerTestimonialsSection/CustomerTestimonialsSection'

// Page Building Blocks Components
import PageHero from '@/components/studio/page-hero'
import StatsBar from '@/components/studio/stats-bar'
import StatItem from '@/components/studio/stat-item'
import NewsletterSection from '@/components/studio/newsletter-section'
import LogoStrip from '@/components/studio/logo-strip'
import LogoItem from '@/components/studio/logo-item'
import Divider from '@/components/studio/divider'

// Marketing Components
import PromoBanner from '@/components/studio/promo-banner'
import AnnouncementBar from '@/components/studio/announcement-bar'

// Banner Components
import BannerCarousel from '@/components/studio/banner-carousel'
import EditorialBanner from '@/components/studio/editorial-banner'

// Testimonials Section Component
import TestimonialsSection from '@/components/TestimonialsSection/TestimonialsSection'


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
    thumbnailUrl: 'https://placehold.co/400x240/1a1a1a/ffffff?text=Spotlight+Hero',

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
        type: 'choice',
        displayName: 'Layout',
        defaultValue: 'image-left',
        control: 'dropdown',
        options: [
          { value: 'image-left',  label: 'Image Left' },
          { value: 'image-right', label: 'Image Right' },
        ],
      },
      theme: {
        type: 'choice',
        displayName: 'Theme',
        defaultValue: 'dark',
        control: 'dropdown',
        options: [
          { value: 'dark',  label: 'Dark' },
          { value: 'light', label: 'Light' },
        ],
      },
      // Eyebrow label
      showEyebrow: {
        type: 'boolean',
        displayName: 'Show Eyebrow Label',
        defaultValue: false,
        helpText: 'Toggle the small label that appears above the title',
      },
      eyebrowLabel: {
        type: 'string',
        displayName: 'Eyebrow Label',
        defaultValue: 'New Arrival',
        helpText: 'Small text shown above the title (e.g. "New Arrival", "Limited Edition")',
      },
      // Badge
      badgeText: {
        type: 'string',
        displayName: 'Image Badge',
        defaultValue: '',
        helpText: 'Floating badge on the image (e.g. "SALE", "NEW", "30% OFF"). Leave blank to hide.',
      },
      // CTA button color — options mirror the registered design tokens
      ctaColor: {
        type: 'choice',
        displayName: 'CTA Button Color',
        defaultValue: '',
        control: 'dropdown',
        helpText: 'Pick a brand color for the CTA button and image badge. Leave as Default to use the built-in cyan.',
        options: [
          { value: '',        label: 'Default (Cyan)' },
          { value: '#004D6E', label: 'Primary — Deep Teal' },
          { value: '#38748e', label: 'Accent — Mid Teal' },
          { value: '#171717', label: 'Neutral 900 — Near Black' },
          { value: '#404040', label: 'Neutral 700 — Dark Gray' },
          { value: '#525252', label: 'Neutral 600 — Mid Gray' },
          { value: '#000000', label: 'Black' },
          { value: '#FFFFFF', label: 'White' },
        ],
      },
      // Image overlay tint
      imageOverlayColor: {
        type: 'string',
        displayName: 'Image Overlay Color',
        defaultValue: '#000000',
        helpText: 'Tint color applied over the product image (hex). Use with Image Overlay Opacity.',
      },
      imageOverlayOpacity: {
        type: 'number',
        displayName: 'Image Overlay Opacity',
        defaultValue: 0,
        helpText: 'Opacity of the image color tint (0 = none, 1 = fully covered). Try 0.2–0.4 for a subtle effect.',
      },
      // Urgency text
      urgencyText: {
        type: 'string',
        displayName: 'Urgency Text',
        defaultValue: '',
        helpText: 'Scarcity or urgency message below the CTA (e.g. "Only 3 left in stock"). Leave blank to hide.',
      },
      // Image animation
      imageAnimation: {
        type: 'choice',
        displayName: 'Image Animation',
        defaultValue: 'none',
        control: 'dropdown',
        options: [
          { value: 'none',     label: 'None' },
          { value: 'shimmer',  label: 'Shimmer (light sweep)' },
          { value: 'kenburns', label: 'Ken Burns (slow zoom + pan)' },
          { value: 'pulse',    label: 'Pulse (scale breathing)' },
          { value: 'float',    label: 'Float (gentle up-down)' },
          { value: 'glow',     label: 'Glow (radial light pulse)' },
        ],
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
      eyebrowStyles: {
        displayName: 'Eyebrow Label',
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
        displayName: 'CTA Button',
      },
      badgeStyles: {
        displayName: 'Image Badge',
      },
      urgencyStyles: {
        displayName: 'Urgency Text',
        styleSections: ['typography'],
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
    thumbnailUrl: 'https://placehold.co/400x240/ffffff/333333?text=Story+Section',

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
      textAlignment: {
        type: 'string',
        displayName: 'Text Alignment',
        defaultValue: 'left',
        helpText: 'Text alignment: "left", "center", or "right"',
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
    thumbnailUrl: 'https://placehold.co/400x240/94a3b8/ffffff?text=Image+Banner',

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
        styleSections: 'none',
      },
      imageStyles: {
        displayName: 'Image',
        styleSections: 'none',
      },
      overlayStyles: {
        displayName: 'Overlay',
        styleSections: 'none',
      },
      textStyles: {
        displayName: 'Overlay Text',
        styleSections: 'none',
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
    thumbnailUrl: 'https://placehold.co/400x240/fef7ed/333333?text=CTA+Banner',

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
      textAlignment: {
        type: 'string',
        displayName: 'Text Alignment',
        defaultValue: 'center',
        helpText: 'Text alignment: "left", "center", or "right"',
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
    thumbnailUrl: 'https://placehold.co/400x240/171717/ffffff?text=Specs+Grid',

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
    thumbnailUrl: 'https://placehold.co/400x240/262626/ffffff?text=Spec+Item',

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
    thumbnailUrl: 'https://placehold.co/400x240/f5f5f5/333333?text=Color+Swatches',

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
    thumbnailUrl: 'https://placehold.co/400x240/1a1a1a/ffffff?text=Color+Card',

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
    thumbnailUrl: 'https://placehold.co/400x240/f5f5f5/333333?text=Sizes+Section',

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
    thumbnailUrl: 'https://placehold.co/400x240/e5e5e5/333333?text=Size+Card',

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
    thumbnailUrl: 'https://placehold.co/400x240/ffffff/333333?text=Feature+Cards',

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
    thumbnailUrl: 'https://placehold.co/400x240/f5f5f5/333333?text=Feature+Card',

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
    thumbnailUrl: 'https://placehold.co/400x240/ffffff/333333?text=FAQ+Section',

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
    thumbnailUrl: 'https://placehold.co/400x240/f5f5f5/333333?text=FAQ+Item',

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
    thumbnailUrl: 'https://placehold.co/400x240/f5f5f5/333333?text=User+Testimony',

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
    thumbnailUrl: 'https://placehold.co/400x240/e5e5e5/333333?text=Testimony+Section',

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

  // ============================================
  // CUSTOMER TESTIMONIALS SECTION
  // ============================================

  // Customer Testimonials Section - Complete testimonials section with cards
  {
    type: 'CustomerTestimonialsSection',
    displayName: 'Customer Testimonials Section',
    description: 'A complete testimonials section with header, testimonial cards grid, carousel dots, and view more button',
    component: CustomerTestimonialsSection,
    sections: 'Testimonials',
    thumbnailUrl: 'https://composo-image.contentstack.com/efc1a6fb-e704-4a6b-83fc-0bb345571aaf',

    props: {
      mainTitle: {
        type: 'string',
        displayName: 'Main Title',
        defaultValue: 'What Our Customer Say',
      },
      subtitle: {
        type: 'string',
        displayName: 'Subtitle',
        defaultValue: 'We provide popular items for you and very cheap we hold big discounts and big deal for year',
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
            avatarImage: 'https://composo-image.contentstack.com/c8ee5584-feeb-4466-a392-30d3df51b046',
            userName: 'Alexandro Samsoin',
            userLocation: 'Gwangju, Korean South',
            rating: '4.8',
            testimonialText: '"Being able to work with the fashion is an extra ordinary things they provide execelent service and the results given are also very satisfying"',
          },
          {
            avatarImage: 'https://composo-image.contentstack.com/de991bc3-e4c9-4ca5-83a2-ed863d3cfa8f',
            userName: 'Annie Maries',
            userLocation: 'Sukabumi, Indonesia',
            rating: '4.8',
            testimonialText: '"The clothes match my fashion style very well, and they really prioritize customer satisfaction, I really like it. I will buy another outfit here again"',
          },
          {
            avatarImage: 'https://composo-image.contentstack.com/5bb9b552-af00-42dc-bcd8-5f212e1f06ea',
            userName: 'Maria Elizabeth',
            userLocation: 'Jekardah, Indonesia',
            rating: '4.8',
            testimonialText: '"Very creative in terms of concept and also very contemporary fashion even though I am old. This is very suitable for my age. Thank You"',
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

  // ============================================
  // TESTIMONIALS SECTION
  // ============================================

  // Testimonials Section - Complete dark theme testimonials section
  {
    type: 'TestimonialsSection',
    displayName: 'Testimonials Section',
    description: 'A complete dark-themed testimonials section with decorative background lines, testimonial cards grid, carousel dots, and view more button',
    component: TestimonialsSection,
    sections: 'Testimonials',
    thumbnailUrl: 'https://composo-image.contentstack.com/43c394ee-d0a2-44a6-ac11-0d1b2393c70a',

    props: {
      mainTitle: {
        type: 'string',
        displayName: 'Main Title',
        defaultValue: 'What Our Customer Say',
      },
      subtitle: {
        type: 'string',
        displayName: 'Subtitle',
        defaultValue: 'We provide popular items for you and very cheap we hold big discounts and big deal for year',
      },
      testimonials: {
        type: 'array',
        displayName: 'Testimonials',
        items: {
          type: 'any',
        },
        defaultValue: [
          {
            avatarImage: 'https://composo-image.contentstack.com/10483b55-d0c8-4d77-a08b-fddef58a96a7',
            userName: 'Alexandro Samsoin',
            userLocation: 'Gwangju, Korean South',
            rating: '4.8',
            testimonialText: '"Being able to work with the fashion is an extra ordinary things they provide execelent service and the results given are also very satisfying"',
          },
          {
            avatarImage: 'https://composo-image.contentstack.com/aee3b1c3-a065-45e1-a7d4-83fbd2051c5f',
            userName: 'Annie Maries',
            userLocation: 'Sukabumi, Indonesia',
            rating: '4.8',
            testimonialText: '"The clothes match my fashion style very well, and they really prioritize customer satisfaction, I really like it. I will buy another outfit here again"',
          },
          {
            avatarImage: 'https://composo-image.contentstack.com/b101fe8c-77b0-44ea-aeac-4f4bbfee9840',
            userName: 'Maria Elizabeth',
            userLocation: 'Jekardah, Indonesia',
            rating: '4.8',
            testimonialText: '"Very creative in terms of concept and also very contemporary fashion even though I am old. This is very suitable for my age. Thank You"',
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

  // ============================================
  // PAGE BUILDING BLOCKS
  // ============================================

  // Page Hero - Full-width hero with background image and centered text
  {
    type: 'page-hero',
    displayName: 'Page Hero',
    description: 'A full-width hero section with background image, headline overlay, and CTA — ideal for landing pages',
    component: PageHero,
    sections: 'Page Building Blocks',
    thumbnailUrl: 'https://placehold.co/400x240/0f172a/ffffff?text=Page+Hero',

    props: {
      backgroundImage: {
        type: 'imageurl',
        displayName: 'Background Image',
        helpText: 'Full-width background image (high resolution recommended)',
      },
      title: {
        type: 'string',
        displayName: 'Title',
        defaultValue: 'Your Headline Here',
        helpText: 'Hero headline text',
      },
      subtitle: {
        type: 'string',
        displayName: 'Subtitle',
        defaultValue: 'A compelling subtitle that supports your main message and drives action.',
        helpText: 'Supporting text below the headline',
      },
      ctaText: {
        type: 'string',
        displayName: 'CTA Text',
        defaultValue: 'Get Started',
        helpText: 'Call-to-action button text',
      },
      ctaLink: {
        type: 'string',
        displayName: 'CTA Link',
        defaultValue: '#',
        helpText: 'URL for the CTA button',
      },
      overlayOpacity: {
        type: 'number',
        displayName: 'Overlay Opacity',
        defaultValue: 0.5,
        helpText: 'Dark overlay opacity (0 = transparent, 1 = solid black)',
      },
      textAlignment: {
        type: 'string',
        displayName: 'Text Alignment',
        defaultValue: 'center',
        helpText: 'Text alignment: "left", "center", or "right"',
      },
    },

    styles: {
      default: {
        displayName: 'Section Container',
        defaultStyles: {
          minHeight: '70vh',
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
      overlayStyles: {
        displayName: 'Overlay',
      },
    },
  },

  // Stats Bar - Container for stat counter items
  {
    type: 'stats-bar',
    displayName: 'Stats Bar',
    description: 'A row of impressive numbers/stats — use with Stat Item components',
    component: StatsBar,
    sections: 'Page Building Blocks',
    thumbnailUrl: 'https://placehold.co/400x240/ffffff/333333?text=Stats+Bar',

    props: {
      label: {
        type: 'string',
        displayName: 'Section Label',
        defaultValue: 'By the Numbers',
        helpText: 'Small label above the stats',
      },
      title: {
        type: 'string',
        displayName: 'Title',
        defaultValue: '',
        helpText: 'Optional section title',
      },
      items: {
        type: 'slot',
        displayName: 'Stat Items',
        helpText: 'Drop Stat Item components here',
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
        helpText: 'Color theme: "light" or "dark"',
      },
    },

    styles: {
      default: {
        displayName: 'Section Container',
        defaultStyles: {
          paddingTop: '5rem',
          paddingBottom: '5rem',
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

  // Stat Item - Individual stat counter
  {
    type: 'stat-item',
    displayName: 'Stat Item',
    description: 'A single stat counter with value and label — use inside Stats Bar',
    component: StatItem,
    sections: 'Page Building Blocks',
    thumbnailUrl: 'https://placehold.co/400x240/f5f5f5/333333?text=Stat+Item',

    props: {
      value: {
        type: 'string',
        displayName: 'Value',
        defaultValue: '100+',
        helpText: 'The stat value (e.g. "10K+", "99%", "4.9")',
      },
      label: {
        type: 'string',
        displayName: 'Label',
        defaultValue: 'Stat Label',
        helpText: 'Description below the value (e.g. "Happy Customers")',
      },
      icon: {
        type: 'string',
        displayName: 'Icon',
        defaultValue: '',
        helpText: 'Optional emoji or icon character above the value',
      },
    },

    styles: {
      default: {
        displayName: 'Card Container',
        defaultStyles: {
          padding: '1.5rem',
        },
      },
      valueStyles: {
        displayName: 'Value',
        styleSections: ['typography'],
      },
      labelStyles: {
        displayName: 'Label',
        styleSections: ['typography'],
      },
      iconStyles: {
        displayName: 'Icon',
      },
    },
  },

  // Newsletter Section - Email capture form
  {
    type: 'newsletter-section',
    displayName: 'Newsletter Section',
    description: 'An email capture section with heading, description, and subscribe form',
    component: NewsletterSection,
    sections: 'Page Building Blocks',
    thumbnailUrl: 'https://placehold.co/400x240/f5f5f5/333333?text=Newsletter',

    props: {
      title: {
        type: 'string',
        displayName: 'Title',
        defaultValue: 'Stay in the Loop',
        helpText: 'Section heading',
      },
      description: {
        type: 'string',
        displayName: 'Description',
        defaultValue: 'Get the latest updates, exclusive offers, and adventure inspiration delivered to your inbox.',
        helpText: 'Supporting text below the title',
      },
      placeholder: {
        type: 'string',
        displayName: 'Placeholder',
        defaultValue: 'Enter your email address',
        helpText: 'Input field placeholder text',
      },
      buttonText: {
        type: 'string',
        displayName: 'Button Text',
        defaultValue: 'Subscribe',
        helpText: 'Submit button text',
      },
      backgroundColor: {
        type: 'string',
        displayName: 'Background Color',
        defaultValue: '',
        helpText: 'Optional custom background color (hex)',
      },
      theme: {
        type: 'string',
        displayName: 'Theme',
        defaultValue: 'light',
        helpText: 'Color theme: "light" or "dark"',
      },
    },

    styles: {
      default: {
        displayName: 'Section Container',
        defaultStyles: {
          paddingTop: '5rem',
          paddingBottom: '5rem',
        },
      },
      containerStyles: {
        displayName: 'Content Container',
      },
      titleStyles: {
        displayName: 'Title',
        styleSections: ['typography'],
      },
      descriptionStyles: {
        displayName: 'Description',
        styleSections: ['typography'],
      },
      inputStyles: {
        displayName: 'Input Field',
      },
      buttonStyles: {
        displayName: 'Button',
      },
    },
  },

  // Logo Strip - Row of partner/brand logos
  {
    type: 'logo-strip',
    displayName: 'Logo Strip',
    description: 'A row of partner or brand logos with optional label — use with Logo Item components',
    component: LogoStrip,
    sections: 'Page Building Blocks',
    thumbnailUrl: 'https://placehold.co/400x240/fafafa/a3a3a3?text=Logo+Strip',

    props: {
      label: {
        type: 'string',
        displayName: 'Label',
        defaultValue: 'Trusted By',
        helpText: 'Label above the logos (e.g. "Trusted By", "As Seen In")',
      },
      logos: {
        type: 'slot',
        displayName: 'Logos',
        helpText: 'Drop Logo Item components here',
      },
      backgroundColor: {
        type: 'string',
        displayName: 'Background Color',
        defaultValue: '',
        helpText: 'Optional custom background color (hex)',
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
      logosContainerStyles: {
        displayName: 'Logos Container',
      },
    },
  },

  // Logo Item - Individual logo
  {
    type: 'logo-item',
    displayName: 'Logo Item',
    description: 'An individual partner/brand logo — use inside Logo Strip',
    component: LogoItem,
    sections: 'Page Building Blocks',
    thumbnailUrl: 'https://placehold.co/400x240/f5f5f5/a3a3a3?text=Logo+Item',

    props: {
      image: {
        type: 'imageurl',
        displayName: 'Logo Image',
        helpText: 'Logo image (transparent PNG recommended)',
      },
      alt: {
        type: 'string',
        displayName: 'Alt Text',
        defaultValue: 'Partner logo',
        helpText: 'Accessibility text for the logo',
      },
      link: {
        type: 'string',
        displayName: 'Link',
        defaultValue: '',
        helpText: 'Optional link URL (opens in new tab)',
      },
    },

    styles: {
      default: {
        displayName: 'Logo Container',
      },
      imageStyles: {
        displayName: 'Logo Image',
      },
    },
  },

  // Divider - Spacer/divider between sections
  {
    type: 'divider',
    displayName: 'Divider',
    description: 'A spacer or horizontal line between sections for layout breathing room',
    component: Divider,
    sections: 'Page Building Blocks',
    thumbnailUrl: 'https://placehold.co/400x240/ffffff/e5e5e5?text=Divider',

    props: {
      height: {
        type: 'string',
        displayName: 'Height',
        defaultValue: 'medium',
        helpText: 'Spacer height: "small", "medium", or "large"',
      },
      showLine: {
        type: 'boolean',
        displayName: 'Show Line',
        defaultValue: false,
        helpText: 'Whether to show a horizontal divider line',
      },
      lineColor: {
        type: 'string',
        displayName: 'Line Color',
        defaultValue: '#e5e5e5',
        helpText: 'Color of the divider line (hex)',
      },
    },

    styles: {
      default: {
        displayName: 'Container',
      },
      lineStyles: {
        displayName: 'Line',
      },
    },
  },

  // ============================================
  // MARKETING
  // ============================================

  // Promo Banner - Eye-catching promotional banner
  {
    type: 'promo-banner',
    displayName: 'Promo Banner',
    description: 'An eye-catching promotional banner with headline, CTA, and optional badge — perfect for seasonal campaigns',
    component: PromoBanner,
    sections: 'Marketing',
    thumbnailUrl: 'https://placehold.co/400x240/004D6E/ffffff?text=Promo+Banner',

    props: {
      headline: {
        type: 'string',
        displayName: 'Headline',
        defaultValue: 'Spring Sale — 30% Off Everything',
        helpText: 'Primary headline text',
      },
      subtext: {
        type: 'string',
        displayName: 'Subtext',
        defaultValue: 'Use code SPRING30 at checkout. Limited time only.',
        helpText: 'Supporting text below the headline',
      },
      ctaText: {
        type: 'string',
        displayName: 'CTA Text',
        defaultValue: 'Shop Now',
        helpText: 'Button text',
      },
      ctaLink: {
        type: 'string',
        displayName: 'CTA Link',
        defaultValue: '#',
        helpText: 'Button URL',
      },
      backgroundColor: {
        type: 'string',
        displayName: 'Background Color',
        defaultValue: '#004D6E',
        helpText: 'Banner background color (hex)',
      },
      textColor: {
        type: 'string',
        displayName: 'Text Color',
        defaultValue: '#ffffff',
        helpText: 'Text color (hex)',
      },
      badgeText: {
        type: 'string',
        displayName: 'Badge Text',
        defaultValue: '',
        helpText: 'Optional badge label (e.g. "SALE", "NEW", "LIMITED")',
      },
      image: {
        type: 'imageurl',
        displayName: 'Image',
        helpText: 'Optional side image',
      },
    },

    styles: {
      default: {
        displayName: 'Section Container',
        defaultStyles: {
          paddingTop: '3rem',
          paddingBottom: '3rem',
        },
      },
      containerStyles: {
        displayName: 'Content Container',
      },
      headlineStyles: {
        displayName: 'Headline',
        styleSections: ['typography'],
      },
      subtextStyles: {
        displayName: 'Subtext',
        styleSections: ['typography'],
      },
      ctaStyles: {
        displayName: 'CTA Button',
      },
      badgeStyles: {
        displayName: 'Badge',
      },
      imageStyles: {
        displayName: 'Image',
      },
    },
  },

  // Announcement Bar - Thin notification strip
  {
    type: 'announcement-bar',
    displayName: 'Announcement Bar',
    description: 'A thin notification strip for site-wide announcements — great for free shipping, sale alerts, etc.',
    component: AnnouncementBar,
    sections: 'Marketing',
    thumbnailUrl: 'https://placehold.co/400x240/004D6E/ffffff?text=Announcement+Bar',

    props: {
      message: {
        type: 'string',
        displayName: 'Message',
        defaultValue: 'Free shipping on orders over $100',
        helpText: 'Announcement message text',
      },
      linkText: {
        type: 'string',
        displayName: 'Link Text',
        defaultValue: '',
        helpText: 'Optional link text (e.g. "Learn More", "Shop Now")',
      },
      linkUrl: {
        type: 'string',
        displayName: 'Link URL',
        defaultValue: '#',
        helpText: 'Link URL',
      },
      backgroundColor: {
        type: 'string',
        displayName: 'Background Color',
        defaultValue: '#004D6E',
        helpText: 'Bar background color (hex)',
      },
      textColor: {
        type: 'string',
        displayName: 'Text Color',
        defaultValue: '#ffffff',
        helpText: 'Text color (hex)',
      },
      dismissible: {
        type: 'boolean',
        displayName: 'Dismissible',
        defaultValue: false,
        helpText: 'Whether the bar can be dismissed by the user',
      },
    },

    styles: {
      default: {
        displayName: 'Container',
      },
      containerStyles: {
        displayName: 'Inner Container',
      },
      messageStyles: {
        displayName: 'Message',
        styleSections: ['typography'],
      },
      linkStyles: {
        displayName: 'Link',
        styleSections: ['typography'],
      },
    },
  },

  // ============================================
  // BANNER COMPONENTS
  // ============================================

  // Banner Carousel — multi-visible peek carousel with per-image CTAs
  {
    type: 'banner-carousel',
    displayName: 'Banner Carousel',
    description: 'A peek carousel showing multiple images at once — upload up to 5 images, each with its own CTA button.',
    component: BannerCarousel,
    sections: 'Marketing',
    thumbnailUrl: 'https://placehold.co/400x240/1a1a1a/ffffff?text=Banner+Carousel',

    props: {
      // ── Images ──────────────────────────────────────────────
      image1: { type: 'imageurl', displayName: 'Image 1' },
      cta1Text: { type: 'string', displayName: 'Image 1 — CTA Text', defaultValue: '', helpText: 'Button label on Image 1. Leave blank to hide.' },
      cta1Link: { type: 'string', displayName: 'Image 1 — CTA Link', defaultValue: '#' },

      image2: { type: 'imageurl', displayName: 'Image 2' },
      cta2Text: { type: 'string', displayName: 'Image 2 — CTA Text', defaultValue: '' },
      cta2Link: { type: 'string', displayName: 'Image 2 — CTA Link', defaultValue: '#' },

      image3: { type: 'imageurl', displayName: 'Image 3' },
      cta3Text: { type: 'string', displayName: 'Image 3 — CTA Text', defaultValue: '' },
      cta3Link: { type: 'string', displayName: 'Image 3 — CTA Link', defaultValue: '#' },

      image4: { type: 'imageurl', displayName: 'Image 4' },
      cta4Text: { type: 'string', displayName: 'Image 4 — CTA Text', defaultValue: '' },
      cta4Link: { type: 'string', displayName: 'Image 4 — CTA Link', defaultValue: '#' },

      image5: { type: 'imageurl', displayName: 'Image 5' },
      cta5Text: { type: 'string', displayName: 'Image 5 — CTA Text', defaultValue: '' },
      cta5Link: { type: 'string', displayName: 'Image 5 — CTA Link', defaultValue: '#' },

      // ── Layout ───────────────────────────────────────────────
      visibleSlides: {
        type: 'choice',
        displayName: 'Images Visible at Once',
        defaultValue: '2.5',
        control: 'dropdown',
        helpText: 'The .5 values create a "peek" effect showing the edge of the next image',
        options: [
          { value: '1',   label: '1 — Full width' },
          { value: '1.5', label: '1.5 — Peek next' },
          { value: '2',   label: '2 — Side by side' },
          { value: '2.5', label: '2.5 — Peek next (recommended)' },
          { value: '3',   label: '3 — Three up' },
          { value: '3.5', label: '3.5 — Three + peek' },
        ],
      },
      height: {
        type: 'choice',
        displayName: 'Height',
        defaultValue: 'standard',
        control: 'dropdown',
        options: [
          { value: 'compact',  label: 'Compact (200px)' },
          { value: 'standard', label: 'Standard (280px)' },
          { value: 'tall',     label: 'Tall (380px)' },
          { value: 'large',    label: 'Large (480px)' },
        ],
      },
      gap: {
        type: 'choice',
        displayName: 'Gap Between Images',
        defaultValue: 'medium',
        control: 'dropdown',
        options: [
          { value: 'none',   label: 'None' },
          { value: 'small',  label: 'Small (8px)' },
          { value: 'medium', label: 'Medium (16px)' },
          { value: 'large',  label: 'Large (24px)' },
        ],
      },
      cornerRadius: {
        type: 'choice',
        displayName: 'Corner Radius',
        defaultValue: 'medium',
        control: 'dropdown',
        options: [
          { value: 'none',   label: 'None (sharp)' },
          { value: 'small',  label: 'Small' },
          { value: 'medium', label: 'Medium' },
          { value: 'large',  label: 'Large' },
        ],
      },
      objectFit: {
        type: 'choice',
        displayName: 'Image Fit',
        defaultValue: 'cover',
        control: 'dropdown',
        options: [
          { value: 'cover',   label: 'Cover (fill, crop edges)' },
          { value: 'contain', label: 'Contain (show full image)' },
        ],
      },

      // ── Behaviour ────────────────────────────────────────────
      autoPlay: {
        type: 'boolean',
        displayName: 'Auto-Play',
        defaultValue: false,
      },
      autoPlayInterval: {
        type: 'number',
        displayName: 'Auto-Play Interval (ms)',
        defaultValue: 4000,
        helpText: '4000 = 4 seconds between advances',
      },
      showDots: {
        type: 'boolean',
        displayName: 'Show Dot Navigation',
        defaultValue: true,
      },
      showArrows: {
        type: 'boolean',
        displayName: 'Show Arrows',
        defaultValue: true,
      },
    },

    styles: {
      default: {
        displayName: 'Carousel Wrapper',
      },
    },
  },

  // Editorial Banner — single focused campaign banner (alternative to carousel)
  {
    type: 'editorial-banner',
    displayName: 'Editorial Banner',
    description: 'A single full-width campaign banner — full-background or split layout. Use when you have one focused message instead of a carousel.',
    component: EditorialBanner,
    sections: 'Marketing',
    thumbnailUrl: 'https://placehold.co/400x240/004D6E/ffffff?text=Editorial+Banner',

    props: {
      backgroundImage: {
        type: 'imageurl',
        displayName: 'Image',
        helpText: 'Main banner image',
      },
      layout: {
        type: 'choice',
        displayName: 'Layout',
        defaultValue: 'full-background',
        control: 'dropdown',
        options: [
          { value: 'full-background', label: 'Full Background (image fills width)' },
          { value: 'split-left',      label: 'Split — Image Left' },
          { value: 'split-right',     label: 'Split — Image Right' },
        ],
      },
      height: {
        type: 'choice',
        displayName: 'Height',
        defaultValue: 'standard',
        control: 'dropdown',
        options: [
          { value: 'compact',  label: 'Compact (320px)' },
          { value: 'standard', label: 'Standard (480px)' },
          { value: 'tall',     label: 'Tall (600px)' },
        ],
      },
      eyebrow: {
        type: 'string',
        displayName: 'Eyebrow Label',
        defaultValue: '',
        helpText: 'Small label above the headline (e.g. "Spring Collection")',
      },
      headline: {
        type: 'string',
        displayName: 'Headline',
        defaultValue: 'A New Standard in Adventure Gear',
        helpText: 'Main banner headline',
      },
      body: {
        type: 'string',
        displayName: 'Body Copy',
        defaultValue: 'Crafted from 100% recycled materials. Built to last a lifetime.',
        helpText: 'Supporting paragraph below the headline',
      },
      ctaText: {
        type: 'string',
        displayName: 'Primary CTA Text',
        defaultValue: 'Explore the Collection',
      },
      ctaLink: {
        type: 'string',
        displayName: 'Primary CTA Link',
        defaultValue: '#',
      },
      secondaryCtaText: {
        type: 'string',
        displayName: 'Secondary CTA Text',
        defaultValue: '',
        helpText: 'Optional second button (leave blank to hide)',
      },
      secondaryCtaLink: {
        type: 'string',
        displayName: 'Secondary CTA Link',
        defaultValue: '#',
      },
      backgroundColor: {
        type: 'choice',
        displayName: 'Panel Background',
        defaultValue: '#004D6E',
        control: 'dropdown',
        helpText: 'Background color of the text panel (split layouts only)',
        options: [
          { value: '#004D6E', label: 'Primary — Deep Teal' },
          { value: '#38748e', label: 'Accent — Mid Teal' },
          { value: '#ffffff', label: 'White' },
          { value: '#fafafa', label: 'Off-White' },
          { value: '#171717', label: 'Near Black' },
          { value: '#000000', label: 'Black' },
        ],
      },
      textColor: {
        type: 'choice',
        displayName: 'Text Color',
        defaultValue: '#ffffff',
        control: 'dropdown',
        options: [
          { value: '#ffffff', label: 'White' },
          { value: '#171717', label: 'Near Black' },
          { value: '#404040', label: 'Dark Gray' },
        ],
      },
      accentColor: {
        type: 'choice',
        displayName: 'Accent Color',
        defaultValue: '#22d3ee',
        control: 'dropdown',
        helpText: 'Color used for the eyebrow and primary CTA button',
        options: [
          { value: '#22d3ee', label: 'Cyan 400 — Bright' },
          { value: '#0891b2', label: 'Cyan 600 — Default' },
          { value: '#004D6E', label: 'Primary — Deep Teal' },
          { value: '#38748e', label: 'Accent — Mid Teal' },
          { value: '#ffffff', label: 'White' },
        ],
      },
      overlayOpacity: {
        type: 'number',
        displayName: 'Overlay Opacity',
        defaultValue: 0.45,
        helpText: 'Dark overlay for full-background layout (0 = none, 1 = solid). Try 0.35–0.55.',
      },
      textAlignment: {
        type: 'choice',
        displayName: 'Text Alignment',
        defaultValue: 'left',
        control: 'dropdown',
        options: [
          { value: 'left',   label: 'Left' },
          { value: 'center', label: 'Center' },
          { value: 'right',  label: 'Right' },
        ],
      },
    },

    styles: {
      default: {
        displayName: 'Section Container',
      },
      headlineStyles: {
        displayName: 'Headline',
        styleSections: ['typography'],
      },
      bodyStyles: {
        displayName: 'Body Copy',
        styleSections: ['typography'],
      },
      ctaStyles: {
        displayName: 'Primary CTA Button',
      },
    },
  },
])