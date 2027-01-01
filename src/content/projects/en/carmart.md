---
title: "Carmart car marketplace"
outcome: "A full-stack marketplace to list, search and discuss cars, with live chat and an admin panel."
order: 15
group: software
featured: false
period: "2025"
status: "Completed"
client: "Independent"
role: "Built it alone: NestJS monorepo backend, Next.js frontend, admin panel and deployment"
cover: "/projects/carmart/cover.webp"
coverAlt: "Carmart home page with the car search on a desktop screen"
gallery:
  - { src: "/projects/carmart/blog.webp", alt: "Community articles with likes and comments" }
  - { src: "/projects/carmart/feature.webp", alt: "Featured car section with specifications" }
tags: ["NestJS", "GraphQL", "Next.js", "TypeScript", "MongoDB", "WebSocket", "Docker", "i18n"]
results:
  - { value: "3", label: "Languages: English, Korean, Russian" }
  - { value: "2", label: "Services in one monorepo: API and batch" }
flow:
  - "A dealer signs up and lists a car"
  - "Buyers filter, like, comment and follow dealers"
  - "Visitors talk in the live chat"
  - "A batch job ranks the top cars and dealers"
  - "Admins manage users, listings and articles"
stack:
  - { group: "Frontend", items: ["Next.js", "React", "TypeScript", "MUI", "SCSS", "Apollo Client", "Three.js"] }
  - { group: "Backend", items: ["NestJS", "GraphQL", "MongoDB", "Mongoose", "WebSocket", "JWT", "Scheduled jobs"] }
  - { group: "Deployment", items: ["Docker Compose", "Linux VPS"] }
---

## Goal

- **One full product.** Build a marketplace end to end, from the database model to the deployed site.

## What I built

- **Listings.** Create, edit and filter cars by brand, model and price, with favourites and recently viewed cars.
- **Community.** Articles, comments, likes and followers.
- **Live chat.** Real-time messages over WebSocket.
- **Roles.** User, dealer and admin accounts with guards on every protected request.
- **Batch server.** Scheduled jobs that rank top listings and dealers.
- **Admin panel.** Users, listings, articles and notices in one place.
