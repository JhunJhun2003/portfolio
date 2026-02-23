# Kyaw Zayar Min - Portfolio

A modern portfolio built with **Vue 3 Composition API**, Vite, and Tailwind CSS.

## Tech Stack

- **Vue 3** – Composition API with `<script setup>`
- **Vite** – Fast build tool
- **Tailwind CSS** – Utility-first styling

## Setup

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview   # Preview production build
```

## Add Your Photo

Place your photo in the `public/` folder:
- **photo.jpg** (recommended) or **photo.png**
- The Hero component looks for `/photo.jpg` by default
- To use PNG, edit `src/components/Hero.vue` and change `photoSrc` to `'/photo.png'`

## Project Structure

```
src/
├── App.vue           # Main layout
├── main.js           # Entry point
├── assets/
│   └── main.css      # Tailwind imports
└── components/
    ├── Hero.vue      # Name, title & photo
    ├── About.vue     # About Me section
    ├── Skills.vue    # Technical skills
    ├── Languages.vue # Languages spoken
    ├── Experience.vue# Projects & experience
    ├── Education.vue # Education
    └── Contact.vue   # Contact info
```
