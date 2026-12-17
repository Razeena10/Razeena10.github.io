# MD Razeena Nishad — Personal Portfolio

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub_Pages-Deployed-222222?logo=githubpages" />
</p>

<p align="center">
  A modern, responsive developer portfolio showcasing my technical skills, professional experience, projects, and achievements.
</p>

<p align="center">
  <a href="https://razeena10.github.io">🌐 View Live Portfolio</a> ·
  <a href="https://github.com/Razeena10">GitHub Profile</a>
</p>

---

## 📌 About the Project

This repository contains my personal developer portfolio, built to present my technical background, software development experience, machine learning projects, and professional journey.

The website provides a central place for recruiters, developers, and collaborators to explore my work and connect with me.

## ✨ Features

- Modern dark-themed user interface.
- Responsive layouts for desktop, tablet, and mobile.
- Animated hero section with typing effects.
- Interactive navigation.
- About Me and professional introduction.
- Technical skills showcase.
- Professional experience timeline.
- Education and certifications.
- Project showcase with category filtering.
- Achievements section.
- Contact section.
- Dark/light theme toggle.
- Scroll progress indicator.
- Smooth animations and transitions.
- Resume download option.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React 18 | Component-based UI development |
| Vite 8 | Development server and production build |
| Tailwind CSS 3 | Responsive styling |
| Framer Motion | UI animations |
| Lucide React | Icons |
| React Router 7 | Client-side routing |
| JavaScript | Application logic |
| Git & GitHub | Version control |
| GitHub Actions | Automated deployment |
| GitHub Pages | Website hosting |

## 📂 Project Structure

```text
portfolio/
├── public/
│   └── assets/
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── sections/
│   ├── data/
│   │   └── portfolioData.js
│   ├── hooks/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .github/
│   └── workflows/
│       └── deploy.yml
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 24 or a compatible supported version.
- npm.
- Git.

### 1. Clone the repository

```bash
git clone https://github.com/Razeena10/Razeena10.github.io.git
```

### 2. Navigate to the project

```bash
cd Razeena10.github.io
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Create a production build

```bash
npm run build
```

The optimized production files are generated in the `dist/` directory.

### 6. Preview the production build

```bash
npm run preview
```

## ⚙️ Customization

Most portfolio content is maintained in:

`src/data/portfolioData.js`

You can customize:

- Personal information and contact details.
- Professional headline and introduction.
- Skills and technology categories.
- Work experience.
- Projects and project links.
- Education.
- Certifications and achievements.
- Resume download link.

## 🌐 Deployment

This portfolio is hosted using **GitHub Pages**.

Live website:

https://razeena10.github.io

Deployment workflow:

1. Changes are pushed to the `main` branch.
2. GitHub Actions starts the deployment workflow.
3. Dependencies are installed using `npm ci`.
4. Vite creates the production build.
5. The generated `dist/` directory is uploaded as a Pages artifact.
6. GitHub Pages deploys the application.

The deployment workflow is maintained in:

`.github/workflows/deploy.yml`

You can monitor deployment status under the repository's Actions tab.

## 🔒 Dependency Security

Dependencies are managed through `package.json` and `package-lock.json`.

To inspect known dependency vulnerabilities:

```bash
npm audit
```

## 👩‍💻 About Me

**MD Razeena Nishad**

AI & Automation Developer | Python | Java | Machine Learning

I am passionate about building intelligent applications, AI-powered solutions, and reliable software systems.

My interests include:

- Artificial Intelligence and Machine Learning.
- AI Agent Development.
- MLOps and Model Evaluation.
- Full Stack Development.
- Software Engineering and Automation.

## 🤝 Connect With Me

- **Portfolio:** https://razeena10.github.io
- **GitHub:** https://github.com/Razeena10
- **LinkedIn:** Add your verified LinkedIn URL.

---

<p align="center">
  ⭐ If you find this project interesting, feel free to explore the repository!
</p>

<p align="center">
  © 2026 MD Razeena Nishad
</p>