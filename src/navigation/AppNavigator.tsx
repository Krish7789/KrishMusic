import React from "react";
import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import PlayerScreen from "../screens/PlayerScreen";
import MiniPlayer from "../components/MiniPlayer";
import SearchScreen from "../screens/SearchScreen";


const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <View style={{ flex: 1, backgroundColor: "#000" }}>
        <Stack.Navigator
          screenOptions={{
            headerShown: false, // 🔥 REMOVE UGLY DEFAULT NAVBAR
          }}
        >
         
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Player" component={PlayerScreen} />
          <Stack.Screen name="Search" component={SearchScreen} />
        </Stack.Navigator>
         <MiniPlayer/>
      </View>
    </NavigationContainer>
  );
}