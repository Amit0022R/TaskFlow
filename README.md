# TaskFlow 🚀

TaskFlow is a modern, minimal, and premium Project Management Dashboard built with **Next.js 15+**, **TypeScript**, and **Tailwind CSS**. It features Role-Based Access Control (RBAC) and a clean component-based architecture.

## ✨ Features

- **Project Management**: Create and track multiple projects with ease.
- **Task Tracking**: Manage tasks within projects with status updates (Todo, In Progress, Done).
- **Role-Based Access Control (RBAC)**:
  - **ADMIN**: Can create projects, create tasks, and update task statuses.
  - **MEMBER**: Read-only access to view projects and tasks.
- **Seamless Auth**: Integrated with **Clerk** for secure user management and authentication.
- **Auto-Sync**: Automatically syncs Clerk users to the database on first login.
- **Modern UI**: Sleek dark-mode aesthetic with premium typography and responsive design.

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Auth**: [Clerk](https://clerk.com/)
- **Database**: [PostgreSQL](https://www.postgresql.org/) (via Supabase)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd taskflow
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory and add the following:

```env
# Clerk Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_pub_key
CLERK_SECRET_KEY=your_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/

# Database
DATABASE_URL="postgresql://user:password@host:port/dbname?sslmode=require"
```

### 4. Setup Prisma
```bash
npx prisma generate
npx prisma db push
```

### 5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 🔑 Role Logic

- **First Registered User**: Automatically becomes an `ADMIN`.
- **Subsequent Users**: Automatically become `MEMBER` with read-only access.
- **Backend Enforcement**: All mutation APIs (POST/PATCH) have server-side checks to prevent unauthorized actions.

## 📂 Project Structure

```
components/dashboard/     # Reusable UI components
app/api/                  # Backend API routes (RBAC protected)
app/dashboard/            # Main application dashboard
app/page.tsx              # Modern landing page
prisma/                   # Database schema and configuration
```

---
Built with ❤️ by [TaskFlow Team]
