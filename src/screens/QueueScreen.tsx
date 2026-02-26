import React, { useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from "react-native";
import DraggableFlatList, {
  RenderItemParams,
} from "react-native-draggable-flatlist";
import { Ionicons } from "@expo/vector-icons";
import { useQueueStore } from "../store/queueStore";
import { usePlayerStore } from "../store/playerStore";
import { LinearGradient } from "expo-linear-gradient";
import { Song } from "../types/song";

export default function QueueScreen() {
  const {
    queue,
    reorderQueue,
    removeFromQueue,
    currentIndex,
    setCurrentIndex,
  } = useQueueStore();

  const { loadSong, currentSong } = usePlayerStore();

  useEffect(() => {
    // Sync index when song changes
    if (currentSong) {
      const index = queue.findIndex(
        (s) => s.id === currentSong.id
      );
      if (index !== -1) {
        setCurrentIndex(index);
      }
    }
  }, [currentSong]);

  const renderItem = ({
    item,
    drag,
    isActive,
    getIndex,
  }: RenderItemParams<Song>) => {
    const index = getIndex();
    const isPlaying = currentIndex === index;

    return (
      <TouchableOpacity
        onLongPress={drag}
        onPress={() => loadSong(item)}
        activeOpacity={0.9}
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: 15,
          borderRadius: 16,
          marginBottom: 10,
          backgroundColor: isActive
            ? "#1a1a1a"
            : isPlaying
            ? "#1DB95420"
            : "#111",
        }}
      >
        <Ionicons
          name="reorder-three"
          size={24}
          color="#777"
          style={{ marginRight: 10 }}
        />

        <Image
          source={{ uri: item.image }}
          style={{
            width: 55,
            height: 55,
            borderRadius: 12,
          }}
        />

        <View style={{ flex: 1, marginLeft: 15 }}>
          <Text
            numberOfLines={1}
            style={{
              color: isPlaying ? "#1DB954" : "white",
              fontWeight: "600",
            }}
          >
            {item.name}
          </Text>
          <Text
            numberOfLines={1}
            style={{ color: "#aaa", marginTop: 3 }}
          >
            {item.artists}
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => removeFromQueue(item.id)}
        >
          <Ionicons
            name="trash-outline"
            size={20}
            color="#ff4444"
          />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <LinearGradient
      colors={["#121212", "#000"]}
      style={{ flex: 1, padding: 20 }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        Your Queue
      </Text>

      <DraggableFlatList
        data={queue}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        onDragEnd={({ data }) => reorderQueue(data)}
      />
    </LinearGradient>
  );
}