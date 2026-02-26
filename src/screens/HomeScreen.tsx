import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { searchSongs } from "../api/saavnApi";
import { Song } from "../types/song";
import SongItem from "../components/SongItem";
import { useNavigation } from "@react-navigation/native";


export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [songs, setSongs] = useState<Song[]>([]);

  useEffect(() => {
    loadSongs();
  }, []);

  const loadSongs = async () => {
    const data = await searchSongs("arijit", 1);
    setSongs(data);
  };

  return (
    <LinearGradient
      colors={["#0f0f0f", "#000"]}
      style={{ flex: 1 }}
    >
      <StatusBar barStyle="light-content" />
      

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
        
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 30,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
  <Image
    source={require("../../assets/icon.png")}
    style={{ width: 35, height: 35, marginRight: 10 }}
  />
  <Text style={{ color: "white", fontSize: 24, fontWeight: "bold" }}>
      KrishMusic
  </Text>
</View>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "bold",
              color: "white",
            }}
          >
            Discover
          </Text>
          

          <TouchableOpacity onPress={() => navigation.navigate("Search")}>
  <Ionicons name="search" size={24} color="white" />
</TouchableOpacity>
        </View>
<View
  style={{
    height: 1,
    backgroundColor: "#1a1a1a",
    marginBottom: 20,
  }}
/>
        <Text
          style={{
            color: "#aaa",
            fontSize: 16,
            marginBottom: 15,
          }}
        >
          Trending Now
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {songs.slice(0, 6).map((song) => (
            <TouchableOpacity key={song.id} style={{ marginRight: 15 }}>
              <Image
                source={{ uri: song.image }}
                style={{
                  width: 160,
                  height: 160,
                  borderRadius: 20,
                }}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* 🔥 LIST SECTION */}
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "600",
            marginVertical: 25,
          }}
        >
          Recommended
        </Text>

        {songs.map((song) => (
          <SongItem key={song.id} song={song} />
        ))}
      </ScrollView>
    </LinearGradient>
  );
}