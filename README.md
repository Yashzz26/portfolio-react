# 💼 Yash Bhadane - Developer Portfolio

Welcome to my personal portfolio built with **React**!
 This website showcases my skills, projects, education, and passion for full-stack web development.

## 🔗 Live Link

https://yash-portfolio-silk-phi.vercel.app/

---

## 📋 Table of Contents

- [About Me](#about-me)
- [Skills](#skills)
- [Education](#education)
- [Projects](#projects)
- [Resume](#resume)
- [Contact](#contact)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Getting Started](#getting-started)



## 🧰 Tech Stack

- **Frontend:** React, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Styling:** CSS, Bootstrap, Tailwind CSS
- **Icons:** Font Awesome, React Icons
- **Animation:** Three.js (for 3D elements)

---

## ✨ Features

- 🌓 **Crazy Animated Theme Toggle:** A dynamic Sun/Moon switch with craters, rays, twinkling stars, and drifting clouds.
- 📬 **Minimal Contact Section:** Professional, clean grid with "Click to Copy" functionality and subtle hover effects.
- 🍱 **Bento Box Projects:** Premium, interactive project cards with modern glassmorphism.
- 📊 **Accurate GitHub Stats:** Real-time contribution data fetched via the GitHub GraphQL API.
- 🧩 **LeetCode Progress:** Public accepted-problem total, today's submission activity, and current activity streak.
- 🚀 **Automatic Vercel Deploys:** GitHub Actions deploys every push to `main` to Vercel.
- 🎵 **Integrated Music Player:** Listen to curated tracks while browsing.
- 📱 **Fully Responsive:** Seamlessly adapts to mobile, tablet, and desktop screens.
- 🚀 **Smooth Scroll Animations:** Engaging entrance animations for every section.

---

## 🚀 Getting Started

To run this project locally:

```bash
# Navigate to the project directory
cd portfolio-react

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will open at [http://localhost:3000](http://localhost:3000). The LeetCode endpoint is proxied locally by the React development server.

## 🚢 GitHub Actions Deployment

The workflow in `.github/workflows/deploy-vercel.yml` deploys pushes to `main`. Add these repository secrets in **Settings → Secrets and variables → Actions**:

- `VERCEL_TOKEN` — a Vercel access token.
- `VERCEL_ORG_ID` — the team or account ID from the linked Vercel project's settings.
- `VERCEL_PROJECT_ID` — the project ID from the linked Vercel project's settings.

After adding the secrets, pushing to `main` builds and deploys the site at [yash-portfolio-silk-phi.vercel.app](https://yash-portfolio-silk-phi.vercel.app/). The GitHub workflow deploys the same Vercel project; it does not create a separate site.

---

## 📁 Project Structure

```
portfolio-react/
├── public/
│   ├── index.html
│   └── photo.jpg
├── src/
│   ├── components/
│   │   ├── About.js
│   │   ├── Contact.js
│   │   ├── Education.js
│   │   ├── Footer.js
│   │   ├── GitHubStats.js
│   │   ├── Header.js
│   │   ├── LogoLoop.js
│   │   ├── MusicPlayer.js
│   │   ├── Projects.js
│   │   ├── Resume.js
│   │   ├── SelfAssessment.js
│   │   └── Skills.js
│   ├── context/
│   │   └── ThemeContext.js
│   ├── hooks/
│   │   └── useScrollAnimation.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

---

Thank you for visiting my portfolio! Feel free to connect with me. 😊
