Register Custom Components
Note: Studio is currently part of an Early Access Program and may not be available to all users. Contact the Contentstack support team; they will coordinate with the appropriate stakeholders to review eligibility.

Studio includes a built-in library of components (e.g., text, images, containers) for building pages. However, most real-world projects require custom UI components to reflect brand identity, support specific logic, or enable advanced user interactions.

This guide shows how to create, register, and enhance your own React components so they appear in the Registered Components panel for drag-and-drop use in Studio.

How Component Registration Works

link
To register a component:

Write a standard React component
Use the registerComponents() method from the @contentstack/studio-react package
Your component appears in Registered Components inside Studio
Drag it into the Canvas and configure its props and styles
Create a Simple Component

link
Here’s a basic example, a Heading 2 (<h2>) component.


function H2() {
  return <h2>I am a heading</h2>;
}
Register the Component

link
Import registerComponents and call it with your component definition:


import { registerComponents } from "@contentstack/studio-react";

function H2() {
  return <h2>I am a heading</h2>;
}

registerComponents([
  {
    type: "h2", // Unique internal name (one word, lowercase)
    component: H2,
  },
]);
After registering, the component appears in Registered Components in Studio.

Adding Props for Customization

link
Most components need props so users can change their content or behavior in the Studio.

Example: To make the heading text customizable.


interface H2Props {
  text: string;
}

function H2(props: H2Props) {
  const { text } = props;
  return <h2>{text}</h2>;
}

registerComponents([
  {
    type: "h2",
    component: H2,
    props: {
      text: {
        type: "string",           // Prop type
        defaultValue: "Hello World", // Initial value
      },
    },
  },
]);
Now, you can edit the text prop via the right-hand properties panel in Studio.

Enabling Live Edit for Visual Builder

link
To enable inline editing (Live Edit) from CMS-bound content:

Prefix the prop name with $
Apply the Live Edit tag using CslpTag

import { CslpTag } from "@contentstack/studio-react";

interface H2Props {
  text: string;
  $text: CslpTag; // Live Edit tag type
}

function H2(props: H2Props) {
  const { text, $text } = props;
  return <h2 {...$text}>{text}</h2>;
}
Controlling Canvas Wrapping

link
By default, Studio wraps your component in a <div> to enable editing. You can change or disable this behavior. When you disable it, you have to pass the studio attributes manually to the component to enable editing in the canvas.

The below example shows how you can wrap a component with a section tag instead of div:


registerComponents([
  {
    type: "h2",
    component: H2,
    wrap: "section",
  },
]);
If you disable wrapping, you must manually apply Studio editing attributes.


import { StudioAttributes, CslpTag } from "@contentstack/studio-react";

interface H2Props extends StudioAttributes {
  text: string;
  $text: CslpTag;
}

function H2(props: H2Props) {
  const { text, $text, studioAttributes } = props;
  return (
    <h2 {...studioAttributes} {...$text}>
      {text}
    </h2>
  );
}

registerComponents([
  {
    type: "h2",
    component: H2,
    wrap: false, // Disable default wrapper
  },
]);
Note: These attributes are required for Studio functionality. Omitting them can result in errors during component interaction.

Hide a Component from the Library

link
To register a component without displaying it in the Studio library:


registerComponents([
  {
    type: "h2",
    component: H2,
    hideFromComponentList: true,
  },
]);
Improve Component Discoverability

link
Make your components easier to identify and use by adding:

displayName: Shown in the Studio UI
description: Short summary (coming soon)
thumbnailUrl: 48x48px image to visually represent the component

registerComponents([
  {
    type: "h2",
    component: H2,
    displayName: "Heading 2",
    thumbnailUrl: "https://example.com/heading2.png",
  },
]);
Organize Components into Sections

link
By default, all registered components appear under Registered Components. You can organize them into custom sections:


registerComponents([
  {
    type: "h2",
    component: H2,
    displayName: "Heading 2",
    thumbnailUrl: "https://example.com/heading2.png",
    sections: "Custom Headings", // Your own section name
  },
]);
Add Default Styles and Design Tokens

link
Define default styling or apply tokens from your design system:


registerComponents([
  {
    type: "h2",
    component: H2,
    styles: {
      default: {
        displayName: "Body",
        defaultStyles: {
          backgroundColor: "red",
        },
      },
    },
  },
]);
Default styles are passed as className
Named style groups are passed as props
Best Practices for Registering Components

link
Follow these tips for maintainable and user-friendly components:

Use unique, lowercase type values
Type your props using TypeScript
Define sensible default prop values
Add a displayName and thumbnail for visual clarity
Use Live Edit tags for CMS-bound props
Organize components into logical sections
Apply design system styles for consistent branding
Custom component registration empowers your team to extend Studio with reusable, brand-aligned UI elements tailored to your project’s needs. By combining standard React patterns with Studio’s powerful visual interface, you can deliver consistent, editable, and scalable components, without sacrificing control or flexibility.

Whether you’re adding a simple heading or integrating deeply with your design system, registered components ensure your page-building experience remains structured, intuitive, and developer-friendly.

Styling Your Compositions
Note: Studio is currently part of an Early Access Program and may not be available to all users. Contact the Contentstack support team; they will coordinate with the appropriate stakeholders to review eligibility.

Studio lets you style components directly from the Design tab in the canvas. You can apply styles using:

Dynamic values from connected data sources
Design tokens from your organization’s design system
Arbitrary values (custom CSS values you enter manually)
By understanding how to work with design tokens, responsive styles, classes, and component-level styling, you can create consistent, on-brand experiences while keeping code clean.

Note: You can add guardrails to restrict arbitrary values or design tokens using the registerDesignTokens() function.

Styling from the Design Tab

link
When you select a component on the canvas and open the Design tab, you can:

Adjust typography, colors, spacing, and more
Choose values from connected data fields (dynamic values)
Apply design tokens for consistent branding
Enter arbitrary values for one-off styles
Working with Design Tokens

link
Design tokens allow you to centralize your brand’s styles and apply them consistently across components.

Example: Registering a new token for sizes.


import { registerDesignTokens } from "@contentstack/studio-react";

registerDesignTokens({
  size: {
    height: {
      L: "20rem",
    },
    width: {
      XL: "30rem",
      L: "10rem",
    },
  },
});
Tokens automatically appear in the Design tab when supported by a component’s style section.

Note: To enable token-based styling in your components, define style sections and pass corresponding class names. Refer to the Styling Your Registered Component section for more details.

Cascading and Combined Tokens

link
Some tokens work across multiple style properties. For example:

Color tokens can apply to background and font color
Size tokens can control both height and width
You can also define compound tokens that group multiple design attributes:

Example: A “heading” style with font size, font family, and font weight:


{
  typography: {
    headingLarge: {
      fontSize: "2rem",
      fontWeight: 700,
      fontFamily: "Inter, sans-serif",
    },
  },
}
Default Tokens in Studio

link
Studio includes a built-in set of default design tokens.

You can override these to re-theme all components
You can disable them entirely using configuration flags
Example: Update a Primary Color


import { registerDesignTokens } from "@contentstack/studio-react";

registerDesignTokens({
  colorTokens: {
    "color-primary": "#FF4171",
  },
});
This will change the primary color from #6C5CE7 to #FF4171.

Example: Disable Default Tokens


registerDesignTokens({}, {
  allowDefaultDesignTokens: false,
});
Responsive Styling with Breakpoints

link
Studio supports responsive styling via CSS media queries. Use the Viewport Selector (top-right of canvas) to switch breakpoints visually.

Example: Register Breakpoints


import { registerBreakpoints } from "@contentstack/studio-react";

registerBreakpoints([
  {
    name: "default",
    displayName: "All Screens",
    previewSize: { width: 1200, height: 800 },
  },
  {
    name: "tablet",
    displayName: "Tablet",
    query: "(max-width: 1023px)",
    previewSize: { width: 800, height: 600 },
  },
  {
    name: "mobile",
    displayName: "Mobile",
    query: "(max-width: 767px)",
    previewSize: { width: 400, height: 500 },
  },
]);
Note: The first breakpoint must be default. Styles without a matching media query will fall back to it.

Using Classes for Complex Styles

link
Use predefined CSS classes for animations or non-tokenized styles.

Example: Register Custom Classes


import { registerDesignClasses } from "@contentstack/studio-react";

registerDesignClasses([
  {
    name: "better-heading",
    displayName: "Better Heading",
  },
]);
Registered classes are available in the Design tab under “Class Names.”

Styling Your Registered Component

link
When registering a component, define style groups to expose style controls in the Design tab. These map to CSS class names that you can apply to elements in your component.

Example: Register Component with Style Groups


import { registerComponents } from "@contentstack/studio-react";

registerComponents({
  name: "card",
  displayName: "Card",
  component: Card,
  styles: {
    default: {},
    headerStyles: {},
    bodyStyles: {},
    footerStyles: {}
  },
});
This allows the Design tab to show separate style sections: default, headerStyles, etc. In your registered component, you will get this as a prop that you must pass in the class name attribute of your component.


function Card({
  className, headerStyles, bodyStyles, footerStyles
}: {
  className: string,
  headerStyles: string,
  bodyStyles: string,
  footerStyles: string
}) {
  return (
    <div classname="{className}">
      <h3 classname="{headerStyles}">I am a header</h3>
      <p classname="{bodyStyles}">I am a body</p>
      <p classname="{footerStyles}">I am a footer</p>
    </div>
  );
}
This is how you can add styles to your registered component. As you can see, the default style group is passed against the className prop. This helps us support external components easily.

By default, the default style group is added to every registered component. Hence, you can pass the className prop directly to your component without adding anything in the registeredComponent function.

If you want no style groups, you can pass an empty object to the style property in the registeredComponent function.


registerComponents({
  name: "card",
  displayName: "Card",
  component: Card,
  styles: {},
});
Rename Style Sections

link
By default, the key of the style group will appear in the Design tab. You can customize this name by passing an optional displayName property.


registerComponents({
  name: "card",
  displayName: "Card",
  component: Card,
  styles: {
    default: { displayName: "Card" },
    headerStyles: { displayName: "Header" },
    bodyStyles: { displayName: "Body" },
    footerStyles: { displayName: "Footer" }
  },
});
Restricting Available Styles

link
You can limit which style controls appear in a style group:


registerComponents({
  name: "card",
  displayName: "Card",
  component: Card,
  styles: {
    default: {
      displayName: "Body",
      styleSections: ["typography"], // Only typography controls shown
    },
  },
});
Setting Default Styles

link
You can apply default tokens, classes, and static values to your components during registration. These styles will be applied to your default breakpoint when you drop the component in the canvas.


const classes = registerDesignClasses([
  { name: "better-heading", displayName: "Better Heading" },
] as const);

const tokens = registerDesignTokens(
  { colorTokens: { primary: "#ff0019" } } as const
);

registerComponents({
  name: "card",
  displayName: "Card",
  component: Card,
  styles: {
    default: {
      displayName: "Body",
      defaultStyles: {
        color: tokens.typography.color.primary,
        backgroundColor: "white",
      },
    },
    headerStyles: {
      displayName: "Header",
      defaultClasses: [classes["better-heading"]],
    },
  },
});
Tip: Mark token/class configs as const to enable autocomplete in your IDE.

Setting Design Guardrails

link
Developers can control whether they want to allow arbitrary values in the design section. Additionally, they can limit which style controls appear in a style group.


import { registerDesignTokens } from "@contentstack/studio-react";

registerDesignTokens({}, {
  allowedValuesLevel: "arbitrary", // Allows arbitrary and token values
});
Note: By default, only dynamic values are allowed. To enable design tokens or arbitrary values, you must configure registerDesignTokens().


registerComponents({
  name: "card",
  displayName: "Card",
  component: Card,
  styles: {
    default: {
      displayName: "Body",
      styleSections: ["typography"], // Only typography controls shown
    },
  },
});
Best Practices

link
Use tokens over arbitrary values to maintain brand consistency.
Group related styles into style tokens for faster editing.
Register breakpoints early so designers know the responsive rules.
Test responsive designs in both the Studio viewport and actual devices.
Avoid prop conflicts when naming style groups.
Styling in Studio gives you the flexibility to create visually rich, brand-consistent digital experiences, without sacrificing performance or developer control. By combining design tokens, responsive rules, and structured style groups, teams can collaborate efficiently while ensuring every component aligns with your design system. Whether you're working in the canvas or registering custom components, Studio’s styling framework scales with your needs, from rapid prototyping to enterprise-grade deployment.


