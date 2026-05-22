# Aperture Mobile

AI CCTV Monitoring companion app built with React Native (Expo).

## Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your device (iOS or Android)

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npx expo start
   ```

## Running on Device

Scan the QR code with the Expo Go app (iOS: Camera app, Android: Expo Go app).

## Running on Simulator

- iOS Simulator: Press `i` in the terminal
- Android Emulator: Press `a` in the terminal

## Available Screens

| Screen | Description |
|--------|-------------|
| Sign In | Login and device pairing |
| Alerts Inbox | List of all camera alerts with filters |
| Alert Detail | Full detail view for a single alert |
| Cameras Grid | Grid of all configured cameras |
| Camera Live | Full-screen live camera feed with AI overlay |
| Settings | Notification preferences, account, device settings |
| Incoming Alert | Full-takeover modal for critical alerts |
| Lock Screen | iOS-style lock screen with push notifications |

## Tech Stack

- Expo SDK 52
- React Navigation v6
- expo-linear-gradient
- expo-blur
- react-native-svg
- Sora, DM Sans, DM Mono fonts
