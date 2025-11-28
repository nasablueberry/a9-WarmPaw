# 🐾 WarmPaws – Pet Care in Winter

A cozy winter companion platform designed for pet owners to ensure their furry friends stay warm, safe, and healthy during the cold season.

## 📋 Project Overview

WarmPaws is a single-page application (SPA) built with React and Tailwind CSS that helps pet owners explore local pet care services, winter pet clothing, grooming options, and expert tips — all in one friendly interface.

## 🌐 Live URL
 [(LINK)
](https://toytopia-543e9.web.app/)
## 🎯 Key Features

- ✅ **User Authentication**: Email/Password login & signup, Google OAuth, Password validation
- ✅ **Protected Routes**: Service details and profile pages only accessible when logged in
- ✅ **Service Booking**: Browse and book winter pet care services with real-time slot availability
- ✅ **User Profile**: View and update profile (name, email, photo)
- ✅ **Password Recovery**: Secure forgot password with email verification reset
- ✅ **Responsive Design**: Fully responsive on mobile, tablet, and desktop
- ✅ **Smooth Animations**: AOS (Animate On Scroll), Swiper carousel, and Framer Motion effects
- ✅ **Toast Notifications**: Real-time feedback for user actions
- ✅ **SPA Behavior**: No errors on route reloads, persistent navbar/footer



## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── FirebaseSetupBanner.jsx
│   ├── ProtectedRoute.jsx
│   ├── ServiceCard.jsx
│   └── ui/                    # Radix UI components
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── ForgotPassword.jsx
│   ├── MyProfile.jsx
│   ├── UpdateProfile.jsx
│   └── ServiceDetails.jsx
├── contexts/
│   └── AuthContext.jsx        # Authentication logic
├── firebase/
│   └── config.js              # Firebase config with env vars
├── data/
│   └── services.json          # Winter pet care services
├── styles/
│   └── globals.css
├── App.jsx
├── main.jsx
└── index.css
```


## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ for pet lovers during winter 2025**
