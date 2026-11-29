
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";

export default function ProfileForm({ type, onSave }) {
  const [major, setMajor] = useState("");
  const [year, setYear] = useState("");
  const [hobbies, setHobbies] = useState("");
  const [interests, setInterests] = useState("");
  const [error, setError] = useState("");

  const academic = type === "academic";

  const handleSave = () => {
    const first = academic ? major.trim() : hobbies.trim();
    const second = academic ? year.trim() : interests.trim();

    if (!first || !second) {
      setError("Please fill out both fields.");
      return;
    }

    setError("");

    if (academic) {
      onSave({ major: first, year: second });
    } else {
      onSave({ hobbies: first, interests: second });
    }
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.form}>
        <Text style={styles.heading}>
          {academic ? "Student Archive" : "Personal Archive"}
        </Text>

        <Text style={styles.description}>
          {academic
            ? "Tell Edith about your studies."
            : "Tell Edith a little more about yourself."}
        </Text>

        <Text style={styles.label}>
          {academic ? "What is your major?" : "What are your hobbies?"}
        </Text>

        <TextInput
          style={styles.input}
          value={academic ? major : hobbies}
          onChangeText={academic ? setMajor : setHobbies}
          placeholder={academic ? "Your major" : "Your hobbies"}
          placeholderTextColor="#777"
        />

        <Text style={styles.label}>
          {academic
            ? "What year are you in?"
            : "What do you enjoy doing in your free time?"}
        </Text>

        <TextInput
          style={styles.input}
          value={academic ? year : interests}
          onChangeText={academic ? setYear : setInterests}
          placeholder={academic ? "Freshman, Sophomore..." : "Your interests"}
          placeholderTextColor="#777"
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>
            SAVE AND CONTINUE
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.75)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    zIndex: 5000,
    elevation: 20,
  },
  form: {
    width: "100%",
    maxWidth: 450,
    backgroundColor: "#e2b27e",
    borderWidth: 4,
    borderColor: "#252525",
    borderRadius: 10,
    padding: 20,
  },
  heading: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#252525",
    textAlign: "center",
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    textAlign: "center",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fffaf2",
    borderWidth: 1,
    borderColor: "#252525",
    borderRadius: 6,
    padding: 12,
    marginBottom: 15,
    color: "#252525",
  },
  error: {
    color: "#8b1e1e",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#25384d",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
