# Contentstack Studio — Demo Scripts

All demo scripts across all sessions, all versions, in order.

---

## Table of Contents

1. [Demo 1 — Studio + Visual Editor Walkthrough](#demo-1--studio--visual-editor-walkthrough)
2. [Demo 2 — The Marketer Zone (Original)](#demo-2--the-marketer-zone-original)
3. [Demo 2 — The Marketer Zone (Revised Intro)](#demo-2--the-marketer-zone-revised-intro)
4. [Demo 2 — The Marketer Zone (Full Version 1)](#demo-2--the-marketer-zone-full-version-1)
5. [Demo 2 — The Marketer Zone (Full Version 2 — Final)](#demo-2--the-marketer-zone-full-version-2--final)
6. [Demo 3 — The Living Template (Original)](#demo-3--the-living-template-original)
7. [Demo 3 — The Living Template (Revised — Final)](#demo-3--the-living-template-revised--final)
8. [Demo 4 — Design to Live: The Figma Flow](#demo-4--design-to-live-the-figma-flow)
9. [Demo 5 — The Dev Flow: Figma to Agentic CLI to Studio](#demo-5--the-dev-flow-figma-to-agentic-cli-to-studio)

---

---

## Demo 1 — Studio + Visual Editor Walkthrough

---

### SCENE 1 — Set the stage (talking to camera, ~20 seconds)

> "As a marketer, I spend a lot of time in Contentstack's Visual Editor — updating copy, swapping images, keeping the site fresh. But the moment I needed to change how a section *looked* — the layout, the animation, a button color — I had to raise a ticket and wait on a developer. Today I want to show you that that's no longer the case."

---

### SCENE 2 — Open the Campaign page in Visual Editor (~30 seconds)

*Navigate to the Ultralight Black Hole Tote campaign page in Visual Editor*

> "So I'm in the Visual Editor right now, working on our latest campaign page for the Ultralight Black Hole Tote bag. This is where I do most of my authoring work — editing headlines, updating product copy, that kind of thing."

*Click into the hero headline, update it — for example change it to something like "Built for the Trail. Made for the Journey."*

> "I'll update this headline — something that speaks more to the adventure angle we're pushing this season."

*Also update the subtitle or CTA text*

> "And I'll tweak the subtitle here to match the new messaging."

---

### SCENE 3 — Spot the visual problem, pivot to Studio (~20 seconds)

*Look at the hero section, pause*

> "Now — the content looks great, but I'm looking at this hero and I feel like it needs more *energy*. The image is just sitting there, static. For a campaign page this should feel dynamic, it should stop you in your tracks. Normally this is exactly the kind of thing I'd be asking a developer to build out."

*Pause for effect*

> "But now I don't have to."

---

### SCENE 4 — Enter Studio, select the SpotlightHero (~15 seconds)

*Switch to Studio view / click into the SpotlightHero component*

> "I'm going to jump into Studio — Contentstack's visual component builder — and select the hero section directly on the page."

*Component gets selected, properties panel opens on the right*

> "And here's what's changed. I've got a full set of controls built right into this panel — no code, no developer, no ticket."

---

### SCENE 5 — Walk through the properties, make changes (~90 seconds)

**Layout dropdown**
> "First — layout. Right now the image is on the left. Let me flip it — image right — just to see how it sits."

*Change layout to `image-right`*

**Theme dropdown**
> "The theme is set to dark which works well for this outdoor aesthetic — I'll keep that."

**Eyebrow label**
> "I can add an eyebrow label above the headline — something like 'New Arrival' — to give it that premium editorial feel."

*Enable show eyebrow, type "New Arrival"*

**Badge**
> "And here's a nice one — I can drop a badge directly onto the image. I'll put 'Best Seller' on there."

*Type "Best Seller" in badge field*

**CTA Color**
> "The CTA button — instead of the default cyan, let me pick something from the brand token palette. I'll go with Primary — Deep Teal — which keeps it on-brand."

*Select `#004D6E` from the dropdown*

**Image Animation — the hero moment**
> "Now — this is what I really wanted to show. The image animation. Right now it's set to none. Let me open this dropdown."

*Open the Image Animation dropdown*

> "I've got shimmer, Ken Burns, pulse, float, glow. Let me try Ken Burns first — that's a slow zoom and pan, very cinematic."

*Select `kenburns`, pause and watch it animate*

> "See that? The image starts moving — that slow zoom draws your eye straight in. No code. I just picked it from a list."

*Switch to `float`*

> "Or if I want something a little more playful — float — the image gently bobs. Great for a lifestyle product like this."

**Urgency text**
> "And I can even drop in urgency text — 'Limited stock. Order by Friday for guaranteed delivery.' — this is the kind of thing that drives conversions and I can add it myself, right here."

*Type urgency text*

---

### SCENE 6 — Save and return to Visual Editor (~20 seconds)

*Save / publish the composition*

> "I'm happy with this. I'll save the composition."

*Switch back to Visual Editor*

> "Back in Visual Editor — and there it is. My content updates from earlier, the new headline, the new messaging — combined with the visual changes I just made in Studio. The Ken Burns animation is running, the badge is on the image, the CTA is in brand color."

*Scroll or gesture at the page*

> "This is one page, one session, zero developer involvement."

---

### SCENE 7 — Close to camera (~20 seconds)

> "That's the shift that Studio makes possible. Marketers get real control — not just over words and images, but over how a page *feels*. The animations, the layout, the visual hierarchy. And developers get their time back because they're not fielding requests for things like this anymore."

*Pause*

> "That's Contentstack Studio. Built for the people who own the customer experience."

---

**Total estimated runtime: ~3.5 – 4 minutes**

---

### Quick Reference — Changes to make on camera

| Property | Change to |
|---|---|
| Headline | "Built for the Trail. Made for the Journey." |
| Layout | image-right |
| Show Eyebrow | on |
| Eyebrow Label | New Arrival |
| Badge Text | Best Seller |
| CTA Color | Primary — Deep Teal |
| Image Animation | kenburns → then float |
| Urgency Text | "Limited stock. Order by Friday." |

---

---

## Demo 2 — The Marketer Zone (Original)

---

### Setup (before recording)
- Collections page published with an **Editorial Banner** already in the marketer zone
- Studio Visual Builder open, ready to navigate to the Collections composition
- Have 3–4 carousel images ready to upload

---

**[Show the published Collections page in the browser]**

> "This is our Collections page. The header, the hero section up top, and the product grid below — all of this is code. The dev team built it, they own it, it deploys with the app."

> "But right here in the middle — this editorial banner — this is different."

*[Scroll to pause on the Editorial Banner]*

> "A developer defined a zone on this page. One line of code. They said: 'Marketing, this space is yours.' The component rendering here, the content inside it — none of that is in the codebase. It lives in Studio."

---

**[Switch to Studio — open the Collections composition in Visual Builder]**

> "So let's say it's campaign season. Marketing wants to swap this editorial banner out for a carousel — five new campaign images, each with its own CTA. Normally that's a ticket, a branch, a PR, a review, a deployment."

> "Not here."

*[Click on the Editorial Banner component in the canvas]*

> "I'm going to select this component and delete it."

*[Delete the Editorial Banner]*

> "And now I'll drop in a Banner Carousel from the component panel."

*[Drag in Banner Carousel]*

> "Upload the campaign images — Image 1, Image 2, Image 3..."

*[Upload 3 images, add CTA text and link to one or two]*

> "Set the layout — 2.5 images visible so visitors can see there's more to scroll through..."

*[Set visibleSlides to 2.5, set height to Tall]*

> "Add a CTA on each image that matters. Done."

---

**[Hit Publish / Save in Studio]**

> "No developer. No code. No deployment. I just publish from Studio."

---

**[Switch back to the published Collections page and refresh]**

> "And here it is — live. The hero section is still exactly as the dev team built it. The product grid below is still exactly as the dev team built it. Nothing they wrote was touched."

> "But this zone in the middle? Marketing owns it. They can come back next week and put a Promo Banner here. The week after, a newsletter signup. Seasonal campaign? Swap it in five minutes."

*[Scroll the page slowly to show the full layout]*

> "This is the model. Developers build the page structure and the component library. They expose zones where content velocity matters. Marketing steps in and drives those zones — independently, on their own schedule, without opening a single pull request."

> "The brand stays consistent because the components are pre-built and pre-approved. The page stays stable because the zones are bounded. And marketing moves as fast as the business needs them to."

---

**[End on the Studio panel showing the component library]**

> "Every component you see in this panel was registered by a developer once. Now it's available to every marketer, on every page, forever."

---

*[Cut]*

---

### Key points to hit (in case you ad-lib)
- The **py-8 wrapper** means the zone always has breathing room above/below regardless of what's dropped in
- The carousel arrows are clickable — if Studio intercepts the first click (selecting the component), just click once to select, then interact
- The marketer never touches the hero or product grid — only the bounded zone between them
- The story is **developer empowers marketer** — not "look at this fancy component"

---

---

## Demo 2 — The Marketer Zone (Revised Intro)

*Revised opening section only. Rest of demo continues from here.*

---

**[Show the published Collections page in the browser]**

*"This is our Collections page — and it's almost entirely code-driven. The header, the hero section, the product grid — all of it built and deployed by the dev team. Clean, consistent, in version control."*

---

**[Scroll slowly through the page]**

*"Now, every time a marketer wanted to update something here — a seasonal banner, a promo strip, a campaign swap — they'd raise a ticket. Dev picks it up, makes the change, opens a PR, deploys. Just to move a banner. That's the reality on most pages like this."*

---

**[Scroll to the Marketer Zone section]**

*"This is where Contentstack Studio changes that. You can expose just this one section to your marketing team — a dedicated zone they fully own. The rest of the page? Untouched. The dev-built layout stays exactly as it is.*

*But here, within their zone, marketers can come in whenever they want, update whatever they want — drop in a carousel, run a campaign, change a promo — all within brand governance, no dev involvement, no tickets, no waiting."*

---

**[Open Contentstack Studio]**

*"Let me show you. Right now this zone has an editorial banner. I'm going to walk into Studio as a marketer and swap it out for an image carousel — live, in minutes."*

---

*(rest of demo continues)*

---

---

## Demo 2 — The Marketer Zone (Full Version 1)

---

### PART 1 — The Published Page

**[Open browser, show the live Collections page]**

*"This is our Collections page — and it's almost entirely code-driven. The header, the hero section, the product grid — all of it built and deployed by the dev team. Clean, consistent, in version control."*

**[Scroll slowly through the page — header → hero → marketer zone → product grid]**

*"Now, every time a marketer wanted to update something here — a seasonal banner, a promo strip, a campaign swap — they'd raise a ticket. Dev picks it up, makes the change, opens a PR, deploys. Just to move a banner. That's the reality on most pages like this."*

**[Scroll back up and pause on the section between the hero and the product grid]**

*"This is where Contentstack Studio changes that. You can expose just this one section to your marketing team — a dedicated zone they fully own. The rest of the page? Untouched. The dev-built layout stays exactly as it is.*

*But here, within their zone, marketers can come in whenever they want, update whatever they want — drop in a carousel, run a campaign, change a promo — all within brand governance, no dev involvement, no tickets, no waiting."*

---

### PART 2 — Into Studio

**[Switch to Contentstack Studio — navigate to the Collections page composition]**

*"Let me show you what that looks like from the marketer's side. I'm in Contentstack Studio now — this is the marketer's workspace."*

**[Point to the canvas showing the current editorial banner in the zone]**

*"Right now this zone has an editorial banner — some copy and a call to action. This is what's live on the page. The marketer owns this. They can come in here any time and change it without touching anything else on the page."*

**[Pause briefly on the canvas]**

*"What I'm going to do now is swap this out for an image carousel — the kind of thing a marketing team would do heading into a new season or campaign."*

---

### PART 3 — Making the Edit

**[Click on the editorial banner component to select it, then delete it]**

*"I'll remove the existing banner first."*

**[Add a new BannerCarousel component to the zone]**

*"Now I'll drop in the carousel component — this has already been built and registered by the dev team, so it's ready to use. The marketer doesn't need to know how it works under the hood, they just configure it."*

**[In the component panel, start filling in the fields]**

*"I'll add my images — let's say we've got a few campaign shots ready to go."*

**[Upload or select images for Image 1, Image 2, Image 3]**

*"Each image gets its own optional CTA button — so I can link directly to a product or a collection page."*

**[Set CTA text and link for one or two images]**

*"I'll set the visible slides to show two and a half — so there's a natural peek into the next image, drawing people to scroll."*

**[Adjust visible slides, maybe toggle autoplay on]**

*"And I'll turn on autoplay so it cycles on its own. All of this — the marketer controls it, directly, in real time."*

---

### PART 4 — Preview and Publish

**[Point to the live canvas preview updating as fields are filled]**

*"Notice the canvas is updating as I make changes — what you see here is exactly what will go live. No guesswork."*

**[Highlight that the hero above and product grid below are untouched]**

*"And the rest of the page — the hero, the product grid — completely untouched. The marketer can't accidentally break the layout. Their zone is sandboxed."*

**[Click Publish]**

*"When they're happy, they hit publish. That's it. No ticket. No PR. No deployment. Live in seconds."*

---

### PART 5 — Back to the Published Page

**[Switch back to the browser and refresh the Collections page]**

*"Let's go back to the published page."*

**[Page loads — carousel is now visible in the marketer zone]**

*"And there it is. The carousel is live. The header hasn't changed. The hero hasn't changed. The product grid hasn't changed. Only the marketer's zone updated — exactly as intended."*

**[Scroll through slowly]**

*"This is the model. Developers build and own the structure. Marketers own their zone — with the freedom to move fast and the guardrails to stay on brand. No back-and-forth, no bottlenecks, no waiting on anyone."*

---

### CLOSING

*"That's the Marketer Zone — a simple but powerful idea. Give your marketing team the autonomy they need, without giving up the control your dev team requires. That's what Contentstack Studio enables."*

---

**[End recording]**

---

Tips for recording:
- Keep Studio side panel open while on the canvas so field changes are visible
- Zoom in on the marketer zone area when showing before/after
- Brief pause after "no tickets, no waiting" — let it land before moving on

---

---

## Demo 2 — The Marketer Zone (Full Version 2 — Final)

---

### PART 1 — The Published Page

**[Open browser, show the live Collections page]**

*"This is our Collections page — and it's almost entirely code-driven. The header, the hero section, the product grid — all of it built and deployed by the dev team. Clean, consistent, in version control."*

**[Scroll slowly through the page — header → hero → marketer zone → product grid]**

*"Now, every time a marketer wanted to update something here — a seasonal banner, a promo strip, a campaign swap — they'd raise a ticket. Dev picks it up, makes the change, opens a PR, deploys. Just to move a banner. That's the reality on most pages like this."*

**[Scroll back up and pause on the section between the hero and the product grid]**

*"This is where Contentstack Studio changes that. You can expose just this one section to your marketing team — a dedicated zone they fully own. The rest of the page? Untouched. The dev-built layout stays exactly as it is.*

*But this zone in the middle? Marketing owns it. They can come back next week and put a Promo Banner here. The week after, a newsletter signup. Seasonal campaign? Swap it in five minutes.*

*All within brand governance, no dev involvement, no tickets, no waiting."*

---

### PART 2 — Into Studio

**[Switch to Contentstack Studio — navigate to the Collections page composition]**

*"Let me show you what that looks like from the marketer's side. I'm in Contentstack Studio now — this is the marketer's workspace."*

**[Point to the canvas showing the current editorial banner in the zone]**

*"Right now this zone has an editorial banner — some copy and a call to action. This is what's live on the page. The marketer owns this. They can come in here any time and change it without touching anything else on the page."*

**[Pause briefly on the canvas]**

*"What I'm going to do now is swap this out for an image carousel — the kind of thing a marketing team would do heading into a new season or campaign."*

---

### PART 3 — Making the Edit

**[Click on the editorial banner component to select it, then delete it]**

*"I'll remove the existing banner first."*

**[Open the component panel to add a new component]**

*"Every component you see in this panel was registered by a developer once. Now it's available to every marketer, on every page, forever."*

**[Add a new BannerCarousel component to the zone]**

*"I'll drop in the carousel — it's already built and registered by the dev team, ready to use. The marketer doesn't need to know how it works under the hood, they just configure it."*

**[In the component panel, start filling in the fields]**

*"I'll add my images — a few campaign shots ready to go."*

**[Upload or select images for Image 1, Image 2, Image 3]**

*"Each image gets its own optional CTA button — so I can link directly to a product or a collection page."*

**[Set CTA text and link for one or two images]**

*"I'll set the visible slides to show two and a half — natural peek into the next image. And autoplay on, so it cycles on its own."*

---

### PART 4 — Preview and Publish

**[Point to the live canvas preview updating as fields are filled]**

*"The canvas updates as I make changes — what you see here is exactly what goes live. No guesswork."*

**[Highlight that the hero above and product grid below are untouched]**

*"And the rest of the page — the hero, the product grid — completely untouched. The marketer can't accidentally break the layout. Their zone is sandboxed."*

**[Click Publish]**

*"When they're happy, they hit publish. No ticket. No PR. No deployment. Live in seconds."*

---

### PART 5 — Back to the Published Page

**[Switch back to the browser and refresh the Collections page]**

*"Back to the published page."*

**[Page loads — carousel is now visible in the marketer zone]**

*"There it is. The carousel is live. The header hasn't changed. The hero hasn't changed. The product grid hasn't changed. Only the marketer's zone updated — exactly as intended."*

---

### CLOSING

**[Scroll slowly through the full page one final time]**

*"This is the model. Developers build the page structure and the component library. They expose zones where content velocity matters. Marketing steps in and drives those zones — independently, on their own schedule, without opening a single pull request.*

*The brand stays consistent because the components are pre-built and pre-approved. The page stays stable because the zones are bounded. And marketing moves as fast as the business needs them to."*

---

**[End recording]**

---

Tips for recording:
- Keep the Studio side panel visible while on the canvas so field changes show in real time
- Zoom into the marketer zone when showing before/after
- Brief pause after *"without opening a single pull request"* — let it land

---

---

## Demo 3 — The Living Template (Original)

---

### PART 1 — The Problem with Traditional Product Pages

**[Show the Collections page with multiple bag products in the grid]**

*"Every product you see here is a separate entry in Contentstack — different bag, different title, description, price, images. That's 10 products, 10 entries.*

*Traditionally, building a dedicated page for each one means a developer writes a template, hardcodes the layout, and you repeat that process whenever you launch a new product. It doesn't scale. And every layout change requires a code push."*

---

### PART 2 — The Linked Composition Approach

**[Open Contentstack Studio, navigate to the composition linked to the bags content type]**

*"What we've done instead is link a single composition to the entire Bags content type.*

*One template. Every bag entry automatically renders through it. Launch a new product tomorrow — it inherits this page instantly. No dev work, no new template."*

**[Point to the content type selector or the linked entry in Studio]**

*"And the key thing here — this isn't a generic layout with hardcoded copy. Every field in this composition is wired to live CMS data."*

---

### PART 3 — Building the Layout

**[Show the canvas — start with an empty or partially built composition]**

*"Let me walk you through how this was assembled. The designer or developer opens Studio and starts with a blank canvas. From the component panel on the right — all pre-built, pre-approved components — I drag in the Spotlight Hero."*

**[Drag SpotlightHero onto the canvas]**

*"It lands with its default placeholder values. Now I bind it to the content."*

---

### PART 4 — Data Binding

**[Click on the Title field in the Spotlight Hero props panel — show the binding UI]**

*"I click on the Title field. Instead of typing a value, I bind it — I select the content source, choose the Bags entry, and map it to the `title` field."*

**[Show the binding completing — the component now shows the actual bag name]**

*"The canvas immediately reflects the live content. This is the actual product name from the CMS."*

**[Repeat quickly for Image, Price, Description]**

*"Same for the product image — bound to `main_product_image`. Price — bound to `price`. Short description — bound to `short_description`.*

*None of this is hardcoded. If the product team updates the price in the CMS, it flows through here automatically. No republish needed from the design side."*

**[Add a StorySection below and bind description]**

*"I'll drop in a Story Section — bind the body copy to the `long_description` field. The detailed product narrative, always in sync with what the content team maintains."*

---

### PART 5 — Design Tokens and Guardrails

**[Click on the Spotlight Hero to select it, then switch to the Design tab]**

*"Now here's something most visual builders don't give you — the Design tab.*

*This is where developers set guardrails on what marketers can and can't do with the visual styling."*

**[Show the color or spacing field with options]**

*"Look at this background color field. As the developer registering this component, I have three modes I can set.*

*First — arbitrary. The marketer can type any hex value they want. Full freedom, no guardrails.*

*Second — design tokens only. The marketer sees a curated picker of brand-approved values — Primary Teal, Accent Teal, Neutral 900. They can't go outside the palette. Brand consistency is enforced at the tool level, not by policy.*

*Third — bind to a CMS field. The color comes directly from content. Useful if different product categories have different brand colors."*

**[Toggle between the modes on screen]**

*"This is the governance layer. Developers set it once per component. Marketers work within it — and they never see the underlying complexity. They just see 'choose a color' with the right options."*

---

### PART 6 — One Template, Many Products

**[Publish the composition]**

*"I publish this once."*

**[Navigate to one bag product page on the live site]**

*"This is the live page for the first bag."*

**[Navigate to a different bag product page]**

*"This is a completely different bag entry — different name, different image, different price. Same template, different data. Zero additional work."*

**[Scroll through a few product pages quickly]**

*"Every product in the catalog now has a fully designed, brand-consistent product page. Built once. Works for everything. And when the marketing team wants to restructure the layout — add a testimonials section, swap the component order, change the CTA — they do it here in Studio. It updates across every product page simultaneously."*

---

### CLOSING

*"This is what content velocity at scale looks like. One composition, linked to a content type, driven by live data, governed by design tokens. Developers set the structure and the guardrails. Content teams own the data. And marketing can reshape the layout without touching a line of code.*

*That's not just a better workflow. That's a fundamentally different relationship between your teams."*

---

**[End recording]**

---

Tips for recording:
- Pre-configure the data bindings before recording so you can show them quickly without stumbling through UI
- When showing design token guardrails, zoom into the Design tab so the options are clearly readable
- The "navigate between bag entries, same template" moment is the visual payoff — pause there

---

---

## Demo 3 — The Living Template (Revised — Final)

---

### PART 1 — The Real Problem: Every Layout Change Goes Through Dev

> "Every bag and gear product in our store lives as a separate entry in Contentstack. And right now, if the design team wants to change how a product page looks — maybe move the image to the right, add a stats bar, change the layout of the description — that request goes into a ticket. A developer picks it up, updates the template in code, pushes a build, and deploys. Days pass. The designer still doesn't have what they wanted.
>
> That's not a workflow problem. That's an ownership problem. The people who know what the page should look like have no way to touch it.
>
> Studio changes that. Let me show you."

---

### PART 2 — What a Linked Composition Is

> "I've created a composition here and linked it to the Bags & Gears content type. What that means is: every single product entry in that content type will render through this one visual template. But here's the thing — this template isn't code. It's a canvas. I'm going to build it right here, with drag and drop."

---

### PART 3 — Building the Template Visually

> "Let me pull in a Spotlight Hero. I'll drop it at the top — that becomes the hero for every bag product page. Below it, I'll add a Stats Bar, then a Story Section for the description.
>
> No code. No component props hardcoded. I'm composing the structure of the page the same way you'd arrange slides in a deck."

---

### PART 4 — Binding CMS Fields to Components

> "Now here's where it connects to real data. I'll click into the Spotlight Hero — I want the headline to come from the product's title field in Contentstack. I open the binding panel, find the `title` field, and connect it. Same for the image — I bind that to the `featuredImage` field. Price goes to the Stats Bar.
>
> Now every product entry automatically flows into this layout. Launch a new bag tomorrow, fill in the CMS fields — the page is already designed. No dev involvement. No ticket. No wait."

---

### PART 5 — Design Token Guardrails

> "Let's go to the Design tab. See this color field? Right now it's set to 'arbitrary' — anyone can type any hex value. That's a problem in a real brand environment.
>
> I'll switch it to 'Design Tokens Only.' Now the only values available are from our approved brand palette — forest green, slate, sand, off-white. The marketer can still make choices. They just can't make off-brand ones.
>
> Or I can go one step further — bind the color directly to a CMS field. So the product's own brand color, stored in Contentstack, controls the component automatically. The design system and the content system are the same system."

---

### PART 6 — The Payoff

> "So what we just did: we visually designed a product page template, wired it to live CMS data, put guardrails on the design so brand stays consistent — and no one opened a code editor. The developer doesn't get a ticket for every layout tweak. The designer doesn't wait three days to see their idea on screen.
>
> That's the living template. The layout is owned by the team that understands it. The data is owned by the CMS. Studio is just where they meet."

---

---

## Demo 4 — Design to Live: The Figma Flow

### Figma Plugin → Studio Canvas → Data Mapping → Publish

---

### PART 1 — The Handoff Problem

> "Here's a scenario every team knows. The designer drops a new section in Figma — a promo banner, a feature grid, something fresh. The developer looks at it, estimates two days, creates a ticket, builds the component, merges, deploys. By the time it's live, the campaign it was built for is already half over.
>
> What if the design could go straight from Figma to the page — without that build cycle?"

---

### PART 2 — The Designer's Side: Studio Plugin in Figma

> "In Figma, the designer has built out this new section — a full promo banner with a headline, subtext, background image, and a CTA. It looks great. Normally this is where the handoff starts and the wait begins.
>
> But they've got the Contentstack Studio plugin installed. They select the frame, open the plugin, and hit Generate. The plugin converts this Figma frame into a Studio-compatible component — layout, typography, spacing, all mapped across. It puts a copy token on the clipboard."

---

### PART 3 — Into Studio: Paste onto the Canvas

> "Now I'm in Studio, on the page I'm building. I paste. The design lands on the canvas — exactly as it was in Figma. Same proportions, same hierarchy, same visual structure.
>
> No developer built this component. No code was written. The design is just... here."

---

### PART 4 — Making It Real: Editing Content on Top

> "Now I can work on top of it. I click into the headline — type directly. Update the subtext. Swap the background image for the right one from our asset library. Change the CTA label and link.
>
> This is still a marketer's workflow. No code panel, no JSON, just clicking on the thing I want to change and changing it."

---

### PART 5 — Mapping to CMS Fields

> "But let's say this isn't a one-off. This promo banner is going to show different content for different campaigns. I can open the binding panel and map the headline to a CMS field — say, the campaign `title` field. Map the image to `heroImage`. Map the CTA to `ctaLabel` and `ctaLink`.
>
> Now this layout, which started as a Figma frame this morning, is a live data-driven component pulling from Contentstack. Every campaign entry gets this design automatically."

---

### PART 6 — Publish

> "I hit Publish. The page is live. The designer's vision is on the site.
>
> The developer never got a ticket. The component didn't go through a build pipeline. The design went from Figma to production in the time it used to take just to write the Jira description.
>
> That's the Figma flow."

---

---

## Demo 5 — The Dev Flow: Figma to Agentic CLI to Studio

### Interactive Components, Code-Generated, Auto-Registered

---

### PART 1 — When Design Needs Code

> "The Figma flow we just saw works perfectly for static layouts — banners, hero sections, content blocks. But what happens when the design has interaction in it? An image carousel. A tabbed section. An animated counter. Something that needs JavaScript.
>
> You can't paste that onto a canvas. Someone has to build it.
>
> But here's the thing — that 'someone' doesn't have to start from scratch."

---

### PART 2 — Still Starts in Figma

> "Same starting point. Designer has built out a product showcase in Figma — multiple product cards, meant to scroll horizontally. Interactive. The Studio plugin is open. They click Generate.
>
> This time, alongside the canvas copy token, they get something else: a CLI command. One line. It carries the full design context — layout, structure, component intent — packed into it."

---

### PART 3 — Developer Pastes the CLI Command

> "The developer gets that command, opens their terminal at the project root, and pastes it in.
>
> Studio's agentic CLI starts up. And before it writes a single line of code, it asks:
>
> *'I've received the design from Figma. Any additional context before I start? For example: behaviour preferences, interaction style, or constraints.'*
>
> The developer types: *'Make it a carousel. Should support autoplay and show 2.5 items at a time with peek.'*
>
> And that's it. They hit enter."

---

### PART 4 — The CLI Understands the Codebase

> "The CLI doesn't generate generic boilerplate. It reads the project. It knows this codebase is Next.js. It sees Tailwind is the styling system. It looks at existing components — how they're structured, how props are named, how they're exported.
>
> And then it generates a component that fits. Not a foreign file dropped in — something that looks like a developer on this team wrote it. Naming conventions matched. Styles matched. Pattern matched."

---

### PART 5 — Auto-Registration with Studio

> "Here's the part that closes the loop. The CLI doesn't just generate the component file. It also updates the Studio component registry — automatically. The new carousel is registered with its props: `visibleSlides`, `autoPlay`, `autoPlayInterval`, image slots, CTA fields.
>
> The developer doesn't write a single line of registration code. The CLI handles it."

---

### PART 6 — Marketers Get the Component Immediately

> "Now I go back to Studio. I open the component panel. The carousel is there — already registered, already available.
>
> A marketer building a campaign page drags it onto the canvas. They fill in the images, set the CTA text, toggle autoplay on. They publish.
>
> The developer built the component once. From a Figma frame. In the time it used to take to read the design spec. And from here on, the marketing team owns it completely — no dev involvement needed for every campaign."

---

### PART 7 — The Full Picture

> "So the two flows together: static design? Paste straight from Figma to Studio. Interactive design? One CLI command, one prompt, and the component is built, registered, and live for the business team to use.
>
> Figma to production — with or without a developer in the loop, depending on what the design actually needs."

---
