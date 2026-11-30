
import React from "react";

import {
  Pressable,
  ImageBackground,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

export default function Welcome() {
  return (
    <Pressable
      style={styles.container}
      onPress={() => router.push("/login")}
    >
      <ImageBackground
        source={require("../game/assets/backgrounds/welcome.png")}
        style={styles.background}
        resizeMode="cover"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
});
