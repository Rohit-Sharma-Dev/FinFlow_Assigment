<<<<<<< HEAD
# Finance Dashboard

A complete personal finance dashboard built with React + Vite for tracking income, expenses, and savings insights. The app includes role-based UI controls (Viewer/Admin), interactive charts, dark mode, and persistent local data using Zustand.

## Tech Stack

- React (Vite)
- Tailwind CSS (Vite plugin)
- Recharts
- Zustand + persist middleware
- React Router DOM
- Framer Motion
- React Hot Toast

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Build production bundle:
   ```bash
   npm run build
   ```
4. Preview production build:
   ```bash
   npm run preview
   ```

## Features

- Dashboard with summary KPIs:
  - Total Balance
  - Total Income
  - Total Expenses
  - Savings Rate
- Charts:
  - 6-month balance trend (Line chart)
  - Expense category distribution (Pie chart)
  - Monthly income vs expense comparison (Bar chart)
- Transactions page:
  - Search and filter by type/category
  - Sort by date or amount
  - Full transactions table
  - Empty state handling
- Insights page:
  - Highest spending category
  - Biggest single expense
  - Average daily spend
  - Savings rate
  - Spending trend vs previous month
- Responsive layout:
  - Desktop sidebar navigation
  - Mobile bottom navigation
- Reusable UI components:
  - Card, Badge, Modal, Skeleton loaders
- Toast notifications for transaction actions

## Role Switching (Viewer/Admin)

Use the role dropdown in the navbar:

- **Viewer**
  - Can view all pages, charts, cards, and tables
  - Cannot add, edit, or delete transactions
- **Admin**
  - Can add new transactions
  - Can edit existing transactions
  - Can delete transactions

Role selection is persisted in localStorage.

## Dark Mode

- Toggle dark mode from the navbar button.
- The app uses Tailwind dark mode with class strategy (`dark` class on `html`).
- Theme preference is persisted in localStorage and restored on reload.

## Data Persistence

Transactions, filters, selected role, and app state are persisted locally with Zustand `persist`, so refreshes keep your latest data.
=======
# FinFlow_Assigment
A clean and responsive personal finance dashboard for tracking income, expenses, and spending patterns — with role-based access control, interactive charts, and real-time filtering.
>>>>>>> e720eaad754c3875e5bb1b8e3455f901a99acbbe
