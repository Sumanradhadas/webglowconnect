# WebGlow Design Guidelines

## Brand Identity
**Tagline:** "Glow Up Your Digital Presence"

**Mission:** Empower MSMEs in India to build strong digital identities with beautiful, functional websites and social media management.

**Core Values:**
- Simplicity
- Creativity  
- Trust
- Affordability

## Color System

### Primary Colors
- **Deep Purple (Primary Brand):** `270 70% 25%` - Used for primary actions, branding, and key CTAs
- **Electric Blue (Accent):** `220 85% 55%` - Used for secondary accents and interactive elements
- **Gradient:** Purple to Blue diagonal gradients throughout for modern, energetic feel

### Light Mode
- Background: `0 0% 100%` (Pure white)
- Foreground: `270 15% 15%` (Deep purple-tinted dark)
- Card: `270 15% 98%` (Subtle purple-tinted white)
- Card Foreground: `270 15% 15%`
- Muted: `270 10% 95%`
- Muted Foreground: `270 8% 45%`
- Border: `270 10% 88%`
- Input: `270 10% 85%`
- Ring: `270 70% 25%` (Primary purple)

### Dark Mode
- Background: `270 25% 8%` (Deep purple-black)
- Foreground: `270 5% 95%` (Off-white)
- Card: `270 20% 12%` (Elevated purple-black)
- Card Foreground: `270 5% 95%`
- Muted: `270 15% 18%`
- Muted Foreground: `270 8% 60%`
- Border: `270 15% 22%`
- Input: `270 15% 25%`
- Ring: `220 85% 55%` (Electric blue)

### Semantic Colors
- Primary: `270 70% 25%` / `270 70% 65%` (dark mode)
- Primary Foreground: `0 0% 100%` / `270 15% 15%` (dark mode)
- Secondary: `220 20% 92%` / `220 15% 20%` (dark mode)
- Secondary Foreground: `220 70% 30%` / `220 70% 85%` (dark mode)
- Accent: `220 85% 55%` / `220 85% 60%` (dark mode)
- Accent Foreground: `0 0% 100%` / `270 15% 15%` (dark mode)
- Destructive: `0 72% 51%` / `0 72% 51%` (dark mode)
- Destructive Foreground: `0 0% 100%` / `0 0% 100%` (dark mode)

### Chart Colors
- Chart 1: `270 70% 50%` (Purple)
- Chart 2: `220 85% 55%` (Electric Blue)
- Chart 3: `190 80% 45%` (Cyan)
- Chart 4: `280 60% 60%` (Light Purple)
- Chart 5: `210 75% 65%` (Sky Blue)

## Typography

### Font Family
- **Primary:** Inter (400, 500, 600, 700, 800 weights)
- Clean, modern, professional aesthetic
- Excellent readability for body text and headings

### Font Sizes & Hierarchy
- **Hero Headline:** text-6xl md:text-7xl lg:text-8xl font-bold (96px+)
- **Page Title:** text-5xl md:text-6xl font-bold (60-72px)
- **Section Heading:** text-4xl md:text-5xl font-bold (48-60px)
- **Subsection Heading:** text-3xl md:text-4xl font-semibold (36-48px)
- **Card Title:** text-2xl md:text-3xl font-semibold (30-36px)
- **Body Large:** text-lg md:text-xl (18-20px)
- **Body:** text-base (16px)
- **Body Small:** text-sm (14px)
- **Caption:** text-xs (12px)

### Text Colors (Use semantic tokens)
- Default: `foreground` (most text)
- Secondary: `muted-foreground` (supporting text)
- Tertiary: `muted-foreground/70` (least important text)
- On Primary: `primary-foreground` (white text on purple buttons)
- On Accent: `accent-foreground` (white text on blue elements)

## Spacing System

### Consistent Spacing Levels
- **Small:** p-4 md:p-6 (16-24px)
- **Medium:** p-6 md:p-8 (24-32px)  
- **Large:** p-8 md:p-12 (32-48px)
- **XL:** p-12 md:p-16 (48-64px)
- **Section Gaps:** space-y-12 md:space-y-16 lg:space-y-24

### Layout Guidelines
- All cards/panels use consistent padding (p-6 md:p-8)
- Maintain breathing room - never have bordered elements touching
- Use gap-4 or gap-6 for flex/grid layouts
- Section vertical spacing: py-16 md:py-24 lg:py-32

## Visual Effects

### Glow Effects
Use custom box-shadow for "glow" on key elements:
```css
.glow-primary {
  box-shadow: 0 0 40px rgba(147, 51, 234, 0.3);
}
.glow-accent {
  box-shadow: 0 0 40px rgba(59, 130, 246, 0.3);
}
```

### Gradient Backgrounds
- **Hero Gradient:** `bg-gradient-to-br from-primary via-purple-600 to-chart-2`
- **Card Gradient (subtle):** `bg-gradient-to-br from-card to-card/50`
- **Button Gradient:** `bg-gradient-to-r from-primary to-purple-600`

### Glass Morphism (for messenger)
```
backdrop-blur-xl bg-card/80 border border-border/50
```

### Transitions
- All interactive elements: `transition-all duration-300`
- Hover transforms: subtle scale (hover:scale-[1.02])
- Smooth page transitions with fade-in animations

## Component Patterns

### Buttons
- **Primary CTA:** variant="default" size="lg" with gradient background
- **Secondary:** variant="outline" 
- **Ghost:** variant="ghost" for nav items
- Icon buttons: size="icon"
- Always use hover-elevate and active-elevate-2 (built-in)

### Cards
- All service/portfolio cards: `<Card>` with p-6 md:p-8
- Hover effect: `hover-elevate` class
- Rounded: `rounded-md` (default)
- Subtle border contrast against background

### Forms
- Use shadcn Form components with react-hook-form
- Input fields with subtle borders and focus rings
- Label above input pattern
- Error states in destructive color
- Success states with checkmark icons

### Navigation
- Fixed header with backdrop-blur on scroll
- Smooth scroll behavior
- Active page highlighted with primary color
- Mobile: hamburger menu with slide-in drawer

## Page-Specific Guidelines

### Home Page

#### Hero Section
- Full viewport height (min-h-screen)
- Animated gradient background with glow effects
- Large bold headline with gradient text
- Compelling subheadline
- Primary CTA button (large, glowing)
- Trust indicators (clients served, projects completed)
- Scroll indicator at bottom

#### Services Section
- 3 columns on desktop, 1 on mobile
- Icon at top (from lucide-react)
- Service title (text-2xl font-semibold)
- Description (text-muted-foreground)
- Hover effect: subtle lift and glow

#### About Preview
- Split layout (image + text) on desktop
- Mission statement prominent
- Core values with icons
- CTA to full About page

#### Portfolio Preview
- Showcase 3-4 success stories
- Client results emphasized (numbers, metrics)
- Testimonial quotes
- Before/after or case study format

#### Footer
- Newsletter signup form
- Quick links (Services, About, Contact)
- Social media icons
- Copyright and brand info

### About Page
- Hero with mission statement
- Vision section with visual
- Core values grid (4 columns → responsive)
- Why Choose WebGlow benefits list
- Team section (if applicable)
- Call to action

### Services Page
- Detailed service cards for each offering
- Pricing information (if available)
- Process/timeline
- FAQ section
- Contact CTA

### Portfolio Page
- Grid of case studies
- Filterable by category
- Each card: client name, industry, results
- Modal/detail view for full case study

### Contact Page
- Split layout: Contact info + Messenger CTA
- Business contact details (email, phone, location)
- Office hours
- Social links
- "Message us directly" CTA leading to messenger

### Messenger Page
- Full screen chat interface
- Glass morphism design
- Firebase email/password auth flow
- Phone number collection after signup
- Message bubbles (user vs admin styled differently)
- Input field at bottom (sticky)
- Send button with icon
- User only sees their conversation
- Smooth scroll to latest message

## Interactions & Animations

### Hover States
- Buttons: subtle elevation (built-in with hover-elevate)
- Cards: lift with shadow increase
- Links: color shift to primary
- Images: slight zoom on container

### Loading States
- Skeleton loaders for content
- Spinner for actions
- Progress indicators for multi-step flows
- Maintain layout to prevent shifts

### Error States
- Inline validation messages
- Toast notifications for global errors
- Retry buttons where applicable
- Clear error messaging (no technical jargon)

### Empty States
- Friendly illustrations or icons
- Helpful messaging
- Clear next action

## Responsive Design

### Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Mobile Considerations
- Touch-friendly button sizes (min 44px)
- Simplified navigation (hamburger menu)
- Stacked layouts instead of multi-column
- Reduced text sizes (but still readable)
- Full-width CTAs

### Desktop Enhancements
- Multi-column layouts
- Hover effects (not on mobile)
- Larger hero text
- More whitespace

## Accessibility

- Color contrast ratios meet WCAG AA standards
- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators on interactive elements
- Alt text for all images
- data-testid on all interactive elements

## Performance

- Lazy load images below fold
- Optimize gradient/glow effects
- Minimize layout shifts
- Fast page transitions
- Efficient re-renders with React Query

## Brand Voice (for copy)
- Friendly, approachable tone
- No technical jargon
- Empowering and encouraging
- Focus on benefits, not features
- Action-oriented CTAs
- Inclusive language ("we help you...")
