---
name: Artisanal Hearth
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#43474e'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#74777f'
  outline-variant: '#c4c6cf'
  surface-tint: '#476083'
  primary: '#000613'
  on-primary: '#ffffff'
  primary-container: '#001f3f'
  on-primary-container: '#6f88ad'
  inverse-primary: '#afc8f0'
  secondary: '#595f63'
  on-secondary: '#ffffff'
  secondary-container: '#dbe0e5'
  on-secondary-container: '#5e6368'
  tertiary: '#00070e'
  on-tertiary: '#ffffff'
  tertiary-container: '#152029'
  on-tertiary-container: '#7c8893'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d4e3ff'
  primary-fixed-dim: '#afc8f0'
  on-primary-fixed: '#001c3a'
  on-primary-fixed-variant: '#2f486a'
  secondary-fixed: '#dee3e8'
  secondary-fixed-dim: '#c2c7cc'
  on-secondary-fixed: '#171c20'
  on-secondary-fixed-variant: '#42474c'
  tertiary-fixed: '#d8e4f0'
  tertiary-fixed-dim: '#bcc8d4'
  on-tertiary-fixed: '#111d26'
  on-tertiary-fixed-variant: '#3d4852'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  headline-xl:
    fontFamily: Literata
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Literata
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Literata
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Literata
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  headline-lg-mobile:
    fontFamily: Literata
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  max-width: 1280px
---

## Brand & Style

The brand personality balances the warmth of a traditional hearth with the precision of a high-end, modern culinary establishment. This design system evokes a sense of "professional artisanal"—where the tactile, human element of baking meets the rigorous standards of a luxury boutique. It targets a discerning audience that values heritage, quality, and meticulous presentation.

The visual style is **Minimalist with a Professional/Nautical influence**. It leverages heavy whitespace and a disciplined color palette to create an atmosphere of calm authority. Elements are grounded and purposeful, avoiding unnecessary flourishes to allow the content—be it photography of artisan loaves or detailed recipe instructions—to take center stage. The result is an interface that feels both classic and cutting-edge.

## Colors

The palette is anchored by a deep **Navy Blue (#001F3F)**, representing stability, expertise, and a high-end professional aesthetic. This is paired with a clean **White (#FFFFFF)** for all primary surfaces to ensure maximum clarity and a "sterile yet inviting" bakery feel.

Secondary and tertiary tones are derived from the navy hue to provide soft contrast for UI elements like disabled states, dividers, and subtle background shifts. The primary Navy is used for critical actions, headers, and brand-defining iconography, while the White provides the expansive canvas that characterizes the minimalist approach.

## Typography

This design system utilizes **Literata** for all headline levels. Its bookish, refined serif qualities reinforce the "Artisanal" aspect of the brand, suggesting a history of well-documented craft and storytelling. For body copy and functional labels, **Hanken Grotesk** is employed to provide a contemporary, sharp counterpoint. This sans-serif face ensures high legibility in dense informational contexts, such as ingredient lists or shipping details.

To maintain the high-end feel, large headlines use tighter letter spacing, while small labels use increased letter spacing and uppercase styling to evoke professional signage and luxury packaging.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model within a maximum container width of 1280px, centered on the screen to maintain a structured, editorial feel. We use a 12-column system for desktop and a 4-column system for mobile.

Spacing is generous, favoring "room to breathe" to prevent the interface from feeling cluttered or transactional. Margins on desktop are substantial (64px) to frame the content, while mobile margins compress to 16px to maximize screen real estate. Every spacing decision is a multiple of the 8px base unit, ensuring a rhythmic consistency across all viewports.

## Elevation & Depth

Visual hierarchy is achieved through **low-contrast outlines and tonal layering** rather than heavy shadows. In this design system, surfaces are generally flat. 

Depth is communicated by:
- **Hairline Borders:** Using a 1px stroke of a lightened navy (#B3BFCB) to define card boundaries.
- **Tonal Stepping:** Using the secondary light blue-grey (#E6EBF0) for background sections to distinguish them from the primary white content area.
- **Selective Shadows:** On rare interactive elements (like a primary modal or a hovering "Buy" button), a very soft, diffused shadow with a Navy tint (#001F3F at 8% opacity) is used to suggest a physical lift without breaking the minimalist aesthetic.

## Shapes

The shape language is **Rounded (Level 2)**. This softens the formal Navy/White palette, ensuring the "Hearth" brand remains approachable and friendly. 

- **Standard Components:** (Buttons, Inputs) utilize a 0.5rem (8px) corner radius.
- **Large Containers:** (Cards, Modals) utilize a 1rem (16px) corner radius.
- **Utility Elements:** (Badges, Chips) may utilize the `rounded-xl` setting (1.5rem / 24px) to create a soft, organic feel that contrasts with the structured grid.

## Components

### Buttons
Primary buttons use a solid Navy Blue (#001F3F) background with White text. Secondary buttons use a Navy outline with Navy text. For high-end "ghost" actions, use White backgrounds with no border and Navy text.

### Input Fields
Inputs are defined by a 1px border in a lightened Navy tint. On focus, the border weight remains 1px but shifts to the solid brand Navy. Labels always use the Hanken Grotesk font in a medium weight for clarity.

### Cards
Cards are White with a subtle 1px border. They do not use shadows by default. When cards contain imagery, the image should follow the container's 1rem corner radius at the top.

### Lists & Navigation
Navigation links use Literata for a classic, editorial feel in the header, while utility lists use Hanken Grotesk. Hover states are indicated by a subtle background shift to the secondary light blue-grey (#E6EBF0).

### Chips & Badges
Chips are used for category tags (e.g., "Sourdough," "Gluten-Free"). They use a light Navy tint background with Navy text, maintaining the Level 3 (Pill-shaped) roundedness for a distinct organic look.