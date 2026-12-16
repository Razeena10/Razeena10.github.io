# MD Razeena Nishad — Portfolio

A modern, premium, fully responsive personal portfolio website built with React + Vite, Tailwind CSS, and Framer Motion.

---

## 🚀 Quick Start

### Prerequisites
Install **Node.js** (v18 or higher) from https://nodejs.org

### 1. Install Dependencies
Open a terminal in this folder and run:
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open http://localhost:3000 in your browser.

### 3. Build for Production
```bash
npm run build
```
Output goes to the `dist/` folder — ready to deploy.

---

## 📁 Project Structure

```
src/
├── App.jsx                    # Root component
├── main.jsx                   # Entry point
├── index.css                  # Global styles + Tailwind
├── components/
│   ├── common/
│   │   ├── BackToTop.jsx      # Floating back-to-top button
│   │   ├── CustomCursor.jsx   # Animated custom cursor
│   │   ├── LoadingScreen.jsx  # Animated loading splash
│   │   ├── ScrollProgress.jsx # Top progress bar
│   │   └── SectionHeader.jsx  # Reusable section titles
│   ├── layout/
│   │   ├── Navbar.jsx         # Responsive sticky nav
│   │   └── Footer.jsx         # Footer with links
│   └── sections/
│       ├── Hero.jsx           # Hero + particle canvas
│       ├── About.jsx          # About + stats cards
│       ├── Skills.jsx         # Animated skill bars
│       ├── Experience.jsx     # Timeline experience
│       ├── Projects.jsx       # Filterable project cards
│       ├── Achievements.jsx   # Award cards
│       ├── Education.jsx      # Education timeline
│       ├── Certifications.jsx # Certificate cards
│       └── Contact.jsx        # Contact form
├── data/
│   └── portfolioData.js       # All content data (edit here)
└── hooks/
    ├── useTheme.js            # Dark/light mode toggle
    ├── useTypingEffect.js     # Typewriter animation
    ├── useScrollProgress.js   # Scroll % tracker
    └── useInView.js           # Intersection observer
```

---

## ✏️ Customizing Content

All text content is in **`src/data/portfolioData.js`**. Edit:
- `personalInfo` — name, email, phone, LinkedIn, GitHub, resume link
- `stats` — the 4 stat cards in About section
- `skillCategories` — skills and proficiency levels
- `experiences` — work/internship/volunteer entries
- `projects` — project cards with tech, links, descriptions
- `achievements` — award cards
- `education` — education timeline
- `certifications` — certificate cards

### Adding your resume
Replace `resume: "#"` in `personalInfo` with the path to your PDF,  
e.g., `resume: "/resume.pdf"` and place the file in the `public/` folder.

---

## 🎨 Design Features
- Glassmorphism dark UI with blue/purple/cyan gradients
- Animated particle canvas background in Hero
- Typewriter effect for job titles
- Framer Motion page animations and hover effects
- Custom animated cursor (desktop)
- Scroll progress indicator
- Dark / Light mode toggle
- Project filter system (All / AI-ML / Full Stack / Frontend)
- Fully responsive — mobile, tablet, desktop

---

## 🛠 Tech Stack
| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool |
| Tailwind CSS 3 | Utility-first styling |
| Framer Motion 11 | Animations |
| Lucide React | Icons |

---

## 📦 Deployment

**Vercel (recommended)**
```bash
npm i -g vercel
vercel
```

**Netlify**
```bash
npm run build
# Drag the dist/ folder to netlify.com/drop
```

**GitHub Pages**
Add `"base": "/repo-name/"` to `vite.config.js`, then:
```bash
npm run build
```

---

© 2025 MD Razeena Nishad
