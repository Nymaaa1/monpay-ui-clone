
## Monpay Developers Portal - React + Vite Replica

### Project Overview
Replicate the Monpay developers portal (https://developers.monpay.mn/) as a fully functional React + Vite application with bilingual support (English/Mongolian) and complete documentation pages.

### Website Structure Analysis
**Homepage/Landing Page:**
- Hero section with gradient background (purple to cyan)
- Main heading: "MONPAY OPEN API PLATFORM"
- Subtitle in Mongolian
- CTA button: "API Documentation"
- Laptop/demo mockup image
- Five API solution cards:
  1. Mini App API
  2. Merchant QR API
  3. User QR API
  4. Deep link API
  5. TAN code API
- Partner logos section ("Хамтрагч байгууллагууд")

**Navigation:**
- Top header with Monpay logo
- Menu items: "OPEN API", "UX заалгалон", "Ухшилсийн нэхцөл", "Туслалц", Language toggle (MN)
- Need to determine documentation pages from header navigation

**Documentation Section:**
- Sidebar navigation menu
- Main content area
- Active route highlighting
- Deep linking support

### Implementation Approach

**1. Project Structure:**
```
src/
├── components/
│   ├── ui/              (existing shadcn components)
│   ├── Header.tsx       (top navigation with logo + menu + language toggle)
│   ├── Hero.tsx         (landing page hero section)
│   ├── APICards.tsx     (5 solution cards carousel)
│   ├── Partners.tsx     (partner logos grid)
│   ├── Layout.tsx       (wrapper for pages)
│   └── Sidebar.tsx      (docs navigation)
├── pages/
│   ├── Home.tsx         (landing page)
│   ├── docs/
│   │   ├── MiniApp.tsx
│   │   ├── MerchantQR.tsx
│   │   ├── UserQR.tsx
│   │   ├── DeepLink.tsx
│   │   ├── TANCode.tsx
│   │   ├── UXGuide.tsx
│   │   ├── Terms.tsx
│   │   └── Help.tsx
│   └── NotFound.tsx
├── i18n/
│   ├── en.json          (English translations)
│   ├── mn.json          (Mongolian translations)
│   └── useTranslation.ts (i18n hook)
├── context/
│   └── LanguageContext.tsx (language state management)
├── styles/
│   ├── gradient.css     (hero gradient animations)
│   └── theme.css        (color variables)
└── App.tsx              (routing + layout wrapper)
```

**2. i18n Implementation:**
- Create JSON files for English and Mongolian text
- Build custom hook `useTranslation()` for accessing translations
- Language context to manage global language state
- Language toggle in header (MN ↔ EN)
- Persist language preference to localStorage

**3. Design System & Styling:**
- Use existing Tailwind CSS + Shadcn UI components
- Add gradient background for hero (purple #7C3AED to cyan #06B6D4)
- Define custom CSS variables for Monpay brand colors
- Implement responsive breakpoints for mobile/tablet/desktop
- Card components with shadow and hover effects
- Smooth transitions and animations

**4. Navigation & Routing:**
- React Router with nested routes for docs
- Dynamic sidebar menu based on documentation structure
- Active route highlighting using `useLocation()`
- Smooth page transitions
- Auto-scroll to top on navigation

**5. Components to Build:**
- **Header**: Logo, nav menu, language toggle with dropdown
- **Hero Section**: Gradient background, title, subtitle, CTA button, laptop mockup
- **API Cards Grid**: Carousel/responsive grid of 5 solution cards with images and descriptions
- **Partners Section**: Responsive grid of partner logos
- **Sidebar Navigation**: Collapsible menu for docs with active state
- **Breadcrumbs**: For documentation pages
- **Code Blocks**: Syntax-highlighted code snippets
- **Responsive Mobile Menu**: Hamburger menu for tablet/mobile

**6. Key Features:**
- Fully responsive (mobile-first approach)
- Working language toggle that persists across page navigation
- Smooth animations between routes
- SEO-friendly structure
- Accessible keyboard navigation
- Mobile hamburger menu for navigation

**7. Content Requirements:**
- Extract all Mongolian and English text from the website
- Organize translations in hierarchical JSON structure
- Create markdown or component-based documentation content
- Preserve all partner logos and card images

**8. Configuration Files:**
- Update `tailwind.config.ts` for custom colors and gradients
- Configure React Router in `App.tsx`
- Set up Vite alias paths (@/components, @/pages, @/i18n, etc.)
- Environment variables for API endpoints (if needed)

### Deliverables
1. Complete React + Vite project with all pages and components
2. Bilingual i18n JSON files with all content
3. Responsive design tested on mobile/tablet/desktop
4. Working language toggle functionality
5. Full routing with sidebar navigation
6. README with setup and running instructions
7. Development guidelines for future maintenance

### Technology Stack
- React 18 + TypeScript
- Vite (build tool)
- React Router DOM (client-side routing)
- Tailwind CSS (styling)
- Shadcn UI (component library)
- Custom i18n solution (JSON + React Context)
- Lucide React (icons)
- Embla Carousel (for responsive card carousel)

