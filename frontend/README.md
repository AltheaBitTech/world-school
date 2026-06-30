# The World School, Washim — Frontend

A premium, interactive web application for **The World School, Washim**, built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

---

## 🌟 Key Features

- **Dynamic School Gallery:** Scans asset paths dynamically to present all actual school photographs inside a responsive lightbox system.
- **Grouped Navigation Structure:** An organized navbar grouping 11 distinct pages into 6 clear top-level dropdown categories.
- **Dedicated Leadership Desk Pages:** Personal profile detail routes (`/desk/:id`) showing biographical backgrounds, credentials, direct mail links, and contact options for school directors and principals.
- **CBSE Affiliation Showcase:** Fully highlights verified CBSE certification and standards.
- **Interactive UI Components:** Smooth carousel banner selectors, custom contact forms, dynamic campus maps, and responsive layouts.

---

## 🛠️ Technology Stack

- **Framework:** React 19 (TypeScript)
- **Build System & Dev Server:** Vite 6
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Router:** React Router DOM 7

---

## 📁 Project Directory Structure

```text
frontend/
├── public/                # Static public assets (PDFs, photographs, AI staff headshots)
├── src/
│   ├── assets/            # Local SVGs, brand logos, and media files
│   ├── components/        # Reusable global layouts (Navbar, Footer, FloatingWidgets)
│   ├── data/              # Leadership profiles configuration (staff.ts)
│   ├── pages/             # Core page view modules:
│   │   ├── Home.tsx       # Campus highlights, programs overview, testimonials, events
│   │   ├── About.tsx      # School vision, mission, core values, director messages
│   │   ├── Academics.tsx  # Board guidelines, class categories, curriculum parameters
│   │   ├── Desk.tsx       # Personal biography views for leadership
│   │   ├── Gallery.tsx    # Photographic lightbox gallery
│   │   └── ...            # Career, admissions, transport, events, contact forms
│   ├── App.tsx            # Routes registration and layout setup
│   └── main.tsx           # React DOM initialization mount
```

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have **Node.js** (v18 or higher) installed on your system.

### 2. Installation
Navigate to the `frontend/` directory and install dependencies:
```bash
npm install
```

### 3. Run Development Server
Start the local server with hot module replacement (HMR):
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser.

### 4. Build for Production
To bundle the client assets for production:
```bash
npm run build
```
The compiled output will be generated inside the `dist/` directory.
