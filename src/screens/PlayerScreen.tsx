import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { usePlayerStore } from "../store/playerStore";
import { useQueueStore } from "../store/queueStore";
import SeekBar from "../components/SeekBar";

export default function PlayerScreen() {
  const {
    currentSong,
    isPlaying,
    togglePlay,
    position,
    setPosition,
    loadSong,
  } = usePlayerStore();

  const { nextSong, prevSong } = useQueueStore();

  if (!currentSong) return null;

  const skipForward = () => {
    setPosition(position + 10000);
  };

  const skipBackward = () => {
    setPosition(Math.max(position - 10000, 0));
  };

  const handleNext = () => {
    const next = nextSong();
    if (next) {
      loadSong(next);
    }
  };

  const handlePrevious = () => {
    const prev = prevSong();
    if (prev) {
      loadSong(prev);
    }
  };

  return (
    <LinearGradient
      colors={["#121212", "#000"]}
      style={{ flex: 1, padding: 25 }}
    >
      <Image
        source={{ uri: currentSong.image }}
        style={{
          width: 300,
          height: 300,
          borderRadius: 25,
          alignSelf: "center",
          marginTop: 60,
          shadowColor: "#1DB954",
          shadowOpacity: 0.6,
          shadowRadius: 25,
          shadowOffset: { width: 0, height: 10 },
        }}
      />

      <Text
        style={{
          color: "white",
          fontSize: 22,
          fontWeight: "bold",
          marginTop: 25,
          textAlign: "center",
        }}
      >
        {currentSong.name}
      </Text>

      <Text
        style={{
          color: "#aaa",
          textAlign: "center",
          marginTop: 5,
        }}
      >
        {currentSong.artists}
      </Text>

      <View style={{ marginTop: 30 }}>
        <SeekBar />
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
          marginTop: 40,
        }}
      >
        {/* PREVIOUS SONG */}
        <TouchableOpacity onPress={handlePrevious}>
          <Ionicons name="play-skip-back" size={28} color="white" />
        </TouchableOpacity>

        {/* BACK 10 SEC */}
        <TouchableOpacity onPress={skipBackward}>
          <Ionicons name="play-back" size={28} color="white" />
        </TouchableOpacity>

        {/* PLAY / PAUSE */}
        <TouchableOpacity
          onPress={togglePlay}
          style={{
            backgroundColor: "#1DB954",
            padding: 20,
            borderRadius: 50,
          }}
        >
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={30}
            color="white"
          />
        </TouchableOpacity>

        {/* FORWARD 10 SEC */}
        <TouchableOpacity onPress={skipForward}>
          <Ionicons name="play-forward" size={28} color="white" />
        </TouchableOpacity>

        {/* NEXT SONG */}
        <TouchableOpacity onPress={handleNext}>
          <Ionicons name="play-skip-forward" size={28} color="white" />
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}