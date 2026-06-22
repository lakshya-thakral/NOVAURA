# NOVAURA

A premium, high-aesthetic e-commerce web application featuring minimalist tech and smart home devices. Built with React (Vite), vanilla CSS, and integrated with Firebase Authentication and Cloud Firestore.

## Features

- **Premium UI/UX**: Dark mode by default, glassmorphic layout, glowing cards, and micro-animations.
- **Product Catalog**: Seamless, instant client-side filtering across categories (Audio, Smart Home, Wearables, Desk Setup).
- **Interactive Shopping Cart**: Dynamic tax and subtotal calculation, quantity adjustment, and item removal.
- **Secure Authentication**: Built-in Email/Password sign-up and login utilizing Firebase Authentication.
- **Firestore Checkouts**: Submits orders directly to a secure Firebase Firestore database with support for cash-on-delivery (COD) or mock order validation.
- **User Order History**: Enables logged-in users to review past order statuses, dates, and itemized logs.

## Setup and Installation

### 1. Install Dependencies
Run the following command in the project root to install the required packages (`firebase`, `lucide-react`, `react`, etc.):
```bash
npm install
```

### 2. Configure Firebase
The app is pre-configured to connect to a Firestore database and authentication service. You can customize the credentials in `src/firebase.js` if you wish to link it to your own Firebase Project:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};
```

### 3. Run Locally
Start the local development server:
```bash
npm run dev
```

### 4. Build for Production
Create an optimized production bundle:
```bash
npm run build
```

---

## Database Rules and Indexing

To deploy index and security configurations to Firebase, run:
```bash
firebase deploy --only firestore
```

- **Security Rules (`firestore.rules`)**: Configured to restrict user profiles to owner-only read/write access. Orders can be created by anyone, but order history read requests are restricted to the matching authenticated account.
- **Indexes (`firestore.indexes.json`)**: Configured with a composite index for sorting orders (`userId` ascending, `createdAt` descending).
