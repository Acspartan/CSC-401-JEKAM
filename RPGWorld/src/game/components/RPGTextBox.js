
import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";

export default function ProfileForm({ type, onSave }) {

  // Academic information
  const [major, setMajor] = useState("");
  const [minor, setMinor] = useState("");
  const [advisor, setAdvisor] = useState("");
  const [classes, setClasses] = useState("");
  const [buildings, setBuildings] = useState("");
  const [dorm, setDorm] = useState("");

  // Personal information
  const [fitness, setFitness] = useState("");
  const [social, setSocial] = useState("");
  const [timeManagement, setTimeManagement] = useState("");

  const [error, setError] = useState("");

  const academic = type === "academic";

  // Save profile information
  const handleSave = () => {

    if (academic) {
      if (
        !major.trim() ||
        !minor.trim() ||
        !advisor.trim() ||
        !classes.trim() ||
        !buildings.trim() ||
        !dorm.trim()
      ) {
        setError("Please fill out all fields.");
        return;
      }

      setError("");

      onSave({
        major: major.trim(),
        minor: minor.trim(),
        advisor: advisor.trim(),
        classes: classes.trim(),
        buildings: buildings.trim(),
        dorm: dorm.trim(),
      });

    } else {

      if (!fitness || !social || !timeManagement) {
        setError("Please select an option for each question.");
        return;
      }

      setError("");

      onSave({
        fitness,
        social,
        timeManagement,
      });
    }
  };

  // Text input fields
  const renderInput = (label, value, onChange, placeholder) => (
    <View style={styles.field}>

      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.nameInput}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#666"
      />

    </View>
  );

  // Multiple choice fields
  const renderOptions = (label, options, selected, onSelect) => (
    <View style={styles.field}>

      <Text style={styles.label}>{label}</Text>

      {options.map((option) => (

        <Pressable
          key={option}
          style={[
            styles.choiceButton,
            selected === option && styles.selectedChoice,
          ]}
          onPress={() => onSelect(option)}
        >

          <Text style={styles.choiceText}>
            {selected === option ? "✓ " : ""}
            {option}
          </Text>

        </Pressable>

      ))}

    </View>
  );

  return (
    <View style={styles.overlay}>

      <View style={styles.dialogueContainer}>

        <View style={styles.dialogWindow}>

          <ScrollView
            showsVerticalScrollIndicator={true}
            keyboardShouldPersistTaps="handled"
          >

            {/* ARCHIVE TITLE */}

            <Text style={styles.title}>
              {academic ? "Student Archive" : "Personal Archive"}
            </Text>

            {/* ARCHIVE DESCRIPTION */}

            <Text style={styles.message}>
              {academic
                ? "Ahoy matey! Fill out your academic and campus information before we continue."
                : "Tell me a little more about yourself, matey!"}
            </Text>

            {/* ACADEMIC PROFILE */}

            {academic ? (
              <>

                {renderInput(
                  "What is your major?",
                  major,
                  setMajor,
                  "Computer Science, Biology..."
                )}

                {renderInput(
                  "What is your minor?",
                  minor,
                  setMinor,
                  "Your minor (or None)"
                )}

                {renderInput(
                  "Who is your academic advisor?",
                  advisor,
                  setAdvisor,
                  "Advisor's name"
                )}

                {renderInput(
                  "What classes are you taking?",
                  classes,
                  setClasses,
                  "List your classes"
                )}

                {renderInput(
                  "Where are your classes located?",
                  buildings,
                  setBuildings,
                  "Plant Hall, Science Center..."
                )}

                {renderInput(
                  "What dorm building are you staying in?",
                  dorm,
                  setDorm,
                  "Your dorm (or Commuter)"
                )}

              </>
            ) : (

              <>

                {renderOptions(
                  "What is your fitness level?",
                  ["Beginner", "Intermediate", "Advanced"],
                  fitness,
                  setFitness
                )}

                {renderOptions(
                  "What are your social preferences?",
                  [
                    "Small intimate groups",
                    "Large gatherings",
                    "Clubbing",
                  ],
                  social,
                  setSocial
                )}

                {renderOptions(
                  "How are your time management skills?",
                  [
                    "Very skilled",
                    "Okay at it",
                    "Needs improvement",
                  ],
                  timeManagement,
                  setTimeManagement
                )}

              </>

            )}

            {/* ERROR MESSAGE */}

            {error ? (
              <Text style={styles.error}>{error}</Text>
            ) : null}

            {/* SAVE BUTTON */}

            <Pressable onPress={handleSave}>
              <Text style={styles.footer}>
                Save and Continue
              </Text>
            </Pressable>

          </ScrollView>

        </View>

      </View>

    </View>
  );
}

// ==========================================
// PROFILE STYLES
// MATCHES RPGTextBox.js
// ==========================================

const styles = StyleSheet.create({

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.65)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    zIndex: 5000,
    elevation: 20,
  },

  dialogueContainer: {
    width: "100%",
    maxWidth: 500,
    alignItems: "flex-start",
  },

  dialogWindow: {
    width: "100%",
    maxHeight: "85%",
    backgroundColor: "#e2b27e",
    borderWidth: 4,
    borderColor: "#252525",
    borderRadius: 8,
    padding: 15,
  },

  title: {
    color: "#000000",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  message: {
    color: "#000000",
    fontSize: 16,
    marginBottom: 15,
  },

  field: {
    marginBottom: 15,
  },

  label: {
    color: "#000000",
    fontSize: 16,
    marginBottom: 8,
  },

  nameInput: {
    backgroundColor: "#fffaf2",
    borderColor: "#252525",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: "#252525",
  },

  choiceButton: {
    backgroundColor: "#fffaf2",
    borderColor: "#252525",
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    marginTop: 8,
  },

  selectedChoice: {
    backgroundColor: "#d4a16c",
    borderWidth: 2,
  },

  choiceText: {
    color: "#000000",
    fontSize: 16,
    textAlign: "center",
  },

  footer: {
    color: "#000000",
    marginTop: 12,
    marginBottom: 5,
    textAlign: "right",
    fontSize: 16,
  },

  error: {
    color: "#8b1e1e",
    marginBottom: 10,
    fontWeight: "bold",
  },

});
