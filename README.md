<div align="center">

  <h1>📦 Vendor Tracker</h1>
  <p><b>Enterprise Vendor Management, Workflow Onboarding & Event Check-In System</b></p>

  <p>
    <a href="https://vendor-tracker.vercel.app"><img src="https://img.shields.io/badge/Live_Demo-Vercel-black?style=for-the-badge&logo=vercel" alt="Live Demo"/></a>
    <img src="https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js"/>
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18"/>
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
    <img src="https://img.shields.io/badge/Redux_Toolkit-State-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux Toolkit"/>
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS"/>
  </p>

</div>

---

## 📌 Overview

**Vendor Tracker** is a full-featured vendor lifecycle and event tracking platform engineered with **Next.js 14**, **TypeScript**, and **Redux Toolkit**. Designed for operations teams and event managers, it streamlines vendor onboarding with multi-step stepper forms, automated OTP verification, dynamic check-in logging, and a centralized management dashboard.

---

## ✨ Key Features

- 📋 **End-to-End Vendor Onboarding**: Guided multi-step stepper workflow ensuring accurate data collection and compliance.
- 🔐 **Authentication & Secure OTP**: Role-based access control with secure email/mobile OTP verification routines.
- 🏢 **Centralized Activity Dashboard**: Real-time overview of active vendors, check-in status, event timelines, and alerts.
- 🎟️ **Event Check-In & Gate Management**: Instant check-in recording with timestamp logging and status updates.
- ⚡ **Centralized State Layer**: Global state management powered by **Redux Toolkit** (`@reduxjs/toolkit`) for responsive UI synchronization.
- 📱 **Mobile & Desktop Responsive**: Clean responsive layouts built with Tailwind CSS.

---

## 🏗️ Architecture & Directory Structure

```text
src/
├── app/
│   ├── api/           # API routes (setup, auth, OTP verification, check-in)
│   ├── (auth)/        # Authentication & OTP verification pages
│   └── dashboard/     # Operations dashboard & vendor tables
├── components/        # Reusable Stepper UI, Navbar, Vendor Cards, Modals
├── store/             # Redux Store configuration, eventSlice, vendorSlice
└── types/             # TypeScript definitions for Vendors, Events, and Auth
```

### **Core Stack**
* **Framework**: Next.js 14 (App Router)
* **Language**: TypeScript
* **State Management**: Redux Toolkit & React-Redux
* **Styling**: Tailwind CSS
* **Deployment**: Vercel

---

## 🚀 Quickstart & Local Setup

### 1. Prerequisites
- **Node.js**: v18.0 or higher
- **npm** / **yarn** / **pnpm**

### 2. Clone the Repository
```bash
git clone https://github.com/Kunal-Gupta28/Vendor-Tracker.git
cd Vendor-Tracker
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🌐 Live Deployment

* **Live Demo**: [https://vendor-tracker.vercel.app](https://vendor-tracker.vercel.app)

---

## 👤 Author

**Kunal Gupta**
* Website: [Portfolio](https://portfolio-website-chi-gilt.vercel.app)
* GitHub: [@Kunal-Gupta28](https://github.com/Kunal-Gupta28)
* Email: [kunal.gmail.91165@gmail.com](mailto:kunal.gmail.91165@gmail.com)
