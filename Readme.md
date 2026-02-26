# 🎵 KrishMusic

KrishMusic is a modern mobile music player built using **React Native + Expo**.
It allows users to search, play, manage, and organize songs with a smooth UI experience.

---

## ✨ Features

* 🔍 Search Songs from JioSaavn API
* ▶️ Play / Pause Music
* ⏭️ Next / Previous Song Navigation
* ⏩ 10s Forward / Backward Seek
* 📜 Queue Management

  * Add Songs
  * Remove Songs
  * Reorder Songs (Drag & Drop)
* 🔀 Shuffle Mode
* 🔁 Repeat Mode
* 📥 Offline Download Support
* 🎧 Background Playback
* 📌 Mini Player + Full Player Sync
* 💾 Queue Persistence (AsyncStorage)
* 🎨 Modern UI

---

## 🛠️ Tech Stack

* React Native (Expo SDK 54)
* TypeScript
* Zustand (State Management)
* Expo AV (Audio Playback)
* AsyncStorage
* Draggable FlatList
* EAS Build

---

## 📱 Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Krish7789/KrishMusic.git
cd KrishMusic
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Start Development Server

```bash
npx expo start
```

---

### 4️⃣ Run on Android

```bash
npx expo run:android
```

---

## 📦 APK Build

To generate APK:

```bash
eas build -p android --profile preview
```

Download APK from:

https://expo.dev

---

## 🔧 Environment Setup

Make sure you have:

* Node.js
* Expo CLI
* Android Studio (for local builds)

Install Expo CLI:

```bash
npm install -g expo-cli
```

Install EAS:

```bash
npm install -g eas-cli
```

Login:

```bash
eas login
```

---

## 📂 Project Structure

```
src/
 ├── api/
 ├── components/
 ├── screens/
 ├── store/
 ├── services/
 └── utils/
```

---

## 🚀 Future Improvements

* Playlist Support
* Lock Screen Controls
* Notification Controls
* Equalizer
* Cloud Sync

---

## 👨‍💻 Author

**Krish**
GitHub: https://github.com/Krish7789

---


