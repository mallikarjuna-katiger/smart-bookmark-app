# 🔖 Smart Bookmark App

A full-stack bookmark manager built using Next.js (App Router), Supabase, and deployed on Vercel.

## 🚀 Live Demo
👉 https://your-vercel-url.vercel.app

---

## 🛠 Tech Stack

- Next.js (App Router)
- Supabase (Auth + Database + Realtime)
- Tailwind CSS
- Vercel (Deployment)

---

## ✨ Features

- Google OAuth Login
- Add bookmarks (Title + URL)
- Delete bookmarks
- Private bookmarks per user
- Row Level Security (RLS) enabled
- Realtime updates
- Responsive UI
- Production deployment

---

## 🔐 Database Security

Row Level Security policies ensure:
- Users can only view their own bookmarks
- Users can only insert their own bookmarks
- Users can only delete their own bookmarks

---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/your-username/smart-bookmark-app.git
cd smart-bookmark-app
npm install