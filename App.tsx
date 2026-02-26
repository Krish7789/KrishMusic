import React, { useEffect } from "react";
import AppNavigator from "./src/navigation/AppNavigator";
import { initAudio } from "./src/services/audioService";

export default function App() {
  useEffect(() => {
    const setup = async () => {
      try {
        await initAudio();
      } catch (e) {
        console.log("Audio init failed", e);
      }
    };

    setup();
  }, []);

  return <AppNavigator />;
}