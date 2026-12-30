---
title: "KEICO PLUS website and admin panel"
outcome: "A bilingual company website with its own backend and an admin panel for news and products."
order: 13
group: software
org: "KEICO"
featured: false
period: "Nov 2025 – Mar 2026"
status: "Live at keicoplus.com"
client: "KEICO"
role: "Full-stack development: website pages, NestJS GraphQL backend, admin panel and deployment"
team: "KEICO development team"
cover: "/projects/keicoplus-web/home.webp"
coverAlt: "Home page of keicoplus.com with an animated globe"
gallery:
  - { src: "/projects/keicoplus-web/admin.webp", alt: "Admin panel with news status, filters and publishing controls" }
  - { src: "/projects/keicoplus-web/zero-energy.webp", alt: "Zero-energy building business page" }
tags: ["NestJS", "GraphQL", "React", "TypeScript", "MongoDB", "Docker", "Nginx", "i18n"]
results:
  - { value: "2", label: "Languages, Korean and English" }
  - { value: "3", label: "Admin modules: news, products, messages" }
flow:
  - "Staff write news or products in the admin panel"
  - "The GraphQL API checks the login and saves the data"
  - "The website shows the new content right away"
  - "Visitor inquiries arrive in the admin panel"
stack:
  - { group: "Frontend", items: ["React", "TypeScript", "Vite", "Tailwind CSS", "Three.js", "Framer Motion", "i18next"] }
  - { group: "Backend", items: ["NestJS", "GraphQL (Apollo)", "MongoDB", "Mongoose", "JWT", "File uploads"] }
  - { group: "Admin", items: ["React", "MUI", "Apollo Client"] }
  - { group: "Deployment", items: ["Docker Compose", "Nginx", "Linux"] }
---

## Problem

- **Content without developers.** The company needed to publish news and products without touching code.
- **Two audiences.** Every page had to work in Korean and English, on desktop and phone.

## What I built

- **Website.** Company, business, product and news pages with animation, responsive layouts and a language switch.
- **GraphQL backend.** NestJS modules for news, products and inquiries, with validation, image and video uploads and email notices.
- **Admin panel.** Create, edit, pause and publish content behind a JWT login, with status filters and sorting.
- **Deployment.** Docker Compose behind Nginx on a Linux server.
- **keico.info.** A second company website built with Next.js.
