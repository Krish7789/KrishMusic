import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { searchSongs } from "../api/saavnApi";
import { Song } from "../types/song";
import SongItem from "../components/SongItem";
import { useNavigation } from "@react-navigation/native";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState<Song[]>([]);
  const navigation = useNavigation();

  const handleSearch = async (text: string) => {
    setQuery(text);
    if (text.length > 2) {
      const data = await searchSongs(text, 1);
      setSongs(data);
    }
  };

  return (
    <LinearGradient
      colors={["#0f0f0f", "#000"]}
      style={{ flex: 1, padding: 20 }}
    >
      {/* HEADER */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>

        <TextInput
          placeholder="Search songs..."
          placeholderTextColor="#777"
          value={query}
          onChangeText={handleSearch}
          autoFocus
          style={{
            flex: 1,
            marginLeft: 15,
            backgroundColor: "#1a1a1a",
            borderRadius: 12,
            padding: 12,
            color: "white",
          }}
        />
      </View>

      <FlatList
        data={songs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <SongItem song={item} />}
      />
    </LinearGradient>
  );
}