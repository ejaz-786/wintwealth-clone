# Wint Wealth Project

A modern, responsive Next.js application for Wint Wealth - a financial investment platform.

## Features

- 🎨 Modern UI with Tailwind CSS
- 📱 Fully responsive design
- ⚡ Built with Next.js 16 (latest)
- 🎯 Multiple hero sections showcasing different value propositions
- 💼 Bond offerings grid
- ❓ Interactive FAQs section
- 📊 Trust indicators and statistics
- 🎭 Dark and light theme sections

## Getting Started

### Prerequisites

- Node.js 20.9+ installed (required for Next.js 16)
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

```
├── app/
│   ├── globals.css       # Global styles with Tailwind
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page
├── components/
│   ├── Header.tsx        # Header with logo and CTA
│   ├── HeroStability.tsx # "Add stability" hero section
│   ├── HeroDiversify.tsx # "Diversify portfolio" hero section
│   ├── HeroBonds.tsx     # "Invest in bonds" hero section
│   ├── HeroSellAnytime.tsx # "Sell anytime" hero section
│   ├── BondOfferings.tsx # Bond cards grid
│   ├── FAQs.tsx          # FAQs and contact section
│   ├── BackedBy.tsx      # Partners and ratings section
│   ├── ZeroDefaults.tsx  # Zero defaults statistics
│   └── Footer.tsx        # Footer with links
└── package.json
```

## Responsive Breakpoints

The application uses Tailwind's default breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 16.1.6** - Latest React framework with Turbopack enabled by default
- **React 19** - Latest React version
- **TypeScript 5.7** - Type safety
- **Tailwind CSS 4.2.0** - Latest utility-first CSS framework with CSS-first configuration
- **PostCSS** - CSS processing

## License

This project is private and proprietary.
