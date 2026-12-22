# Loggi

Static Astro landing page for the [Loggi Figma frame](https://www.figma.com/design/QbopLepz1tgKOpjK0vfPlF/Loggi-landing-page?node-id=2-2). GSAP animates the hero waveform, draws the waitlist squiggle, and lifts the footer as you approach the bottom of the page. Lenis smooths wheel, trackpad, and anchor scrolling on devices with a fine pointer. Touch scrolling stays native. With JavaScript disabled, the SVGs and footer remain visible and CSS handles anchor scrolling.

## Local development

Use Node.js 22.23.4 or later and npm. Run `npm ci` to install the locked dependencies.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Astro development server |
| `npm run check` | Check TypeScript and Astro templates |
| `npm run build` | Generate the static site in `dist/` |
| `npm run preview` | Serve the production build locally |

## Design

The 1280 × 2600 frame uses a 1072px content area, a 56px hero gap, and 24px between feature cards. The hero stacks below 960px and the cards stack below 768px. The highlights scroll continuously and wrap into a static list when reduced motion is enabled.

The Tailwind theme in `src/styles/global.css` defines the palette, spacing, radii, and type scale. Lokeya and Lokeya Alternate provide the display lettering. Outfit and DM Sans load locally from Fontsource. The original Figma vectors live in `src/assets/`.

The light and dark grain tiles in `src/assets/` come from [OpenBoard](https://igorsyrbu.github.io/openboard/) under the [MIT license](public/licenses/openboard.txt). Adjust `--grain-size` and `--grain-opacity` in `src/styles/global.css` to change their 270px repeat and 20% opacity.

The page in `src/pages/index.astro` composes the sections in frame order. The shared brand, container, meal preview, and signup controls live in `src/components/ui/`. The CSS hover effect in `ActionButton.astro` follows the [Nani Tabs](https://nanitabs.com/) Shop Collection button. The animations and smooth scrolling respect reduced-motion preferences.

## Before publishing

- Both email fields are UI previews. The buttons are disabled and the site does not store or submit addresses. Connect the shared `Signup.astro` component to a waitlist service when signups open.
- The two Lokeya WOFF2 files were converted from locally installed fonts. Confirm that the license covers web embedding and distribution before publishing.
