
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
  const [major, setMajor] = useState("");
  const [minor, setMinor] = useState("");
  const [advisor, setAdvisor] = useState("");
  const [classes, setClasses] = useState("");
  const [buildings, setBuildings] = useState("");
  const [dorm, setDorm] = useState("");

  const [fitness, setFitness] = useState("");
  const [social, setSocial] = useState("");
  const [timeManagement, setTimeManagement] = useState("");

  const [error, setError] = useState("");

  const academic = type === "academic";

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

  const renderInput = (label, value, onChange, placeholder) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#777"
      />
    </View>
  );

  const renderOptions = (label, options, selected, onSelect) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      {options.map((option) => (
        <Pressable
          key={option}
          style={[
            styles.option,
            selected === option && styles.selectedOption,
          ]}
          onPress={() => onSelect(option)}
        >
          <Text
            style={[
              styles.optionText,
              selected === option && styles.selectedOptionText,
            ]}
          >
            {option}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  return (
    <View style={styles.overlay}>
      <View style={styles.form}>
        <ScrollView
          showsVerticalScrollIndicator={true}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.heading}>
            {academic ? "Student Archive" : "Personal Archive"}
          </Text>

          <Text style={styles.description}>
            {academic
              ? "Ahoy! Tell Edith about your studies and where you'll be staying."
              : "Tell Edith a little more about yourself, matey!"}
          </Text>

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

          {error ? (
            <Text style={styles.error}>{error}</Text>
          ) : null}

          <Pressable
            style={styles.button}
            onPress={handleSave}
          >
            <Text style={styles.buttonText}>
              SAVE AND CONTINUE
            </Text>
          </Pressable>
        </ScrollView>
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
    maxHeight: "90%",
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
    color: "#252525",
    textAlign: "center",
    marginBottom: 20,
  },

  field: {
    marginBottom: 15,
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
    color: "#252525",
  },

  option: {
    backgroundColor: "#fffaf2",
    borderWidth: 2,
    borderColor: "#252525",
    borderRadius: 6,
    padding: 12,
    marginBottom: 8,
  },

  selectedOption: {
    backgroundColor: "#25384d",
    borderColor: "#25384d",
  },

  optionText: {
    fontSize: 15,
    color: "#252525",
    textAlign: "center",
  },

  selectedOptionText: {
    color: "#ffffff",
    fontWeight: "bold",
  },

  error: {
    color: "#8b1e1e",
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  button: {
    backgroundColor: "#25384d",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 5,
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    textAlign: "center",
  },
});
