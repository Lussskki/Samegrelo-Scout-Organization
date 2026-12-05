# Samegrelo Scout Organization Website

🌐 **Live Website:** https://www.scoutsofsamegrelo.com

The **Samegrelo Scout Organization Website** is the official digital platform of the scouting movement in the **Samegrelo–Zemo Svaneti region of Georgia**.

The website presents the organization's mission, youth programs, community projects, and activities while providing a way for visitors to contact the organization and support its initiatives.

This project was developed to serve as a **central information hub for scouts, volunteers, and the local community**.



# Project Status

**Completed**

The project has reached its final version and is fully deployed online.

Future updates may include small improvements or content updates, but the core platform is complete.



# Website Sections

The platform is structured to allow visitors to easily navigate the organization's content.

### Home
- Introduction to the organization
- Mission and values
- Highlights of scouting activities

### About
- History of the organization
- Scout principles and philosophy
- Information about the regional scout movement

### Projects
- Youth development programs
- Educational initiatives
- Community service projects

### Gallery
- Photos from camps
- Events and scouting activities
- Organization history moments

### Contact
- Communication form
- Organization contact information

### Donations
- Support the organization through bank transfer
- IBAN copy functionality for easy donations



# Features

- Modern responsive design
- Georgian and English content
- Scout program presentation
- Project and event showcase
- Photo gallery
- Contact form using EmailJS
- Donation support with IBAN copy
- Mobile-friendly interface

---

# Tech Stack

### Frontend
- React
- TypeScript
- Vite

### Services
- EmailJS (contact form)


### Deployment
- Vercel


# Project Structure
```
Samegrelo-Scout-Organization
├── index.html                 entry HTML (loads src/main.jsx)
├── src
│   ├── main.jsx               app entry + routes (/ and /admin)
│   ├── styles/global.css      global base styles
│   ├── components/            shared components (BackToTop)
│   ├── content/               site content: defaults, schema, API client
│   ├── pages
│   │   ├── Home
│   │   │   ├── HomePage.jsx   page state + section layout
│   │   │   ├── homeUtils.js   small helpers
│   │   │   ├── sections/      Header, Hero, Services, Books, Gallery, Footer...
│   │   │   └── styles/        CSS per section (index.css keeps the order)
│   │   └── Admin              admin panel + rich text editor
│   └── _unused/               old code not used by the site (kept for reference)
├── public/assets/             images, icons, books (served as /assets/...)
├── server/                    Express dev server + MongoDB content repository
├── api/                       Vercel serverless function (/api/site-content)
├── package.json
└── vite.config.js
```
