# NovaGen Renewable Energy — Corporate Website

Static corporate website for **NovaGen Renewable Energy Private Limited**, built with plain HTML5, CSS3 and vanilla JavaScript. No frameworks, build tools or package installs are needed.

**Current status:** Phase 1 (project foundation and asset preparation). The pages are empty shells. Design and content arrive in later phases, one phase at a time and only after approval.

## Folder structure

```
novagen-website/
├── index.html            Home
├── about.html            About Us
├── solutions.html        Solutions
├── technology.html       Technology
├── projects.html         Projects
├── contact.html          Contact (also loads js/contact.js)
├── assets/
│   ├── images/           Photographs extracted from the company presentation
│   ├── icons/            Icons (empty until needed)
│   └── logo/             novagen-logo-full.png, novagen-logo-mark.png
├── css/
│   ├── style.css         Brand variables, reset, typography, shared layout
│   ├── responsive.css    Breakpoint adjustments (mobile-first)
│   └── animations.css    Animations (later phase)
├── js/
│   ├── main.js           Site-wide behaviour
│   ├── navigation.js     Header/menu behaviour
│   └── contact.js        Enquiry form (contact page only)
├── docs/
│   └── image-inventory.md  Source slide, size, category and usage notes for every image
└── README.md
```

## Run locally

Option 1: double-click any `.html` file to open it in a browser.

Option 2 (recommended, behaves like a real web server): from inside the `novagen-website` folder, run

```
python -m http.server 8000
```

then open <http://localhost:8000>. In VS Code, the "Live Server" extension works too.

An internet connection is needed for the Google Fonts (Sora and Inter). Without it, the pages fall back to system fonts.

## Making common changes

| To change… | Edit |
|---|---|
| Brand colours, fonts, font sizes, spacing, shadows | The `:root` block at the top of `css/style.css` |
| Spacing on tablet/desktop | `css/responsive.css` |
| Page text | The matching `.html` file |
| A photograph | Replace the file in `assets/images/` (keep the name), or update the `src` in the HTML |

## Brand

| Colour | Variable | Hex |
|---|---|---|
| Primary Forest Green | `--color-forest-green` | `#07551B` |
| Accent Leaf Green | `--color-leaf-green` | `#36B900` |
| Energy Blue | `--color-energy-blue` | `#0789D5` |
| Deep Blue | `--color-deep-blue` | `#004A85` |
| White | `--color-white` | `#FFFFFF` |
| Soft Background | `--color-soft-background` | `#F3F7F3` |

Headings use **Sora** and body text uses **Inter**.

## Image rules

- Read `docs/image-inventory.md` before using any photograph. Many photos are from projects other than NovaGen's own (for example Jain Irrigation and Spectrum Renewable Energy). Do not present them as NovaGen projects until NovaGen confirms its role.
- Do not add stock or AI-generated photos that look like NovaGen projects.
- The original presentation is not stored in this folder and must not be added to it.

## Code conventions

- Keep shared styles in `style.css`, and use the CSS variables instead of hard-coded values.
- Load scripts with `defer`, and only on the pages that need them.
- No frameworks, libraries or build steps.
