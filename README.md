# Muhammad Reda - Portfolio

A premium personal portfolio website for Muhammad Reda, Marketing Specialist & Growth Strategist.

## Overview

This is a modern, luxury portfolio website featuring:
- Black background with gold accent color scheme
- Smooth Framer Motion animations
- Glassmorphism card designs
- Fully responsive layout
- SEO optimized
- Fast loading (static generation)

## Tech Stack

- **Framework:** Next.js 13 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Fonts:** Inter, Playfair Display

## Features

### Sections
- **Hero:** Animated profile, staggered text reveal, parallax effects
- **About:** Professional bio with floating stats cards
- **Services:** 6 service cards with hover animations
- **Case Studies:** 4 featured projects with challenge/solution/results
- **Skills:** 12 interactive skill badges
- **Testimonials:** Elegant slider with navigation
- **Contact:** Multiple contact methods
- **Footer:** Minimal luxury design

### Animations
- Scroll reveal animations
- Parallax scrolling effects
- Floating profile image
- Staggered text appearance
- Hover effects on all interactive elements
- Animated number counters
- Image zoom on project cards

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

### Build for Production

```bash
npm run build
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy automatically

### Manual Deployment

```bash
# Build the project
npm run build

# Export static files (if configured)
npm run export
```

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles & Tailwind
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main portfolio page
├── components/
│   └── ui/                  # shadcn/ui components
├── hooks/
│   └── use-toast.ts         # Toast hook
├── lib/
│   └── utils.ts             # Utility functions
├── public/                   # Static assets
├── tailwind.config.ts        # Tailwind configuration
├── next.config.js            # Next.js configuration
└── package.json              # Dependencies
```

## Customization

### Colors

The gold accent color is defined in `tailwind.config.ts`:

```typescript
gold: {
  50: '#fdfbf5',
  100: '#f9f3e0',
  200: '#f3e5c0',
  300: '#e8ce8a',
  400: '#d4b15e',
  500: '#c8a96b',  // Primary gold
  600: '#a88a4d',
  700: '#8b6d3c',
  800: '#6f5532',
  900: '#5a452b',
  950: '#3d2e1c',
}
```

### Images

Replace the Pexels placeholder images with your own:
- Profile photo in Hero & About sections
- Case study background images

## License

MIT License - feel free to use this template for your own portfolio.

## Contact

- **WhatsApp:** Available on request
- **LinkedIn:** Available on request
- **Instagram:** Available on request
- **Email:** Available on request
