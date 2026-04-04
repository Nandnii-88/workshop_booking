# workshop_booking
# Workshop Booking - UI/UX Enhanced Version

## Design Principles
- **Mobile-first**: Designed for 375px screens first, then scaled up
- **Fitts's Law**: Buttons are 48px tall for easy tapping
- **Progressive Disclosure**: Show only essential fields first
- **Consistent Feedback**: Loading states, success/error messages

## Responsiveness Strategy
- Tailwind CSS responsive prefixes (`sm:`, `md:`, `lg:`)
- Viewport meta tag with `width=device-width`
- Relative units (`rem`, `%`) instead of fixed pixels
- Flexbox/Grid with `grid-cols-1 md:grid-cols-2`

## Trade-offs
- **Design vs Performance**: Used Tailwind (larger CSS) but purged unused styles
- **Animations**: Added subtle transitions but used GPU-accelerated CSS
- **Images**: Replaced heavy images with SVG icons for faster loading

## Most Challenging Part
**Challenge**: Preserving original backend compatibility while redesigning UI
**Solution**: 
- Kept all existing API endpoints unchanged
- Added error boundary for graceful failures
- Used mock data during development, switched to real API after testing

## Setup Instructions
```bash
git clone [your-repo-url]
npm install
npm start  # Runs on http://localhost:3000
npm run build  # Production build
