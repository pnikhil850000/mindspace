# 🌿 MindSpace — Student Mental Health Support Platform

A frontend-only React application built for student mental wellness, peer support, and therapy session requests.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 🏗️ Tech Stack
- **React 18** (JavaScript / .jsx only)
- **React Router v6** (client-side routing)
- **Tailwind CSS** (styling + animations)
- **Vite** (build tool)
- **localStorage** (session request persistence)

## 📁 Folder Structure
```
src/
 ├── components/
 │    ├── Navbar.jsx           # Top navigation
 │    ├── ResourceCard.jsx     # Resource display card
 │    ├── DiscussionPost.jsx   # Discussion thread
 │    ├── SessionForm.jsx      # Therapy request form
 │    └── DisclaimerBanner.jsx # Safety disclaimer
 ├── pages/
 │    ├── RoleSelect.jsx       # Landing / role picker
 │    ├── StudentDashboard.jsx # Student home
 │    ├── AdminDashboard.jsx   # Admin overview
 │    ├── Resources.jsx        # Resource library
 │    ├── Discussions.jsx      # Peer support board
 │    └── RequestSession.jsx   # Book a session
 ├── data/
 │    └── mockData.js          # All mock content
 ├── App.jsx
 └── main.jsx
```

## 👥 Roles

| Role    | Access |
|---------|--------|
| Student | Dashboard, Resources (read), Discussions (post + reply), Session Request |
| Admin   | Dashboard (session review), Resources (CRUD), Discussions (monitor + remove) |

Switch roles anytime via the "Switch Role" button in the navbar.

## ⚠️ Disclaimer
This platform is for **educational/demo purposes only** and does not replace professional medical advice. No real data is transmitted or stored beyond the browser.

## 🌐 Deployment
Deploy instantly to **Vercel** or **Netlify**:
- Connect your repo
- Build command: `npm run build`
- Output directory: `dist`
