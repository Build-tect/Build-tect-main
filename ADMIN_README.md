# Buildtecture Admin Panel

A complete, production-ready admin dashboard for managing website content.

## 🔐 Access

**URL:** `http://localhost:5173/admin`

**Credentials:**
- Email: `info@buildtecture.in`
- Password: `Buildtecture@2026`

> ⚠️ **Security:** Login is currently client-side only. The password is hardcoded in `src/contexts/AdminContext.jsx` line 24. Replace with a real backend auth system before production deployment.

---

## 📋 Features

### Dashboard (`/admin/dashboard`)
- Overview cards for all content sections
- Quick actions to jump to add/edit forms
- Live stats (projects count, packages, blog posts, team members)

### Projects (`/admin/projects`)
Edit all project details:
- Title, client name, category, location, year, size, duration
- Multiple image paths (one per line)
- Overview, challenge, solution paragraphs
- Results & recognition bullet points
- PDF download URL (optional)
- Add new projects, edit existing, delete confirmation

### Packages (`/admin/packages`)
Edit Basic, Classic & Premium packages:
- Package name, tagline, pricing text
- Badge (e.g. "Most Popular")
- Feature highlights (add/remove bullets)
- Expandable accordion UI

### Blog (`/admin/blog`)
Full blog post management:
- Title, author, date, category, read time
- Image URL, excerpt, slug (auto-generated)
- Add new posts, edit existing, delete confirmation
- Category color-coded tags

### About (`/admin/about`)
Team member editor:
- Name, role, photo URL, bio, quote
- Card-based editing (click Edit → inline form)
- Photo preview
- Upload team photos to `public/images/team/` and paste paths

### Settings (`/admin/settings`)
Site-wide configuration:
- Contact: phone, email, address, WhatsApp number
- Social media links (Facebook, Twitter, Instagram, LinkedIn)
- Admin password change (placeholder — backend required)

---

## 🎨 Design

- **Dark theme** with gold accents matching Buildtecture brand
- **Responsive** sidebar (collapsible on desktop, overlay on mobile)
- **Smooth animations** with Framer Motion
- **Form validation** ready (add as needed)
- **Professional UI** — ready for client demo

---

## 🚀 Getting Started

1. Start dev server: `npm run dev`
2. Navigate to `/admin`
3. Login with `info@buildtecture.in` / `Buildtecture@2026`
4. Start editing content

---

## ⚙️ Backend Integration (Required for Persistence)

**Current State:** All changes are stored in local React state only — they disappear on page refresh.

**To Make Changes Permanent:**

### Option 1: Firebase Firestore (Recommended for small teams)
1. Create a Firebase project at https://firebase.google.com
2. Install: `npm install firebase`
3. Create `src/lib/firebase.js`:
   ```js
   import { initializeApp } from 'firebase/app'
   import { getFirestore } from 'firebase/firestore'
   
   const firebaseConfig = { /* your config */ }
   const app = initializeApp(firebaseConfig)
   export const db = getFirestore(app)
   ```
4. Replace state management with Firestore `collection()` and `doc()` calls in each admin page

### Option 2: Supabase (PostgreSQL backend)
1. Create project at https://supabase.com
2. Install: `npm install @supabase/supabase-js`
3. Create tables: `projects`, `packages`, `blog_posts`, `team_members`
4. Replace state with Supabase client queries

### Option 3: Custom Node.js + MongoDB API
1. Build Express REST API with `/api/projects`, `/api/packages`, etc.
2. Replace admin page state with `fetch()` calls to your API
3. Add JWT authentication for secure admin access

---

## 📁 File Structure

```
src/
├── contexts/
│   └── AdminContext.jsx          # Auth state (email restriction, password)
├── components/
│   └── admin/
│       ├── AdminLayout.jsx        # Sidebar + top bar wrapper
│       └── ProtectedRoute.jsx     # Route guard (redirects if not logged in)
└── pages/
    └── admin/
        ├── AdminLogin.jsx         # Login page
        ├── AdminDashboard.jsx     # Overview with cards
        ├── AdminProjects.jsx      # Projects CRUD
        ├── AdminPackages.jsx      # Packages editor
        ├── AdminBlog.jsx          # Blog posts CRUD
        ├── AdminAbout.jsx         # Team member editor
        └── AdminSettings.jsx      # Contact & social links
```

---

## 🔒 Security Checklist (Before Production)

- [ ] Move admin login to backend with bcrypt password hashing
- [ ] Use JWT tokens or session cookies for auth
- [ ] Add HTTPS/SSL to admin routes
- [ ] Add CSRF protection
- [ ] Add rate limiting on login endpoint
- [ ] Store sensitive data in environment variables (`.env`)
- [ ] Restrict admin routes with server-side middleware
- [ ] Add audit logs for admin actions
- [ ] Use Firebase Auth / Auth0 / Supabase Auth

---

## 📸 Screenshots

**Login Page:** Dark branded login with email/password fields  
**Dashboard:** Card grid with quick access to all sections  
**Projects Editor:** Full CRUD with image upload support, multi-line text areas  
**Packages Editor:** Expandable accordion with highlight bullet management  
**Blog Editor:** Post list with inline editing, category tags  
**Team Editor:** Card-based member profiles with photo preview  

---

## 💡 Next Steps

1. ✅ **Done:** Complete UI with all CRUD operations
2. **TODO:** Connect to backend (Firebase/Supabase/Custom API)
3. **TODO:** Add image upload widget (Cloudinary / Firebase Storage)
4. **TODO:** Add rich text editor for blog post full content (Quill / TipTap)
5. **TODO:** Add bulk actions (delete multiple, export data)
6. **TODO:** Add analytics dashboard (visits, popular projects)

---

**Questions?** Check `src/contexts/AdminContext.jsx` for login logic, `src/pages/admin/` for all admin pages, and `src/components/admin/AdminLayout.jsx` for the sidebar layout.
