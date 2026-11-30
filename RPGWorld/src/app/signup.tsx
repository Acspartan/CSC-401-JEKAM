
import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ImageBackground,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { router } from "expo-router";
import { supabase } from "../../lib/supabase";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);

  const handleSignUp = async () => {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim();

    if (
      !normalizedEmail ||
      !normalizedUsername ||
      !password ||
      !confirmPassword
    ) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password,
        options: {
          data: {
            username: normalizedUsername,
          },
        },
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      if (data.session) {
        router.replace("/main-menu");
      } else {
        setAccountCreated(true);
        setMessage(
          "Account request submitted! Check your email for a confirmation link, then return to Sign In."
        );
      }
    } catch (error) {
      console.error("Supabase signup error:", error);
      setMessage(
        "Could not connect to the server. Check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require("../game/assets/backgrounds/auth-background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.signupPanel}>

            <Text style={styles.title}>
              SociaLyfe
            </Text>

            <Text style={styles.subtitle}>
              Join the Crew, Matey!
            </Text>

            <Text style={styles.label}>
              Username
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Choose your username"
              placeholderTextColor="#777"
              autoCapitalize="none"
              autoCorrect={false}
              value={username}
              onChangeText={(text) => {
                setUsername(text);
                setMessage("");
              }}
              editable={!loading && !accountCreated}
            />

            <Text style={styles.label}>
              Email
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#777"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setMessage("");
              }}
              editable={!loading && !accountCreated}
            />

            <Text style={styles.label}>
              Password
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Create a password"
              placeholderTextColor="#777"
              secureTextEntry
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setMessage("");
              }}
              editable={!loading && !accountCreated}
            />

            <Text style={styles.label}>
              Confirm Password
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Confirm your password"
              placeholderTextColor="#777"
              secureTextEntry
              value={confirmPassword}
              onChangeText={(text) => {
                setConfirmPassword(text);
                setMessage("");
              }}
              editable={!loading && !accountCreated}
            />

            {message ? (
              <Text
                style={[
                  styles.message,
                  accountCreated && styles.successMessage,
                ]}
              >
                {message}
              </Text>
            ) : null}

            {!accountCreated ? (
              <TouchableOpacity
                style={[
                  styles.button,
                  loading && styles.disabledButton,
                ]}
                onPress={handleSignUp}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#252525" />
                ) : (
                  <Text style={styles.buttonText}>
                    JOIN THE CREW
                  </Text>
                )}
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.button}
                onPress={() => router.replace("/login")}
              >
                <Text style={styles.buttonText}>
                  GO TO SIGN IN
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={() => router.replace("/login")}
            >
              <Text style={styles.link}>
                Already part of the crew? Log In
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push("/welcome")}
            >
              <Text style={styles.backLink}>
                Back to Title Screen
              </Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  signupPanel: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#e2b27e",
    borderWidth: 4,
    borderColor: "#252525",
    borderRadius: 8,
    padding: 25,
  },

  title: {
    fontSize: 40,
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
    fontSize: 19,
    fontWeight: "bold",
    color: "#252525",
    textAlign: "center",
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#252525",
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#fffaf2",
    borderWidth: 1,
    borderColor: "#252525",
    borderRadius: 6,
    padding: 12,
    marginBottom: 18,
    color: "#252525",
    fontSize: 16,
  },

  message: {
    color: "#8b1e1e",
    textAlign: "center",
    marginBottom: 15,
    fontSize: 14,
    fontWeight: "bold",
  },

  successMessage: {
    color: "#24542b",
  },

  button: {
    backgroundColor: "#d4a16c",
    borderWidth: 2,
    borderColor: "#252525",
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 10,
  },

  disabledButton: {
    opacity: 0.5,
  },

  buttonText: {
    color: "#252525",
    fontWeight: "bold",
    fontSize: 17,
    letterSpacing: 2,
  },

  link: {
    color: "#25384d",
    textAlign: "center",
    marginTop: 25,
    fontSize: 15,
    fontWeight: "bold",
  },

  backLink: {
    color: "#704018",
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
  },
});
