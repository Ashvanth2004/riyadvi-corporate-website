# riyadvi-corporate-website
# Riyadvi Software Technologies Website

A modern, responsive company website developed as part of a Full Stack Developer interview assignment.

---

## Features

- Modern UI
- Responsive Design
- Homepage
- Service Pages
- Portfolio
- About Us
- Contact Form
- Careers Page
- Blog
- PostgreSQL Database
- Spring Boot REST API
- Email Integration
- SEO Optimized

---

## Tech Stack

### Frontend

- Next.js
- React.js
- Tailwind CSS

### Backend

- Spring Boot
- Spring Web
- Spring Data JPA

### Database

- PostgreSQL

### Deployment

- Frontend: Vercel
- Backend: Render

---

## Project Structure

frontend/
backend/
database/

---

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/riyadvi-website.git
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Runs on

```
http://localhost:3000
```

---

### Backend

```bash
cd backend

mvn spring-boot:run
```

Runs on

```
http://localhost:8080
```

---

### PostgreSQL Configuration

Create a database

```
riyadvi_db
```

Update

```
application.properties
```

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/riyadvi_db
spring.datasource.username=postgres
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
```

---

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/services | Get Services |
| GET | /api/portfolio | Get Portfolio |
| POST | /api/contact | Submit Contact Form |
| GET | /api/blogs | Get Blogs |
| GET | /api/careers | Get Jobs |

---

## Screenshots

(Add screenshots here)

---

## Deployment

Frontend

```
https://your-project.vercel.app
```

Backend

```
https://your-backend.onrender.com
```

---

## Author

Ashvanth
