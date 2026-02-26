import React from "react";
import { View } from "react-native";
import Slider from "@react-native-community/slider";
import { usePlayerStore } from "../store/playerStore";
import { formatTime } from "../utils/formatTime";
import { Text } from "react-native";

export default function SeekBar() {
  const { position, duration, setPosition } = usePlayerStore();

  return (
    <View>
      <Slider
        minimumValue={0}
        maximumValue={duration}
        value={position}
        onSlidingComplete={setPosition}
      />
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Text>{formatTime(position)}</Text>
        <Text>{formatTime(duration)}</Text>
      </View>
    </View>
  );
}