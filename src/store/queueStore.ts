import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Song } from "../types/song";

interface QueueState {
  queue: Song[];
  currentIndex: number;
  shuffle: boolean;
  repeat: "off" | "all" | "one";

  addToQueue: (song: Song) => void;
  removeFromQueue: (id: string) => void;
  reorderQueue: (newQueue: Song[]) => void;
  setCurrentIndex: (index: number) => void;
  nextSong: () => Song | null;
  prevSong: () => Song | null;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  loadQueue: () => Promise<void>;
}

export const useQueueStore = create<QueueState>((set, get) => ({
  queue: [],
  currentIndex: 0,
  shuffle: false,
  repeat: "off",

  addToQueue: (song) => {
    const updated = [...get().queue, song];
    set({ queue: updated });
    AsyncStorage.setItem("queue", JSON.stringify(updated));
  },

  removeFromQueue: (id) => {
    const updated = get().queue.filter((s) => s.id !== id);
    set({ queue: updated });
    AsyncStorage.setItem("queue", JSON.stringify(updated));
  },

  reorderQueue: (newQueue) => {
    set({ queue: newQueue });
    AsyncStorage.setItem("queue", JSON.stringify(newQueue));
  },

  setCurrentIndex: (index) => set({ currentIndex: index }),

  nextSong: () => {
    const { queue, currentIndex, shuffle, repeat } = get();
    if (queue.length === 0) return null;

    if (repeat === "one") {
      return queue[currentIndex];
    }

    let nextIndex;

    if (shuffle) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else {
      nextIndex = currentIndex + 1;
    }

    if (nextIndex >= queue.length) {
      if (repeat === "all") {
        nextIndex = 0;
      } else {
        return null;
      }
    }

    set({ currentIndex: nextIndex });
    return queue[nextIndex];
  },

  prevSong: () => {
    const { queue, currentIndex } = get();
    if (queue.length === 0) return null;

    const prevIndex = currentIndex > 0 ? currentIndex - 1 : 0;
    set({ currentIndex: prevIndex });
    return queue[prevIndex];
  },

  toggleShuffle: () =>
    set((state) => ({ shuffle: !state.shuffle })),

  toggleRepeat: () =>
    set((state) => ({
      repeat:
        state.repeat === "off"
          ? "all"
          : state.repeat === "all"
          ? "one"
          : "off",
    })),

    
  loadQueue: async () => {
    const stored = await AsyncStorage.getItem("queue");
    if (stored) {
      set({ queue: JSON.parse(stored) });
    }
  },
}));