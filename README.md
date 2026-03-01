# ⚡ Madfo3 (مدفوع) - Fintech Payments App

Welcome to **Madfo3**, a high-performance, premium fintech mobile application built with React Native and Expo. This project has been designed for professional payment management with a focus on clean aesthetics and internationalization.

---

## 🏗️ Project Architecture & Handover

### 1. Folder Structure
*   `src/components`: UI Atomic units (Buttons, Inputs, Typography).
*   `src/screens`: Main application pages (Dashboard, Payments, Invoices, Customers).
*   `src/navigation`: Handles the app flow (Login -> Dashboard/Tabs).
*   `src/theme`: Centralized design system (Colors, Light/Dark mode logic).
*   `src/i18n`: Multi-language support (English & Arabic).
*   `src/constants`: Mock data used for the UI until the backend is ready.

### 2. Key Technology Stack
*   **React Native (Expo)**: Cross-platform mobile framework.
*   **TypeScript**: Ensures code reliability and prevents bugs.
*   **React Navigation**: Industry standard for smooth screen transitions.
*   **Lucide Icons**: Premium, consistent iconography.
*   **React Native Chart Kit**: Powering the revenue data visualizations.
*   **i18next**: Managing English and Arabic localizations.

---

## 🚀 How to Install & Run

Since Windows may restrict some scripts, use the following commands:

### Step 1: Install Dependencies
Run this if you just downloaded the project or cleared `node_modules`.
```bash
cmd /c npm install
```

### Step 2: Running the App
Choose your platform:

**A. Run on Web (Browser)**
```bash
cmd /c npx expo start --web
```

**B. Run on Mobile (Physical Phone - Recommended)**
1. Install the **Expo Go** app from the App Store (iOS) or Play Store (Android).
2. Run: `cmd /c npx expo start`
3. Scan the **QR Code** that appears in your terminal.

**C. Run on Emulator (Android Studio)**
1. Ensure your emulator is running.
2. Run: `cmd /c npx expo start --android`

---

## 📦 Exporting & Building

### 1. Fast Testing (APK/IPA via Expo)
The easiest way to share the app for testing without installing full development tools is via **Expo Development Builds**.
```bash
cmd /c npx expo run:android
```

### 2. Standard Build (Production)
To create a standalone APK for Android or an IPA for iOS, you use **EAS (Expo Application Services)**:
1. Install EAS CLI: `npm install -g eas-cli`
2. Login: `eas login`
3. Build for Android: `eas build --platform android`
4. Build for iOS: `eas build --platform ios`

---

## 💡 Developer Tips for Backend Integration

When you are ready to connect to your backend:
1.  **Mock Data**: Open `src/constants/mockData.ts` and replace the static arrays with API calls.
2.  **Authentication**: In `src/navigation/index.tsx`, there is an `isAuthenticated` state. You can hook this up to your Login logic.
3.  **Flash Messages**: Use the utility in `src/services/flashMessage.ts` to show "Success" or "Error" popups to your users.

---

## 🌍 Language Swapping
The app automatically detects your phone's language. To force Arabic or English, update the `lng` setting in `src/i18n/index.ts`.

---
*Created with ❤️ for Madfo3 Fintech.*
