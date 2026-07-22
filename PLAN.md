# Riyadvi Software Technologies Website - Implementation Plan

## Architecture Overview

### Frontend (Next.js + TailwindCSS)
- **Framework:** Next.js 14 (App Router) for SSR/SSG, SEO optimization
- **Styling:** TailwindCSS + Framer Motion for animations
- **State Management:** React Context / SWR for data fetching
- **Deployment:** Vercel

### Backend (Spring Boot)
- **Framework:** Spring Boot 3.x (Java 17)
- **ORM:** Spring Data JPA / Hibernate
- **Database:** PostgreSQL (production) / H2 (development)
- **Security:** Spring Security (optional for admin)
- **Email:** JavaMailSender for contact form
- **API:** RESTful endpoints
- **Deployment:** Railway / Render

### Database Schema
Tables: Services, Projects (Portfolio), Testimonials, BlogPosts, Contacts, CareerApplications, Users (Admin)

---

## Project Structure

```
riyadvi-website/
├── frontend/                    # Next.js Application
│   ├── src/
│   │   ├── app/                 # App Router pages
│   │   │   ├── page.tsx         # Homepage
│   │   │   ├── services/        # Service pages
│   │   │   ├── portfolio/       # Portfolio page
│   │   │   ├── about/           # About page
│   │   │   ├── contact/         # Contact page
│   │   │   ├── blog/            # Blog pages
│   │   │   └── careers/         # Careers page
│   │   ├── components/          # Shared components
│   │   ├── lib/                 # Utilities, API client
│   │   └── styles/              # Global styles
│   ├── tailwind.config.ts
│   └── package.json
│
├── backend/                     # Spring Boot Application
│   ├── src/main/java/
│   │   └── com/riyadvi/
│   │       ├── controller/      # REST controllers
│   │       ├── service/         # Business logic
│   │       ├── repository/      # JPA repositories
│   │       ├── model/           # Entity classes
│   │       ├── dto/             # Data transfer objects
│   │       └── config/          # Security, CORS config
│   ├── src/main/resources/
│   │   └── application.yml
│   └── pom.xml
│
└── README.md
```

## Implementation Phases

### Phase 1: Project Setup
1. Initialize Next.js frontend with TailwindCSS
2. Initialize Spring Boot backend with dependencies
3. Configure CORS, database connection
4. Set up project structure

### Phase 2: Backend Development
1. Create database models/entities
2. Create REST APIs for all resources
3. Implement file upload for careers
4. Implement email service for contact form
5. Add Swagger/OpenAPI documentation

### Phase 3: Frontend Development
1. Create layout, navigation, footer
2. Build Homepage (Hero, Services, Why Choose Us, Lead Magnet, Portfolio Preview, Testimonials)
3. Build Service pages (6 service pages)
4. Build Portfolio page with case studies
5. Build About page
6. Build Contact page with Calendly integration
7. Build Blog page
8. Build Careers page

### Phase 4: Features & Integration
1. WhatsApp chat widget
2. Calendly booking integration
3. Smooth animations (Framer Motion)
4. SEO metadata
5. Responsive design
6. Google Analytics + Meta Pixel setup

### Phase 5: Polish & Deploy
1. Performance optimization
2. Final testing
3. Deployment guides

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/services | Get all services |
| GET | /api/services/{slug} | Get service by slug |
| GET | /api/projects | Get portfolio projects |
| GET | /api/projects/{id} | Get project case study |
| GET | /api/testimonials | Get testimonials |
| GET | /api/blog | Get blog posts |
| GET | /api/blog/{slug} | Get single blog post |
| POST | /api/contact | Submit contact form |
| POST | /api/careers/apply | Submit job application |
| GET | /api/careers | Get job listings |
| GET | /api/lead-magnet | Download lead magnet |

## Branding
- **Colors:** Gold (#D4AF37), Black (#000000)
- **Fonts:** Inter (primary), Poppins (headings)
- **Tone:** Premium, Professional, Innovative

