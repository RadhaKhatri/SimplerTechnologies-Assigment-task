# Simpler Frontend Tasks (React + Vite)

Implements:
1) **Sign-Up Page** with basic validation (name, email, password).  
2) **Responsive Navigation Bar** with links: Home, About, Contact.  
3) **`<UserCard />`** component that accepts `name` and `email` as props.

## Run locally
```bash
# 1) Install Node.js 18+
# 2) Install deps
npm install

# 3) Start dev server
npm run dev

# 4) Open the local URL printed in the terminal
```

All UI code is inside `src/`.
- `components/NavBar.jsx` — responsive nav (desktop + mobile)
- `components/SignUp.jsx` — form with client-side validation
- `components/UserCard.jsx` — card-style component
- `App.jsx` integrates everything