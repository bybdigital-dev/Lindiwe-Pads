# Lindiwe Sanitary Pads - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from mission-driven e-commerce brands like Warby Parker (social impact), Glossier (feminine aesthetic with restraint), and Shopify (clean product presentation). The design celebrates femininity through pink accents while maintaining professional credibility through generous white space and clean typography.

## Core Design Principles
1. **Empowering Elegance**: Pink as power, not stereotype - use strategically for impact
2. **Professional Warmth**: Clean, airy layouts with human-centered content
3. **Community-Focused**: Visual storytelling highlighting real women and impact
4. **Accessible Clarity**: Easy navigation, clear CTAs, readable content hierarchy

## Color Palette

**Primary Brand Colors:**
- Pink Primary: 340 82% 52% (vibrant, empowering pink for CTAs, icons, accents)
- Pink Light: 340 100% 97% (subtle backgrounds, hover states)

**Neutrals:**
- White: Pure white backgrounds for clean, professional feel
- Light Gray: 0 0% 98% (section backgrounds for subtle separation)
- Medium Gray: 0 0% 45% (secondary text)
- Dark Gray: 0 0% 20% (primary text)

**Accent:**
- Gold: 43 48% 58% (sparingly for premium touches - awards, highlights, premium product badges)

**Usage Philosophy**: White/light gray dominate (70%), pink accents strategically (20%), gold sparingly (10%)

## Typography

**Font Family**: Poppins (modern, friendly, professional)
- **Headings**: Poppins, weights 600-700, sizes from text-4xl to text-6xl
- **Body**: Poppins, weight 400-500, text-base to text-lg
- **Accents**: Poppins Semi-bold (600) for stats, CTAs, highlights

**Hierarchy:**
- Hero Headlines: text-5xl md:text-6xl, font-bold
- Section Headlines: text-3xl md:text-4xl, font-semibold
- Subsections: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, leading-relaxed
- Small Text: text-sm (footer, captions)

## Layout System

**Spacing Primitives**: Tailwind units of 4, 8, 12, 16, 20, 24 (p-4, h-8, gap-12, py-16, mb-20, etc.)

**Container Strategy:**
- Full-width sections with inner max-w-7xl px-4 md:px-8 containers
- Content-focused sections: max-w-6xl
- Text content: max-w-4xl for optimal readability
- Forms: max-w-2xl centered

**Vertical Rhythm:**
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: mb-8 md:mb-12 between major elements
- Card padding: p-6 md:p-8

**Grid Systems:**
- Product cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
- Gallery: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4
- Feature sections: grid-cols-1 md:grid-cols-3 gap-12
- Stats: grid-cols-2 md:grid-cols-4 gap-8

## Component Library

**Navigation (Sticky):**
- White background, subtle shadow on scroll
- Pink underline for active states
- Hamburger menu (mobile) with smooth slide-in
- Height: h-20, logo on left, menu items right-aligned

**Buttons:**
- Primary CTA: Pink background, white text, rounded-full, px-8 py-3, hover:shadow-lg
- Secondary: White background, pink border/text, rounded-full, px-8 py-3
- Outline on images: backdrop-blur-sm bg-white/90 border-white
- All buttons: transition-all duration-300, no manual hover states

**Cards:**
- Product Cards: Rounded-2xl, shadow-md, hover:shadow-xl transition, p-6, white background
- Feature Cards: Rounded-xl, p-8, light gray background, pink icon circle at top
- Testimonial Cards: Rounded-xl, p-6, white background, subtle border

**Forms:**
- Input fields: Rounded-lg, border-2 gray, focus:border-pink, p-4, text-base
- Labels: Above inputs, font-medium, mb-2
- Submit buttons: Full-width pink button on mobile, auto width on desktop

**Footer:**
- Dark background (gray-900), white text, py-16
- Multi-column layout: Company info, Quick links, Contact, Social
- Social icons: Pink on hover, circular backgrounds
- WhatsApp: Fixed bottom-right floating button (mobile), pink circular, shadow-lg

## Images

**Hero Section (Home):**
- Large hero image showing diverse women, community empowerment, or product in authentic context
- Image treatment: Subtle overlay (bg-gradient-to-r from-black/40 to-transparent) for text legibility
- Aspect ratio: Full viewport height on desktop (min-h-screen), 60vh on tablet/mobile

**About Us Page:**
- Banner image: Women working together, factory/production scenes showing empowerment
- Stats section: Background pattern or abstract pink gradient

**Brand Story:**
- Section images: Village scenes, township community, city progress - authentic documentary-style photos
- Layout: Alternating text-image sections (image left, then right, then left)

**Products:**
- Product photography: Clean, well-lit on white background, showing packaging clearly
- Lifestyle shots: Products in authentic use contexts (optional secondary images)

**Gallery:**
- Mix of: Team photos, community events, production process, empowerment initiatives, customers
- All images: Rounded corners, pink overlay on hover with opacity transition

## Page-Specific Layouts

**Home Page:**
1. Hero (full viewport): Image background, centered headline + tagline, dual CTAs
2. Mission Statement: Centered text block, max-w-4xl
3. Features: 3-column grid with icon cards
4. Stats: 4-column highlighted numbers (90+ women employed, etc.)
5. Products Preview: Horizontal scroll or 3-card grid with "View All" CTA
6. CTA Section: Pink background, white text, centered

**Products Page:**
- Grid layout with product cards
- Each card: Image, title, short description, "Order Now" button
- Hover: Lift effect (transform scale-105), shadow increase

**Gallery:**
- Masonry or uniform grid
- Lightbox functionality on click
- Pink border appears on hover

**Become a Reseller:**
- Split layout on desktop: Form (left 60%), Benefits sidebar (right 40%)
- Mobile: Stacked, form first
- Benefits: Icon list with pink checkmarks

**Contact:**
- Split: Contact info + map (left), form (right)
- WhatsApp button prominent: Pink, with icon
- Map: Rounded corners, 400px height

## Animations & Interactions

- Minimal, purposeful animations only
- Scroll-triggered fade-ins for sections (on entering viewport)
- Button hover: Subtle scale-105, shadow increase
- Card hover: Transform translateY(-4px), shadow increase
- Navigation: Smooth scroll behavior
- Page transitions: None (instant navigation)

## Responsive Breakpoints
- Mobile: < 768px (single column, stacked layouts)
- Tablet: 768px - 1024px (2-column grids, reduced spacing)
- Desktop: > 1024px (full multi-column layouts, maximum spacing)