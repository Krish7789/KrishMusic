import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Song } from "../types/song";
import { usePlayerStore } from "../store/playerStore";
import { useQueueStore } from "../store/queueStore";

export default function SongItem({ song }: { song: Song }) {
  const { loadSong, currentSong } = usePlayerStore();
  const { addToQueue, queue } = useQueueStore();

  const isActive = currentSong?.id === song.id;
  const isInQueue = queue.some((s) => s.id === song.id);

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 15,
        padding: 10,
        borderRadius: 16,
        backgroundColor: isActive ? "#1a1a1a" : "transparent",
      }}
    >
      {/* PLAY AREA */}
      <TouchableOpacity
        onPress={() => loadSong(song)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          flex: 1,
        }}
        activeOpacity={0.7}
      >
        <Image
          source={{ uri: song.image }}
          style={{
            width: 65,
            height: 65,
            borderRadius: 16,
          }}
        />

        <View style={{ marginLeft: 15, flex: 1 }}>
          <Text
            numberOfLines={1}
            style={{
              color: isActive ? "#1DB954" : "white",
              fontWeight: "600",
              fontSize: 15,
            }}
          >
            {song.name}
          </Text>

          <Text
            numberOfLines={1}
            style={{
              color: "#aaa",
              marginTop: 3,
              fontSize: 13,
            }}
          >
            {song.artists}
          </Text>
        </View>
      </TouchableOpacity>

      {/* ADD TO QUEUE BUTTON */}
      <TouchableOpacity
        onPress={() => addToQueue(song)}
        style={{ marginRight: 10 }}
        activeOpacity={0.7}
      >
        <Ionicons
          name={isInQueue ? "checkmark-circle" : "add-circle-outline"}
          size={22}
          color={isInQueue ? "#1DB954" : "#aaa"}
        />
      </TouchableOpacity>

      {/* MORE OPTIONS */}
      <TouchableOpacity activeOpacity={0.7}>
        <Ionicons
          name="ellipsis-vertical"
          size={20}
          color="#777"
        />
      </TouchableOpacity>
    </View>
  );
}