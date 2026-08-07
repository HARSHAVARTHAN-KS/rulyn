# Rulyn Educational Platform
**Rulyn** is a modern, interactive, and gamified educational platform that bridges the gap between students and teachers. It is designed as a full-stack web application featuring a rich, engaging learning environment for students and a powerful, analytics-driven dashboard for educators.
---
## 🌟 Core Portals
### 👩‍🎓 Student Portal (Gamified Learning)
The student experience is centered around gamification and interactive content to boost engagement and retention.
* **Story-Based Learning**: Students explore educational topics (e.g., Science, Math, Technology, Engineering) through engaging, bite-sized "stories."
* **Interactive Quizzes**: After reading stories, students complete quizzes to test their knowledge.
* **Gamification Engine**: Students earn XP, build daily streaks, level up, and unlock achievements/badges (e.g., *Quiz Champion*, *Science Whiz*).
* **Progress Tracking**: Personalized dashboards show daily progress, pending assignments, and subject-specific mastery.
* **Offline Readiness**: The frontend includes offline progress queuing (`syncManager`) that flushes updates (like completed stories or XP) back to the server once online.
### 👩‍🏫 Teacher Portal (Classroom Management & Analytics)
The teacher side acts as a comprehensive command center for managing classes and analyzing student performance.
* **Advanced Analytics**: Dashboards display "Learning Energy" (understanding, engagement, completion, participation) and concept mastery heat zones.
* **Content Studio**: Teachers have the tools to author custom educational stories, attach quizzes, and assign them to specific classes.
* **Student Journeys**: Allows tracking of individual student timelines, identifying top performers, and flagging students who need extra support.
* **Scheduling & Messaging**: Built-in interactive schedules for lessons and deadlines, plus a messaging center for communicating with students, parents, and groups.
* **Automated Reporting**: Generates class-level report metrics with CSV export functionality.
---
## 🛠️ Technology Stack
The project is structured as a monorepo containing distinct `frontend` and `backend` directories, leveraging modern web technologies.
### Frontend
- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling & UI**: Tailwind CSS (with `tailwindcss-animate`), Radix UI primitives, Lucide React (icons), and Framer Motion for micro-animations.
- **Data Fetching & State**: TanStack React Query (`@tanstack/react-query`).
- **Interactive Elements**: Three.js / React Three Fiber for 3D elements, and Recharts for data visualization in the teacher dashboards.
- **Routing**: React Router DOM (and Wouter).
### Backend
- **Runtime & Framework**: Node.js v20+ with Express.js
- **Database**: PostgreSQL
- **ORM / Database Client**: Prisma 
- **Validation**: Zod (for validating all incoming request bodies)
- **Security & Env**: Cors, Dotenv
### Authentication Strategy
The application employs a dual-authentication strategy to handle the different security contexts of its users:
- **Students**: Powered by **Clerk** (`@clerk/react` & `@clerk/backend`). The frontend receives a Clerk token that the backend validates.
- **Teachers**: Powered by a **Custom JWT** strategy utilizing `jsonwebtoken` and `bcryptjs` for standalone credential flow.
---
## 🗄️ Database Architecture
The PostgreSQL database (managed via Prisma) maps out a robust relational schema:
- **Users**: Separate `teachers` and `students` tables. 
- **Content**: `stories` and `quizzes` (support for both built-in content and teacher-authored content).
- **Gamification**: `badges`, `badge_progress`, and `story_progress`.
- **Classes**: `classes`, `assignments`, and `assignment_completions`.
- **Communication**: `schedule_events`, `conversations`, and `messages`.
## 🚀 Running the Project
The platform is designed to be run concurrently in a development environment:
1. **Backend**: Runs on `http://localhost:3000`, requiring a PostgreSQL connection string and Clerk/JWT secrets in its `.env`.
2. **Frontend**: Runs on `http://localhost:5173`, pulling from the backend via the `VITE_API_URL` environment variable.
