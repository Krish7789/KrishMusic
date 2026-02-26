import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { usePlayerStore } from "../store/playerStore";
import { useNavigation } from "@react-navigation/native";

export default function MiniPlayer() {
  const { currentSong, isPlaying, togglePlay } = usePlayerStore();
  const navigation = useNavigation<any>();

  if (!currentSong) return null;

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate("Player")}
      style={{
  position: "absolute",
  bottom: 25,
  left: 20,
  right: 20,
  backgroundColor: "#1c1c1e",
  borderRadius: 25,
  padding: 15,
  flexDirection: "row",
  alignItems: "center",
  elevation: 15,
}}
    >
      <Image
        source={{ uri: currentSong.image }}
        style={{ width: 50, height: 50, borderRadius: 12 }}
      />

      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={{ color: "white" }}>
          {currentSong.name}
        </Text>
        <Text style={{ color: "#aaa", fontSize: 12 }}>
          {currentSong.artists}
        </Text>
      </View>

      <TouchableOpacity onPress={togglePlay}>
        <Ionicons
          name={isPlaying ? "pause" : "play"}
          size={24}
          color="white"
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}