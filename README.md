# 🩺 MedBook — Doctor Appointment Booking System

A modern, full-stack web application for booking doctor appointments, built with **React**, **Node.js/Express**, and **Supabase**.

![MedBook](https://img.shields.io/badge/MedBook-Doctor%20Appointments-6366f1?style=for-the-badge)

---

## 🚀 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18 + Vite                     |
| Backend    | Node.js + Express.js                |
| Database   | Supabase (PostgreSQL)               |
| Auth       | Supabase Auth (Email/Password)      |
| Styling    | Custom CSS (Glassmorphism + Dark UI)|
| Deploy     | Vercel / Netlify                    |

---

## 📁 Project Structure

```
projeect11/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Navbar, Footer
│   │   ├── pages/          # Home, Login, Appointments, Contact
│   │   ├── lib/            # Supabase client
│   │   ├── App.jsx         # Main app with routing
│   │   └── App.css         # Full design system
│   ├── vercel.json         # Vercel SPA config
│   └── netlify.toml        # Netlify config
├── server/                 # Express backend
│   ├── routes/             # auth, appointments, contact
│   ├── middleware/          # JWT auth middleware
│   ├── index.js            # Server entry
│   └── vercel.json         # Vercel serverless config
└── README.md
```

---

## 🛠️ Setup Instructions

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Go to **Settings → API** and copy:
   - **Project URL** (e.g., `https://xxxx.supabase.co`)
   - **anon/public key**
   - **service_role key** (for server)

### 2. Create Database Tables

Run this SQL in **Supabase SQL Editor**:

```sql
-- Appointments table
CREATE TABLE appointments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  user_email TEXT,
  doctor_id INTEGER,
  doctor_name TEXT NOT NULL,
  specialty TEXT,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  reason TEXT DEFAULT '',
  status TEXT DEFAULT 'confirmed',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see their own appointments
CREATE POLICY "Users can view own appointments" ON appointments
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own appointments" ON appointments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own appointments" ON appointments
  FOR DELETE USING (auth.uid() = user_id);

-- Contacts table
CREATE TABLE contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Allow anyone to insert a contact message
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert contacts" ON contacts
  FOR INSERT WITH CHECK (true);
```

### 3. Setup Environment Variables

**Server** — Create `server/.env`:
```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
CLIENT_URL=http://localhost:5173
PORT=5000
```

**Client** — Create `client/.env`:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_URL=http://localhost:5000
```

### 4. Install & Run

```bash
# Install & start backend
cd server
npm install
npm run dev

# In another terminal — Install & start frontend
cd client
npm install
npm run dev
```

Frontend: [http://localhost:5173](http://localhost:5173)  
Backend API: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🌐 Deployment

### Deploy Frontend to Netlify
1. Push `client/` to a Git repo
2. Connect repo on [netlify.com](https://netlify.com)
3. Set build command: `npm run build`, publish dir: `dist`
4. Add env variables in Netlify dashboard

### Deploy Frontend to Vercel
1. Push `client/` to Git repo
2. Import on [vercel.com](https://vercel.com)
3. Vite auto-detected; add env variables

### Deploy Backend to Vercel
1. Push `server/` to a separate Git repo
2. Import on [vercel.com](https://vercel.com)
3. Add env variables; `vercel.json` handles serverless config

---

## ✨ Features

- 🔐 **Authentication** — Register & login with email/password
- 📅 **Appointment Booking** — Select doctor, date, time, and reason
- 🗑️ **Cancel Appointments** — Remove bookings with one click
- 📧 **Contact Form** — Send messages that save to database
- 🎨 **Premium Dark UI** — Glassmorphism, gradients, micro-animations
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop
- ⚡ **Fast** — Built with Vite for instant dev experience

---

## 📄 License

MIT License — feel free to use this project for learning or production! 🎉
