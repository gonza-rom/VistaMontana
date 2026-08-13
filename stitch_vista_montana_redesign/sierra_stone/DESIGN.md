---
name: Sierra & Stone
colors:
  surface: '#fdf9f0'
  surface-dim: '#dddad1'
  surface-bright: '#fdf9f0'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3ea'
  surface-container: '#f1eee5'
  surface-container-high: '#ece8df'
  surface-container-highest: '#e6e2d9'
  on-surface: '#1c1c16'
  on-surface-variant: '#434844'
  inverse-surface: '#31302b'
  inverse-on-surface: '#f4f0e7'
  outline: '#737874'
  outline-variant: '#c3c8c2'
  surface-tint: '#526258'
  primary: '#112018'
  on-primary: '#ffffff'
  primary-container: '#26352c'
  on-primary-container: '#8d9e92'
  inverse-primary: '#b9cbbe'
  secondary: '#7a5826'
  on-secondary: '#ffffff'
  secondary-container: '#fecf93'
  on-secondary-container: '#795725'
  tertiary: '#191e1b'
  on-tertiary: '#ffffff'
  tertiary-container: '#2e3330'
  on-tertiary-container: '#969b96'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d5e7da'
  primary-fixed-dim: '#b9cbbe'
  on-primary-fixed: '#101f16'
  on-primary-fixed-variant: '#3b4a41'
  secondary-fixed: '#ffddb4'
  secondary-fixed-dim: '#ecbf83'
  on-secondary-fixed: '#291800'
  on-secondary-fixed-variant: '#604111'
  tertiary-fixed: '#dfe4de'
  tertiary-fixed-dim: '#c3c8c3'
  on-tertiary-fixed: '#181d1a'
  on-tertiary-fixed-variant: '#434844'
  background: '#fdf9f0'
  on-background: '#1c1c16'
  surface-variant: '#e6e2d9'
  warm-beige: '#F5F1E8'
  deep-forest: '#26352C'
  earth-gold: '#C49A62'
  greenish-black: '#151A17'
  pure-white: '#FFFFFF'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.01em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: 0em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 32px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 28px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.1em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 32px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 128px
---

## Brand & Style

The design system evolves into a **Premium Rustic** aesthetic, moving away from standard corporate modernism toward a more curated, editorial feel. The brand personality is rooted in "Mountain Luxury"—a sophisticated blend of raw natural textures and high-end refinement. It targets a discerning audience that seeks sanctuary and architectural beauty.

The visual style combines **Minimalism** with **Tactile** warmth. By utilizing a "Warm Beige" foundation instead of clinical whites, the UI evokes a sense of aged parchment, stone, and natural linen. The experience should feel quiet, expensive, and intentional, using generous whitespace to mimic the vastness of the Catamarca landscape.

## Colors

The color palette is grounded in the organic tones of the sierra. 

- **Primary (Deep Forest Green):** The anchor of the system. Used for text, primary navigation, and high-impact UI elements to provide weight and contrast.
- **Secondary (Earth Gold):** An accent color used for secondary actions, interactive highlights, and decorative elements. It adds a sun-drenched, premium warmth to the cool green.
- **Surface (Warm Beige):** The dominant background color. It provides a softer, more inviting canvas than pure white, enhancing the "rustic" narrative.
- **Surface-Container (Greenish Black):** Reserved for high-contrast sections, footers, or immersive dark-mode containers where a "lithic" or "obsidian" feel is desired.
- **On-Primary (Pure White):** Ensures maximum legibility on deep backgrounds.

## Typography

This design system employs a high-contrast typographic pairing to balance heritage and modernity.

**Playfair Display** is used for all display and headline levels. Its elegant serifs and varying stroke weights provide an editorial, luxury-magazine feel. Headlines should be set with slightly tighter tracking to maintain a cohesive visual block.

**Inter** handles all functional text. It is chosen for its neutral, highly legible characteristics, providing a clean counterpoint to the decorative nature of the serif headlines. Body text utilizes a generous line height (approx. 1.7x) to ensure a relaxed, breathable reading experience. Labels use Inter in semi-bold with increased tracking for a modern, architectural feel.

## Layout & Spacing

The layout philosophy is based on a **Fixed Grid** for desktop and a **Fluid Grid** for mobile, emphasizing "breathing room" above all else.

- **Grid Model:** 12-column grid on desktop with wide 32px gutters to prevent content crowding.
- **Whitespace:** Vertical rhythm is extremely loose. Section gaps of 128px are standard to reinforce the feeling of tranquility and exclusivity.
- **Alignment:** Content is often center-aligned or utilizes asymmetrical offsets to create a more dynamic, bespoke editorial appearance. 
- **Responsive Reflow:** On mobile, margins tighten to 20px, and section gaps reduce to 64px, but the commitment to whitespace remains a priority.

## Elevation & Depth

Depth is conveyed through **Ambient Shadows** and **Tonal Layering**, avoiding harsh borders or heavy gradients.

1.  **The Shadow Profile:** Shadows are deep but extremely subtle. They use a low-opacity Deep Forest tint (`rgba(38, 53, 44, 0.08)`) rather than pure black. The blur radius should be high (24px-48px) with a soft Y-offset to simulate natural light hitting a surface.
2.  **Surface Tiers:** Hierarchy is established by placing `Pure White` or `Warm Beige` cards atop a slightly darker or textured background.
3.  **Low-Contrast Outlines:** In specific interactive states, a very thin (1px) `Earth Gold` or `Deep Forest` border (at 10-15% opacity) can be used to define boundaries without adding visual clutter.

## Shapes

The shape language is defined by **Rounded** corners (12px to 16px). This level of curvature is high enough to feel soft and organic—mimicking smoothed river stones—but structural enough to feel premium. 

Large-scale containers, such as hero images and main content cards, should lean toward the higher end of the spectrum (16px), while smaller interactive elements like buttons and input fields use 8px to 12px to maintain a precise, crafted look.

## Components

### Buttons
- **Primary:** Rectangular with 12px rounded corners. `Deep Forest` fill with `Pure White` text. No shadows; the depth comes from the color weight.
- **Secondary:** `Earth Gold` text with a 1px border at 30% opacity. 
- **Ghost:** Serif text (Playfair) with a thin 1px underline that expands on hover.

### Cards
- **Minimalist Cards:** No visible borders. Uses the deep ambient shadow and 16px roundedness. Content inside must have generous internal padding (min 32px) and use `Playfair Display` for card titles.

### Input Fields
- **Fields:** `Warm Beige` background with a subtle bottom-only border in `Deep Forest` (1px). 
- **Focus State:** The border transitions to a full 1px outline in `Earth Gold`.

### Iconography
- **Style:** Elegant, thin-stroke icons (1px weight). Icons should be monochromatic `Deep Forest` or `Earth Gold`, never multi-colored.

### Chips & Tags
- Soft `Warm Beige` backgrounds with a slightly darker stroke. Text should be all-caps `Inter` at a small scale (12px) with 0.1em letter spacing.