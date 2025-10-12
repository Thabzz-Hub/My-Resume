# Developer Portfolio Design Guidelines

## Design Approach: Reference-Based (Portfolio/Personal Brand)
**Primary References:** Framer, Linear, Awwwards-winning portfolios
**Core Principle:** Bold, interactive, personality-driven design that showcases technical excellence and creative thinking

## Color Palette

**Dark Mode (Primary):**
- Background: 220 25% 8%
- Surface: 220 20% 12%
- Primary: 270 70% 65% (Purple accent)
- Secondary: 190 85% 55% (Cyan highlight)
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 70%

**Light Mode:**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 270 65% 50%
- Secondary: 190 80% 45%
- Text Primary: 220 25% 15%
- Text Secondary: 220 15% 40%

## Typography

**Font Families:**
- Display/Headings: "Inter" or "Manrope" (Google Fonts) - Bold, modern
- Body: "Inter" - Clean readability
- Code: "JetBrains Mono" - For tech stack displays

**Scale:**
- Hero Title: text-6xl lg:text-8xl font-bold
- Section Headers: text-4xl lg:text-5xl font-bold
- Project Titles: text-2xl font-semibold
- Body: text-base lg:text-lg
- Captions: text-sm

## Layout System

**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20, 24
**Container:** max-w-7xl mx-auto px-6 lg:px-8
**Section Padding:** py-16 lg:py-24

## Core Sections

### 1. Hero Section (Full Viewport Impact)
- Full-screen layout (min-h-screen) with centered content
- Animated typing effect for tagline: "Software Developer / Problem Solver / App Builder"
- Large name display with gradient text effect
- Dual CTAs: "View My Work" (primary) + "Let's Connect" (outline)
- Subtle particle/grid background animation
- **Large Hero Image:** Abstract tech/coding themed illustration or geometric pattern as backdrop (low opacity overlay)

### 2. About Me - Interactive Cards
- 3-column grid layout (stacks on mobile)
- Card 1: Short bio with personality
- Card 2: Fun facts in bulleted list
- Card 3: "Currently Working On" status with live indicator
- Tech stack displayed as animated icon badges below (Heroicons for tech logos)
- Subtle card hover lift effect (translate-y-1)

### 3. Projects Showcase - Main Event
- Filterable grid: "All / Web Apps / Mobile / AI / Scripts"
- Card design per project:
  - Project thumbnail/screenshot with overlay on hover
  - Title + short description
  - Tech badges (small pills)
  - Dual buttons: "Live Demo" (primary) + "GitHub" (outline)
- 3-column grid on desktop, 2 on tablet, 1 on mobile
- Smooth filter transitions (fade in/out)

### 4. In-Progress Projects
- Timeline/kanban style layout
- Visual progress bars for each project
- "Coming Soon" badges
- "Follow Progress" CTAs
- Shows transparency and active development

### 5. Case Study Pages (Individual)
- Full-page dedicated layouts for major projects
- Structure: Problem → Solution → Tech Stack → Challenges → Learnings
- Include screenshots in 2-column grid
- UI flow diagrams where applicable
- "Next Project" navigation at bottom

### 6. Blog/Dev Journal
- Card grid layout (3 columns desktop)
- Each card: Featured image + title + excerpt + read time
- Tags for categorization
- Clean typography-focused article pages

### 7. Contact/Hire Section
- Split layout: Form on left, info on right
- Working contact form with validation states
- Social buttons: LinkedIn, GitHub, Email
- "Download CV" prominent button
- Subtle background pattern

## Component Library

**Buttons:**
- Primary: Solid purple with hover glow
- Secondary: Outline with backdrop blur on images
- Icon buttons: Circular with hover scale

**Cards:**
- Rounded corners (rounded-xl)
- Subtle shadow (shadow-lg)
- Hover: lift effect + border glow

**Badges:**
- Tech stack: Small pills, semi-transparent
- Status indicators: Dot + text

**Form Inputs:**
- Solid backgrounds in dark mode
- Clear focus states with primary color ring
- Floating labels

## Interactive Enhancements

**Micro-interactions:**
- Button hover: scale + glow
- Card tilt on hover (subtle 3D effect)
- Smooth page transitions between sections
- Parallax scroll on hero background
- Icon badges animate in on scroll

**Theme Toggle:**
- Moon/Sun icon button in top-right
- Smooth color transitions (transition-colors duration-300)
- Persistent via localStorage

**Easter Eggs:**
- Konami code triggers confetti animation
- Hidden interactive element in footer

## Animations (Framer Motion / CSS)

- Hero entrance: Fade up + scale
- Typing effect for tagline
- Stagger children for project cards
- Scroll-triggered reveals (intersection observer)
- Smooth section transitions
- Progress bar fills on scroll into view

## Images

**Hero Section:** 
- Large abstract tech illustration or geometric pattern (low opacity, 20-30%)
- Positioned as background with gradient overlay

**Project Cards:**
- Screenshot thumbnails for each project
- Hover: slight zoom + overlay with buttons

**Case Studies:**
- Multiple screenshots showing UI flow
- Before/after comparisons where relevant

**About Section:**
- Optional: Professional headshot in circular frame

## Navigation

- Fixed header on scroll with backdrop blur
- Logo/Name on left, nav links center, theme toggle + CTA right
- Mobile: Hamburger menu with slide-in drawer
- Smooth scroll to sections
- Active section highlighted in nav

## Final Polish

- Custom favicon with personal monogram
- Loading state with logo animation
- 404 page with personality
- SEO meta tags and Open Graph images
- Accessibility: ARIA labels, keyboard navigation, focus indicators

**Vibe:** Premium, energetic, interactive. A portfolio that doesn't just show projects—it demonstrates mastery of modern web development and design thinking.