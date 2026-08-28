# 🔥 Firebase Integration Guide for Buildtecture Admin Panel

This guide provides step-by-step instructions to connect the admin panel to Firebase Firestore for persistent data storage and Firebase Authentication for secure login.

---

## 📋 Prerequisites

- Firebase account (free tier is sufficient)
- Node.js and npm installed
- Admin panel code already pushed to GitHub

---

## 🚀 Step 1: Create Firebase Project

1. Go to **https://console.firebase.google.com**
2. Click **"Add project"**
3. Project name: `buildtecture-admin` (or any name)
4. Disable Google Analytics (optional, can enable later)
5. Click **"Create project"** and wait ~30 seconds

---

## 🔧 Step 2: Set Up Firebase in Your Project

### 2.1 Get Firebase Config

1. In Firebase Console, click the **⚙️ (Settings gear)** → **Project settings**
2. Scroll down to **"Your apps"** section
3. Click the **Web icon (`</>`)** to add a web app
4. App nickname: `Buildtecture Admin`
5. **Do NOT check "Firebase Hosting"** (we'll deploy separately)
6. Click **"Register app"**
7. **Copy the `firebaseConfig` object** — you'll need this shortly

It looks like this:
```js
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "buildtecture-admin.firebaseapp.com",
  projectId: "buildtecture-admin",
  storageBucket: "buildtecture-admin.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

### 2.2 Install Firebase SDK

Open terminal in your project folder:
```bash
cd "c:\Users\ADMIN\OneDrive\Desktop\hello\Build-tect-main"
npm install firebase
```

### 2.3 Create Firebase Config File

Create file: `src/lib/firebase.js`

```js
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// PASTE YOUR CONFIG HERE (from step 2.1)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Export services
export const auth = getAuth(app)
export const db = getFirestore(app)
```

**⚠️ Security Note:** For production, move config to `.env` file (see Step 7).

---

## 🔐 Step 3: Set Up Firebase Authentication

### 3.1 Enable Email/Password Auth

1. In Firebase Console, go to **Authentication** (left sidebar)
2. Click **"Get started"**
3. Click **"Sign-in method"** tab
4. Click **"Email/Password"**
5. Toggle **"Enable"** ON
6. Click **"Save"**

### 3.2 Add Admin User

1. Go to **Authentication** → **"Users"** tab
2. Click **"Add user"**
3. Email: `info@buildtecture.in`
4. Password: `Buildtecture@2026` (or your preferred secure password)
5. Click **"Add user"**

✅ This is now your real admin account!

---

## 💾 Step 4: Set Up Firestore Database

### 4.1 Create Database

1. In Firebase Console, go to **Firestore Database** (left sidebar)
2. Click **"Create database"**
3. Choose **"Start in production mode"** (we'll add security rules next)
4. Select location: **`asia-south1` (Mumbai)** or closest to Bangalore
5. Click **"Enable"**

### 4.2 Create Collections

Click **"Start collection"** and create these 4 collections:

**Collection 1: `projects`**
- Collection ID: `projects`
- Add first document:
  - Document ID: `mr-shridhar-residence` (or Auto-ID)
  - Add fields (click "+ Add field" for each):
    ```
    title          (string)   → "Mr. Shridhar Residence"
    category       (string)   → "Residential"
    location       (string)   → "Bangalore"
    year           (string)   → "2024"
    client         (string)   → "Mr. Shridhar"
    size           (string)   → "3 BHK, 2,500 sq ft"
    duration       (string)   → "8 months"
    images         (array)    → ["/Mr.Shridhar/living room.jpg"]
    overview       (string)   → "A beautifully designed..."
    challenge      (string)   → "Creating a cohesive..."
    solution       (string)   → "We designed distinct..."
    results        (array)    → ["Complete interior design"]
    pdf            (string)   → ""
    recognition    (string)   → ""
    slug           (string)   → "mr-shridhar-residence"
    ```

**Collection 2: `packages`**
- Collection ID: `packages`
- Add document with ID: `basic`
- Fields:
  ```
  name          (string)   → "Basic"
  tagline       (string)   → "Essential quality for smart budgets"
  price         (string)   → "Starting from ₹1,599/sq ft"
  badge         (string)   → ""
  highlights    (array)    → ["Architectural Layout (2D)", "Basic Elevation"]
  ```

**Collection 3: `blog_posts`**
- Collection ID: `blog_posts`
- Add document (auto-ID)
- Fields:
  ```
  title         (string)   → "Sustainable Architecture"
  excerpt       (string)   → "Explore the latest trends..."
  author        (string)   → "David Thompson"
  date          (string)   → "2024-01-15"
  category      (string)   → "Sustainability"
  image         (string)   → "https://images.unsplash.com/..."
  slug          (string)   → "sustainable-architecture"
  readTime      (string)   → "5 min read"
  ```

**Collection 4: `team_members`**
- Collection ID: `team_members`
- Add document (auto-ID)
- Fields:
  ```
  name          (string)   → "David Thompson"
  role          (string)   → "Founder & Lead Architect"
  image         (string)   → "https://images.unsplash.com/..."
  bio           (string)   → "20+ years of experience..."
  quote         (string)   → "Great architecture..."
  order         (number)   → 1
  ```

---

## 🔒 Step 5: Configure Security Rules

### 5.1 Firestore Rules

Go to **Firestore Database** → **Rules** tab.

Replace with:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Only authenticated admin can read/write
    match /{document=**} {
      allow read: if true;  // Public can read (for website)
      allow write: if request.auth != null && request.auth.token.email == 'info@buildtecture.in';
    }
  }
}
```

Click **"Publish"**.

**What this does:**
- Anyone can **read** data (needed for public website)
- Only `info@buildtecture.in` user can **write** (edit data via admin panel)

---

## 💻 Step 6: Update Admin Panel Code

### 6.1 Update `AdminContext.jsx`

Replace `src/contexts/AdminContext.jsx` with:

```jsx
import { createContext, useContext, useState, useEffect } from 'react'
import { auth } from '../lib/firebase'
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'

const AdminContext = createContext()

export function AdminProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user)
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const login = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password)
      return { success: true }
    } catch (err) {
      return { success: false, error: 'Invalid credentials or access denied.' }
    }
  }

  const logout = async () => {
    await signOut(auth)
  }

  const isAuthenticated = !!user

  return (
    <AdminContext.Provider value={{ isAuthenticated, user, login, logout, loading, adminEmail: user?.email }}>
      {!loading && children}
    </AdminContext.Provider>
  )
}

export const useAdmin = () => {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider')
  return ctx
}
```

### 6.2 Update `AdminProjects.jsx`

Replace the `useState(initialProjects)` and CRUD functions with Firestore:

```jsx
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../../lib/firebase'

// Inside component:
const [projects, setProjects] = useState([])
const [loading, setLoading] = useState(true)

// Load projects from Firestore
useEffect(() => {
  const loadProjects = async () => {
    const snap = await getDocs(collection(db, 'projects'))
    const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    setProjects(data)
    setLoading(false)
  }
  loadProjects()
}, [])

// Save (add or update)
const saveProject = async (updated) => {
  if (isAdding) {
    const docRef = await addDoc(collection(db, 'projects'), updated)
    setProjects(p => [...p, { ...updated, id: docRef.id }])
    setIsAdding(false)
  } else {
    await updateDoc(doc(db, 'projects', updated.id), updated)
    setProjects(p => p.map(x => x.id === updated.id ? updated : x))
    setEditingId(null)
  }
}

// Delete
const deleteProject = async (id) => {
  await deleteDoc(doc(db, 'projects', id))
  setProjects(p => p.filter(x => x.id !== id))
  setDeleteConfirm(null)
}
```

**Do the same for:**
- `AdminPackages.jsx` → collection: `packages`
- `AdminBlog.jsx` → collection: `blog_posts`
- `AdminAbout.jsx` → collection: `team_members`

---

## 🔐 Step 7: Environment Variables (Production Security)

### 7.1 Create `.env` file

Create `.env` in project root:
```
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=buildtecture-admin.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=buildtecture-admin
VITE_FIREBASE_STORAGE_BUCKET=buildtecture-admin.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
```

### 7.2 Update `firebase.js`

```js
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}
```

### 7.3 Add to `.gitignore`

```
.env
.env.local
```

**⚠️ NEVER commit `.env` to Git!**

For deployment (Vercel/Netlify), add env vars in their dashboard.

---

## 🧪 Step 8: Test Integration

1. Start dev server: `npm run dev`
2. Go to `http://localhost:5173/admin`
3. Login with `info@buildtecture.in` / `Buildtecture@2026`
4. Add a new project → check Firebase Console → should appear in `projects` collection
5. Edit the project → check Firebase → should update
6. Delete it → check Firebase → should be gone

✅ If all 3 work, integration is successful!

---

## 🚀 Step 9: Deploy to Production

### Option A: Vercel (Recommended)

1. Push code to GitHub
2. Go to **https://vercel.com** → login with GitHub
3. Import your `Build-tect-main` repo
4. **Environment Variables** → Add all `VITE_FIREBASE_*` vars from `.env`
5. Deploy
6. Your admin will be at: `https://your-site.vercel.app/admin`

### Option B: Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
  # Build dir: dist
  # Single-page app: Yes
  # GitHub deploys: No
npm run build
firebase deploy
```

Your site: `https://buildtecture-admin.web.app`

---

## 📊 Step 10: Monitor Usage

### Firebase Console Dashboards

**Authentication:**
- See who logged in and when
- Track failed login attempts

**Firestore:**
- Monitor read/write operations
- Check storage usage (free tier: 1GB)

**Usage Limits (Free Tier):**
- 50K reads/day
- 20K writes/day
- 20K deletes/day

✅ More than enough for a single admin editing content.

---

## 🛡️ Security Best Practices

1. **Enable 2FA** on Firebase account (Settings → Account)
2. **Restrict API key** (Firebase Console → Project Settings → API restrictions)
3. **Set up Firebase App Check** to prevent API abuse
4. **Regular backups**: Firestore → Import/Export (paid feature, or use scripts)
5. **Audit logs**: Check Firebase Console → Authentication → Users regularly

---

## 🐛 Troubleshooting

### "Permission denied" when writing
→ Check Firestore Rules allow your email  
→ Verify you're logged in (check Network tab for auth token)

### "Firebase not initialized"
→ Verify `firebase.js` is imported before use  
→ Check console for Firebase errors

### Data not updating in real-time
→ Add Firestore snapshot listeners:
```js
import { onSnapshot } from 'firebase/firestore'
useEffect(() => {
  const unsub = onSnapshot(collection(db, 'projects'), (snap) => {
    setProjects(snap.docs.map(d => ({ id: d.id, ...d.data() })))
  })
  return unsub
}, [])
```

### Login works locally but fails in production
→ Add production domain to Firebase Auth → Settings → Authorized domains

---

## 📞 Support Resources

- **Firebase Docs:** https://firebase.google.com/docs/web/setup
- **Firestore CRUD Guide:** https://firebase.google.com/docs/firestore/quickstart
- **Firebase Auth Guide:** https://firebase.google.com/docs/auth/web/start

---

## ✅ Checklist for Your Teammate

- [ ] Create Firebase project
- [ ] Enable Email/Password auth
- [ ] Add admin user (`info@buildtecture.in`)
- [ ] Create Firestore database
- [ ] Create 4 collections (projects, packages, blog_posts, team_members)
- [ ] Set Firestore security rules
- [ ] Install Firebase: `npm install firebase`
- [ ] Create `src/lib/firebase.js` with config
- [ ] Update `AdminContext.jsx` with Firebase Auth
- [ ] Update all admin pages with Firestore CRUD
- [ ] Create `.env` file (add to `.gitignore`)
- [ ] Test login + CRUD operations
- [ ] Deploy to Vercel/Netlify with env vars

**Estimated time:** 1-2 hours for first-time setup

---

**Questions?** Check the Firebase Console error logs or contact me.
