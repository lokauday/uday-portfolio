# Uday Kiran Reddy Loka - Portfolio Website

A premium, modern portfolio website built with Next.js 14, TypeScript, TailwindCSS, and Framer Motion. Designed for job applications with a focus on network engineering, security, and cloud networking expertise.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14 (App Router), TypeScript, TailwindCSS
- **Smooth Animations**: Framer Motion for elegant, subtle animations
- **Dark/Light Mode**: Persistent theme toggle with system preference detection
- **Recruiter Mode**: Motion-reduced, denser layout with quick-scan highlights
- **Command Palette**: ⌘K / Ctrl+K navigation and actions
- **Contact API**: Optional Resend integration with safe fallbacks
- **Analytics Ready**: Optional GA4 and Plausible support
- **Dynamic OG Images**: `/api/og` for branded social previews
- **Responsive Design**: Perfect on all devices (mobile, tablet, desktop)
- **SEO Optimized**: Dynamic metadata, OpenGraph, Twitter cards, sitemap, robots.txt
- **Accessibility**: ARIA labels, keyboard navigation, focus states
- **Performance**: Lighthouse-friendly, lazy loading, optimized images

## 📁 Project Structure

```
portfolio/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page (one-page style)
│   ├── layout.tsx         # Root layout with theme provider
│   ├── resume/            # Resume page (print-friendly)
│   ├── projects/          # Projects listing
│   │   └── [id]/         # Individual project detail pages
│   ├── contact/           # Contact form page
│   ├── api/               # API routes (contact + OG)
│   ├── sitemap.ts        # Dynamic sitemap generation
│   └── robots.ts         # Robots.txt configuration
├── components/            # Reusable React components
│   ├── ui/               # shadcn/ui components
│   ├── navbar.tsx        # Sticky navigation with active section
│   ├── footer.tsx        # Site footer
│   ├── section.tsx       # Section wrapper component
│   ├── skill-chips.tsx   # Animated skill display
│   ├── timeline.tsx      # Experience timeline
│   ├── project-card.tsx  # Project card component
│   ├── quick-actions.tsx # Floating quick actions button
│   ├── command-palette.tsx # ⌘K command palette
│   ├── recruiter-toggle.tsx # Recruiter Mode toggle
│   └── theme-toggle.tsx  # Dark/light mode toggle
├── data/
│   └── profile.ts        # Single source of truth for all content
├── lib/
│   ├── utils.ts          # Utility functions (cn)
│   ├── theme-provider.tsx # Theme context provider
│   └── recruiter-mode-provider.tsx # Recruiter Mode context
└── public/               # Static assets
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)
- Git

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## ✏️ Editing Content

**All content is centralized in `/data/profile.ts`**. This is the single source of truth for:

- Personal information (name, email, phone, title, summary, resume summary)
- Work experience
- Skills and proficiencies
- Certifications
- Projects (with detailed case studies)
- Education
- Testimonials (placeholders)
- Toolbox
- Recruiter Mode quick-scan data
- Application Kit (bios, keywords, links)
- Availability badge and Now section

### Example: Updating Personal Information

Edit `c:\portfolio\data\profile.ts`:

```typescript
personal: {
  name: "Your Name",
  title: "Your Title",
  email: "your.email@example.com",
  phone: "1234567890",
  // ... other fields
}
```

### Example: Adding a New Project

Add to the `projects` array in `profile.ts`:

```typescript
{
  id: "project-id",
  title: "Project Title",
  company: "Company Name",
  period: "2024",
  description: "Brief description",
  problem: "Problem statement",
  approach: ["Step 1", "Step 2", ...],
  technologies: ["Tech 1", "Tech 2"],
  skillsDemonstrated: ["Skill 1", "Skill 2"],
  impactCallouts: ["Impact note"],
  results: ["Result 1", "Result 2"],
  learnings: ["Learning 1", "Learning 2"],
  artifacts: [{ src: "/projects/placeholder.svg", caption: "Artifact" }],
  relatedSkills: ["Skill A", "Skill B"],
  type: "work", // or "lab" or "internal"
}
```

## ⚙️ Environment Variables

Copy `.env.example` to `.env.local` and set only what you need:

```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
RESEND_API_KEY=
CONTACT_TO_EMAIL=
```

## 📌 Recruiter Mode

Recruiter Mode is a toggle in the navbar and command palette. It:
- Reduces motion
- Increases text density
- Reveals a Quick Scan section (Top Skills, Core Tools, Recent Impact)

## 🖼️ OpenGraph Images

Dynamic OG images are generated at:
```
/api/og?title=Your%20Title&subtitle=Optional%20Subtitle
```

All pages use this endpoint for social sharing previews.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Set Environment Variables:**
   - Set `NEXT_PUBLIC_SITE_URL` to your deployed URL
   - Add `RESEND_API_KEY` + `CONTACT_TO_EMAIL` to enable email delivery
   - Add `NEXT_PUBLIC_GA_ID` or `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` if desired

### Deploy to Other Platforms

The site can be deployed to any platform supporting Next.js:
- **Netlify**: Connect GitHub repo, use "Next.js" build preset
- **AWS Amplify**: Connect GitHub repo, auto-detects Next.js
- **Self-hosted**: Build with `npm run build` and serve with `npm start`

## 🎨 Customization

### Colors and Theme

Colors are defined in `app/globals.css` using CSS variables. The theme system automatically handles dark/light mode.

### Fonts

Fonts are configured in `app/layout.tsx`:
- **Inter**: Primary font (body text)
- **Playfair Display**: Display font (headings)

To change fonts, update the imports and variables in `layout.tsx`.

### Animations

Animations use Framer Motion. Adjust animation durations, delays, and easing in component files (e.g., `components/skill-chips.tsx`, `components/timeline.tsx`).

## 📄 Resume Page

The resume page at `/resume` is optimized for printing:
- Click "Download PDF" button
- Use browser's print function (Ctrl+P / Cmd+P)
- Select "Save as PDF" as the destination
- The page automatically removes non-printable elements (nav, buttons, etc.)

## 🔍 SEO Configuration

- **Metadata**: Configured in `app/layout.tsx`
- **Sitemap**: Auto-generated at `/sitemap.xml`
- **Robots**: Configured at `/robots.txt`

Remember to set `NEXT_PUBLIC_SITE_URL` in your deployment environment.

## 🐛 Troubleshooting

### Theme not persisting
- Ensure `localStorage` is enabled in your browser
- Check browser console for errors

### Build errors
- Clear `.next` folder: `rm -rf .next` (or `rmdir /s .next` on Windows)
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Images not loading
- Ensure image paths in `public/` are correct
- Check Next.js Image component usage

## 📝 License

This project is private and proprietary.

## 🤝 Support

For questions or issues, please contact: lokauday456@gmail.com

---

Built with ❤️ using Next.js, TypeScript, and TailwindCSS