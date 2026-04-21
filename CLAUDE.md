# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a static portfolio website built with vanilla HTML, CSS, and JavaScript. It features a modern, glassmorphic design with smooth animations, a responsive layout, and an interactive chatbot.

## Architecture

### Core Structure
- **index.html**: Single-page application with sections for hero, services, projects, and contact
- **styles.css**: CSS custom properties for theming, glassmorphism effects, animations, and responsive design
- **script.js**: Vanilla JavaScript for interactivity (no frameworks)

### Key Features
1. **Mobile Navigation**: Toggle menu with active state management
2. **Scroll Effects**: Navbar background changes on scroll, parallax hero background
3. **Intersection Observer**: Staggered fade-in animations for service and project cards
4. **Chatbot**: Fixed-position chat widget with keyword-based responses
5. **Cursor Glow**: Custom cursor effect with smooth animation using requestAnimationFrame
6. **Lazy Loading**: IntersectionObserver-based image lazy loading

### Design System
- **CSS Variables** (`:root`): All colors, spacing, and effects defined as custom properties
- **Glassmorphism**: `backdrop-filter: blur()` with semi-transparent backgrounds
- **Gradient Accents**: Linear gradients for primary elements (buttons, text, cards)
- **Responsive Breakpoints**: 968px (tablet), 640px (mobile)

## Development

### Testing Changes
Open `index.html` directly in a browser or use a local server:
```bash
python -m http.server 8000
# or
npx serve
```

### Modifying Styles
- Theme colors: Edit CSS variables in `styles.css:1-13`
- Animations: Keyframes defined inline (e.g., `@keyframes fadeInUp`, `shimmer`, `pulse`)
- Responsive: Media queries at bottom of `styles.css`

### Extending JavaScript
- Chatbot responses: Update `botResponses` object in `script.js:82-91`
- Animation timing: Adjust `observerOptions` threshold and rootMargin in `script.js:37-40`
- Scroll behavior: Modify navbar scroll threshold (currently 100px) in `script.js:25`

## Important Notes

- No build process or dependencies required
- All animations use CSS transitions and JavaScript for performance
- Smooth scroll offset accounts for fixed navbar height (80px)
- Chatbot uses simple keyword matching, not AI/API integration
- Images use lazy loading via `data-src` attribute pattern
