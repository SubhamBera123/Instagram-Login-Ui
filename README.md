# 📸 Instagram Login UI – React Frontend Project

A modern, responsive, and Instagram-inspired login, signup, and forgot password interface built using React, Vite, and Tailwind CSS (v4), with simulated authentication using browser localStorage.

---

## 🔹 Short Description

A frontend-only Instagram-style authentication UI built with React and Tailwind CSS, including login, signup, forgot password, theme toggle, and responsive layout.

---

## 📖 Project Overview

This project recreates the Instagram authentication interface (Login, Signup, and Forgot Password screens) using modern frontend technologies.

It focuses on:

- clean UI design similar to Instagram
- responsive layout for different screen sizes
- light and dark theme support
- frontend-only authentication simulation using `localStorage`
- structured and reusable React components

The project is intended for learning purposes and frontend interview preparation.

---

## ✨ Key Features

- Instagram-like UI and layout
- Login, Signup and Forgot Password screens
- Light / Dark theme toggle
- Responsive design (desktop & mobile friendly)
- Phone preview frame (visible on large screens)
- Form validation using `react-hook-form`
- Simulated authentication using browser localStorage
- Error handling and user feedback
- App Store and Play Store download buttons
- Clean component-based architecture

---

## 🛠 Tech Stack / Tools Used

- **React 18**
- **Vite**
- **Tailwind CSS v4**
- **@tailwindcss/vite**
- **react-hook-form**
- **JavaScript (ES6+)**
- **Browser localStorage**

---

## 🗂 Project Structure

src/
│
├── components/
│ ├── LoginCard.jsx
│ ├── SignupCard.jsx
│ ├── ForgotCard.jsx
│ ├── ThemeToggle.jsx
│ ├── PhoneFrame.jsx
│ └── AppStoreButton.jsx
│
├── pages/
│ ├── LoginPage.jsx
│ ├── SignupPage.jsx
│ └── ForgotPage.jsx
│
├── App.jsx
├── main.jsx
└── index.css

## ⚙️ How It Works (Application Workflow)

1. Application starts from `main.jsx`
2. `App.jsx` controls:
   - current page (login / signup / forgot)
   - global theme (light / dark)
3. Based on the selected page:
   - `LoginPage`, `SignupPage`, or `ForgotPage` is rendered
4. Each page loads its corresponding card component:
   - `LoginCard`
   - `SignupCard`
   - `ForgotCard`
5. Forms are handled using `react-hook-form`
6. User data is stored and read from:
   - `localStorage`
7. UI reacts instantly to:
   - validation errors
   - login / signup results
   - theme changes

## 🧑‍💻 Installation and Setup Instructions

1. Navigate into the project folder:
   `cd instagram-login-ui`
2. Install dependencies:
   `npm install`

## ▶️ How to Run the Project Locally
 - Start the development server using:
   `npm run dev`
 - Open the browser and visit:
   `http://localhost:5173`  


## 🧭 Usage Instructions

### 🔐 Login

- Enter your **email, phone number, or username**.
- Enter your **password**.
- Click the **Log in** button.
- The credentials are validated using data stored in the browser **localStorage**.

---

### 📝 Signup

- Click **Sign up for Instagram**.
- Enter the following details:
  - Mobile number or email
  - Full name
  - Username
  - Password
- Click **Sign up** to create a new account.
- The user data is stored in the browser **localStorage**.

---

### 🔁 Forgot Password

- Click **Forgot password?**
- Enter your **email, phone number, or username**.
- If the account exists, a mock success message is shown.

---

### 🌗 Theme Toggle

- Use the toggle button at the **top-right corner** to switch between **light** and **dark** modes.



## 📸 Screenshots

### 🔆 Light Mode – Login Page
![Light Mode Login](screenshots/UiLight.png)

### 🌙 Dark Mode – Login Page
![Dark Mode Login](screenshots/UiDark.png)



## ⚠️ Limitations / Known Issues

- Authentication is simulated using browser `localStorage` only.
- Passwords are stored in plain text (only for demonstration purposes).
- No real email or SMS is sent.
- No backend server or database is used.
- Clearing browser storage will remove all user accounts.
