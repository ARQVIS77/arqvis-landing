---
name: Atelier Noir
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#383939'
  surface-container-lowest: '#0c0f0e'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2a'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#d5c3b8'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3130'
  outline: '#9d8e83'
  outline-variant: '#50443c'
  surface-tint: '#f2bb91'
  primary: '#f2bb91'
  on-primary: '#492809'
  primary-container: '#c5936b'
  on-primary-container: '#4e2d0d'
  inverse-primary: '#7f5532'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#c8c6c6'
  on-tertiary: '#303030'
  tertiary-container: '#9e9d9d'
  on-tertiary-container: '#353535'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdcc3'
  primary-fixed-dim: '#f2bb91'
  on-primary-fixed: '#2f1500'
  on-primary-fixed-variant: '#643e1d'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e4e2e1'
  tertiary-fixed-dim: '#c8c6c6'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#474747'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 72px
    fontWeight: '300'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-xl:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: 0.02em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.1em
spacing:
  unit: 8px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  max-width: 1440px
---

## Brand & Style
This design system is built for the intersection of high-end architecture and cinematic digital experiences. The brand personality is **exclusive, meticulous, and structural**. It draws heavily from **Minimalism** and **Glassmorphism**, emphasizing the "void" as much as the "form." 

The visual language evokes the feeling of an evening architectural studio: matte surfaces, pinpoint lighting, and the tactile quality of premium materials like bronze and graphite. The UI should feel like a high-fidelity 4K render, using depth and subtle motion to convey a sense of prestige and technical mastery.

## Colors
The palette is rooted in a "Dark Mode First" philosophy to mimic the cinematic quality of luxury architectural photography.
- **Primary (Metallic Bronze):** Used for critical calls to action, active states, and focal points. It represents the "spark of creation" against the dark canvas.
- **Secondary (Matte Carbon):** The foundational surface color. It should be deep and non-reflective, providing a high-contrast base for warm white text.
- **Tertiary (Graphite Gray):** Used for structural elements, borders, and secondary surfaces to create a sense of tiered depth.
- **Neutral (Warm White):** Reserved primarily for typography and iconography to ensure maximum legibility and a crisp, clean finish.

## Typography
The typography strategy mirrors architectural blueprints: bold, geometric headers paired with highly legible, systematic body text. 
- **Headlines:** Montserrat provides a geometric, structured feel. Use light weights (300) for large display text to emphasize elegance, and medium weights for functional headers.
- **Body:** Inter provides a neutral, utilitarian contrast that ensures technical descriptions and project details remain effortless to read.
- **Technical Labels:** JetBrains Mono is utilized for small metadata, dimensions, or navigational labels to inject a "technical drawing" or "drafting" aesthetic into the UI.

## Layout & Spacing
The layout follows a **fixed-grid** philosophy with generous negative space to allow architectural imagery to "breathe."
- **Desktop:** A 12-column grid with a wide 64px margin. Content should be centered with a max-width of 1440px to maintain the cinematic aspect ratio.
- **Mobile:** A 4-column fluid grid with 20px margins. 
- **Rhythm:** All spacing (padding, margins, internal gaps) must be multiples of 8px. Use large vertical gaps (80px–120px) between sections to create a sense of scale and luxury.

## Elevation & Depth
Depth is conveyed through **Glassmorphism** and **Tonal Layering** rather than traditional drop shadows.
- **Base Layer:** Matte Carbon (#1A1A1A).
- **Interactive Layer:** Graphite (#333333) with 1px subtle borders in a slightly lighter gray.
- **Glass Overlays:** For navigation bars and modal cards, use a backdrop blur (20px) with a semi-transparent black fill (opacity 60-70%).
- **Lighting:** Instead of shadows, use "inner glows" on bronze elements and "rim lighting" (1px top border) on containers to simulate an overhead spotlight effect.

## Shapes
In line with ultra-modern architectural trends, this design system utilizes **Sharp (0px)** corners for almost all structural elements (buttons, cards, inputs). This reinforces a sense of precision, structural integrity, and "built" environments. 

The only exception is the use of perfect circles for purely decorative icons or specific toggle states to provide a point of contrast against the rigid grid.

## Components
- **Buttons:** Sharp-edged. Primary buttons feature a solid Metallic Bronze background with black text. Hover states should trigger a subtle radial gradient shimmer, mimicking light hitting brushed metal.
- **Input Fields:** Minimalist under-line style or subtle Graphite outlines. Text should be the JetBrains Mono label style.
- **Cards:** No shadows. Use 1px Graphite borders. Imagery within cards should have a slight "zoom-in" hover effect to enhance the cinematic feel.
- **Chips/Tags:** Use the JetBrains Mono font. Backgrounds should be semi-transparent Graphite with bronze text.
- **Glass Navigation:** A fixed top bar with a heavy backdrop blur and a 1px bottom border in Metallic Bronze (20% opacity).
- **Interactive Bronze Accents:** Any interactive text (links) should transition from Warm White to Metallic Bronze on hover with a 300ms ease-in-out duration.