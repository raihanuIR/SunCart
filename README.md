# ☀️ SunCart – Summer Essentials Store

SunCart is a modern and premium summer essentials e-commerce application that allows users to browse summer products, view dynamic product details, authenticate securely (via Email/Password or Google OAuth), and manage their user profile.

---

## 🔗 Live & Reference Links

- **Live Deployment:** [https://sun-cart-eta.vercel.app/](https://sun-cart-eta.vercel.app/)
- **GitHub Repository:** [https://github.com/raihanuIR/SunCart](https://github.com/raihanuIR/SunCart)

---

## 📖 Project Overview

SunCart is built using **Next.js 16 (App Router)**. Styling and responsive layouts are constructed using **Tailwind CSS v4** and **DaisyUI v5** for a premium, clean design. Data persistence is managed via **MongoDB Atlas**, and user accounts are secured by **Better-Auth** (supporting both traditional Email/Password credentials and Google OAuth sign-in).

---

## 🛠️ Main Technologies Used

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **Styling & UI Components:** [Tailwind CSS v4](https://tailwindcss.com/) & [DaisyUI v5](https://daisyui.com/)
- **Database:** [MongoDB Atlas](https://www.mongodb.com/)
- **Authentication Engine:** [Better-Auth](https://www.better-auth.com/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Animations:** [Animate.css](https://animate.style/)

---

## ✨ Main Features

1. **Secure Authentication:**
   - Registration and login using Better-Auth.
   - Traditional Email/Password authentication.
   - **Google OAuth Sign-in** for seamless, one-click social authentication.
2. **Product Catalog & Dynamic Details:**
   - Responsive grid layout displaying summer gear items on the Home and Products directories.
   - Dynamic routing to load individual product details via unique IDs.
3. **Profile Management:**
   - Active user session visualization in the dashboard.
   - Update form to modify user display name and profile picture with dynamic database syncing.
4. **Premium Design & Animations:**
   - Fluid page load transitions using Animate.css.
   - Styled components and responsive navigation menus.
5. **100% Responsive Layout:**
   - Optimally formatted for mobile, tablet, and desktop views.

---

## 📦 Key Dependencies

Key dependencies extracted from `package.json`:
- **`better-auth`**: Secure authentication handler.
- **`@better-auth/mongo-adapter`**: Adapter connecting Better-Auth with MongoDB.
- **`mongodb`**: Connection client for MongoDB databases.
- **`animate.css`**: Preconfigured CSS animation classes.
- **`lucide-react`**: Icon set.
- **`react-toastify`**: Floating alert alerts for validation feedback.
- **`daisyui`**: CSS component utility library.

---

## 💻 How to Run Locally

Follow these steps to run SunCart on your local machine:

### 1. Clone the Repository
```bash
git clone https://github.com/raihanuIR/SunCart.git
cd SunCart
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory and configure the variables:
```env
# MongoDB Connection
MONGODB_URI=your_mongodb_connection_string

# Better Auth Configurations
BETTER_AUTH_SECRET=your_32_character_random_string
BETTER_AUTH_URL=http://localhost:3000

# Google OAuth Credentials
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### 4. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.
