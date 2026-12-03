# Abhijit Kumar Singh — Software Developer Portfolio

A clean, minimal, recruiter-focused portfolio built with **React 18**, **Vite 6**, **Tailwind CSS 3.4**, and **Lucide React**.

- **Name:** Abhijit Kumar Singh
- **Role:** Software Developer | Full-Stack Developer & CSE Student (GNIOT)
- **Location:** Motihari, Bihar, India
- **GitHub:** [github.com/abhijitkumarsingh-tech](https://github.com/abhijitkumarsingh-tech)
- **LinkedIn:** [linkedin.com/in/abhijit-kumar-singh-551196369](https://linkedin.com/in/abhijit-kumar-singh-551196369/)

---

## Project Structure

```text
abhijit-portfolio/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── vercel.json
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── profile.webp                  <-- Place your profile photo here
│       └── projects/
│           ├── staffsync-hrms.webp       <-- Optional project screenshot
│           └── complaint-system.webp     <-- Optional project screenshot
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── portfolioData.js
    └── components/
        ├── BrandIcons.jsx
        ├── Reveal.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Projects.jsx
        ├── Skills.jsx
        ├── Education.jsx
        ├── CodingProfiles.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

---

## Adding Your Profile Photo & Screenshots

1. Save your profile portrait as:
   `public/images/profile.webp`
2. *(Optional)* When ready to show project screenshots, place them in `public/images/projects/` and set `screenshotSrc` in `src/data/portfolioData.js`.
3. *(Optional)* When you have a finalized resume PDF, place it in `public/` and set `resumeUrl` in `src/data/portfolioData.js`.

---

## Running Locally (Windows PowerShell / CMD)

```bash
cd C:\Users\RCW\.gemini\antigravity\scratch\abhijit-portfolio
npm.cmd install
npm.cmd run dev
```

To create and preview the production build:

```bash
npm.cmd run build
npm.cmd run preview
```
