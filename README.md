# Youssef Ashraf (`LogWithJo`) — Portfolio

Personal developer portfolio showcasing full-stack web applications, technical stack, and a working contact form powered by Web3Forms. Built with a clean, dark-mode minimalist design inspired by Linear and Vercel.

## ✨ Features

- **Dark-mode minimalist UI** built with Tailwind CSS and `shadcn/ui`
- **Featured Projects section** with mini case studies (problem/solution summaries, tech badges, live demo & repo links)
- **Grouped Tech Stack** covering Frontend, Backend/Database, and Architecture/Tools
- **Working Contact Form** wired to **Web3Forms** with submission loading, success, and error states
- **One-click Copy Email** button with instant feedback
- **Fully responsive** across desktop, tablet, and mobile

## 🛠️ Tech Stack

- **Framework:** React, TypeScript, Vite
- **Styling:** Tailwind CSS, `shadcn/ui`
- **Icons:** `lucide-react`
- **Form Handling:** Web3Forms

## 🚀 Featured Projects

- **LandIt** — Full-stack job application & offer comparison tracker (`React 19`, `TypeScript`, `Supabase`, `PostgreSQL RLS`, `TanStack Query`)
- **Renue** — Dual-currency (EGP/USD) subscription manager built with Feature-Sliced Design (`React`, `TypeScript`, `FSD`, `Supabase`, `Zod`)
- **vite-tanstack-fsd-template** — Starter template with FSD, bilingual i18n (AR/EN), and Supabase Auth (`Vite`, `TypeScript`, `TanStack Router`, `shadcn/ui`)

## 📦 Local Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/LogWithJo/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the project root (see `.env.example`):

   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
   ```

4. **Start the development server**

   ```bash
   pnpm dev
   ```

5. **Build for production**
   ```bash
   pnpm build
   ```

## ⚙️ Customization

- **Personal photo:** Replace `public/profile.jpg` with your own image.
- **Projects, links & content:** Update `src/data/portfolio.ts`.
