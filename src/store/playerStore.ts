import { create } from "zustand";
import { Song } from "../types/song";
import * as audioService from "../services/audioService";
import { getSongById } from "../api/saavnApi";
import { AVPlaybackStatus } from "expo-av";
import { useQueueStore } from "./queueStore";

interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  position: number;
  duration: number;

  loadSong: (song: Song) => Promise<void>;
  togglePlay: () => Promise<void>;
  setPosition: (pos: number) => Promise<void>;
}
let isLoading = false;
export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentSong: null,
  isPlaying: false,
  position: 0,
  duration: 0,

loadSong: async (song) => {
  if (isLoading) return; // 🔥 Prevent double calls
  isLoading = true;

  try {
    const { queue, addToQueue, setCurrentIndex } =
      useQueueStore.getState();

    let index = queue.findIndex((s) => s.id === song.id);

    if (index === -1) {
      addToQueue(song);
      index = queue.length;
    }

    setCurrentIndex(index);

    const audioUrl = await getSongById(song.id);

    if (!audioUrl) {
      console.log("No audio URL found");
      isLoading = false;
      return;
    }

    await audioService.loadAndPlay(audioUrl, (status: any) => {
      if (!status.isLoaded) return;

      set({
        position: status.positionMillis ?? 0,
        duration: status.durationMillis ?? 0,
        isPlaying: status.isPlaying,
      });

      if (status.didJustFinish) {
        const { nextSong } = useQueueStore.getState();
        const next = nextSong();
        if (next) {
          get().loadSong(next);
        }
      }
    });

    set({
      currentSong: {
        ...song,
        url: audioUrl,
      },
    });
  } catch (error) {
    console.log("Load error:", error);
  }

  isLoading = false;
},
  togglePlay: async () => {
    const { isPlaying } = get();
    if (isPlaying) {
      await audioService.pause();
      set({ isPlaying: false });
    } else {
      await audioService.play();
      set({ isPlaying: true });
    }
  },

  setPosition: async (pos) => {
    await audioService.seek(pos);
    set({ position: pos });
  },
}));