
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ImageBackground,
} from "react-native";

import { router } from "expo-router";

export default function MainMenu() {
  return (
    <ImageBackground
      source={require("../game/assets/backgrounds/auth-background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      <View style={styles.container}>

        <View style={styles.menuPanel}>

          {/* GAME TITLE */}

          <Text style={styles.title}>
            SociaLyfe
          </Text>

          <Text style={styles.subtitle}>
            Choose Your Adventure, Matey!
          </Text>

          {/* NEW GAME */}

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push("/")}
          >
            <Text style={styles.buttonText}>
              NEW GAME
            </Text>
          </TouchableOpacity>

          {/* LOAD GAME */}

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              Alert.alert(
                "Load Game",
                "Saved games are not available yet."
              )
            }
          >
            <Text style={styles.buttonText}>
              LOAD GAME
            </Text>
          </TouchableOpacity>

          {/* BACK BUTTON */}

          <TouchableOpacity
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>
              BACK
            </Text>
          </TouchableOpacity>

        </View>

      </View>

    </ImageBackground>
  );
}

const styles = StyleSheet.create({

  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  menuPanel: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#e2b27e",
    borderWidth: 4,
    borderColor: "#252525",
    borderRadius: 8,
    padding: 30,
    alignItems: "center",
  },

  title: {
    fontSize: 42,
    fontWeight: "900",
    color: "#704018",
    textAlign: "center",
    marginBottom: 10,
    textShadowColor: "#f2d39b",
    textShadowOffset: {
      width: 2,
      height: 2,
    },
    textShadowRadius: 2,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#252525",
    textAlign: "center",
    marginBottom: 35,
  },

  button: {
    backgroundColor: "#d4a16c",
    borderWidth: 2,
    borderColor: "#252525",
    padding: 18,
    width: "100%",
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 18,
  },

  buttonText: {
    color: "#252525",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 2,
  },

  backText: {
    color: "#704018",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 15,
    textAlign: "center",
  },

});
