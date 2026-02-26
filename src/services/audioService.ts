import { Audio, AVPlaybackStatus } from "expo-av";

let sound: Audio.Sound | null = null;

export const initAudio = async () => {
  await Audio.setAudioModeAsync({
    staysActiveInBackground: true,
    playsInSilentModeIOS: true,
    shouldDuckAndroid: true,
  });
};

const unloadCurrentSound = async () => {
  if (sound) {
    try {
      await sound.stopAsync();
      await sound.unloadAsync();
    } catch (error) {
      console.log("Unload error:", error);
    }
    sound = null;
  }
};

export const loadAndPlay = async (
  uri: string,
  onStatusUpdate: (status: AVPlaybackStatus) => void
) => {
  try {
    await unloadCurrentSound();

    const { sound: newSound } = await Audio.Sound.createAsync(
      { uri },
      { shouldPlay: true },
      onStatusUpdate
    );

    sound = newSound;
  } catch (error) {
    console.log("Audio load error:", error);
  }
};

export const play = async () => {
  try {
    await sound?.playAsync();
  } catch (error) {
    console.log("Play error:", error);
  }
};

export const pause = async () => {
  try {
    await sound?.pauseAsync();
  } catch (error) {
    console.log("Pause error:", error);
  }
};

export const seek = async (position: number) => {
  try {
    await sound?.setPositionAsync(position);
  } catch (error) {
    console.log("Seek error:", error);
  }
};