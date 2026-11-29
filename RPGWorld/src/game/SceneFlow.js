
import React, {
  useCallback,
  useState,
} from "react";

import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import DialogBox from "./components/DialogBox";

// ==========================================
// STORY SCENES
// ==========================================

const SCENES = {

  prologue_p1: {

    type: "image",

    image: require(
        "./assets/backgrounds/prologue1.png"
    ),

    portrait: require(
        "./assets/portraits/guide_port.png"
    ),

    dialogue: [

      "Ahoy matey! I'm Edith, your mentor on this journey! Are you ready to become the greatest pirate and set sail on an adventure away from home?",

      "That's a fine name indeed, [name]! Welcome aboard my ship!",

      "Together, we'll navigate the rough waters of your first semester and discover everything this campus has to offer.",

      "Every legendary pirate must first learn how to navigate unfamiliar territory.",

      "My trusty parrot, Captain Flint, will teach you how to move around campus.",

      "Once you've completed his training, I'll give you your first adventure: The Pirate's Voyage!",

      "You'll visit important campus buildings, discover valuable resources, and earn experience along the way.",

      "As you complete quests, you'll receive rewards for your hard work.",

      "Look ahead! LAND HO! PREPARE TO DOCK!",

    ],

    nextScene: "PlantHall",
  },

  // ======================================
  // PLANT HALL INTRODUCTION
  // ======================================

  PlantHall: {

    type: "image",

    image: require(
        "./assets/backgrounds/plantHallScene.png"
    ),

    portrait: require(
        "./assets/portraits/guide_port.png"
    ),

    dialogue: [

      "Ah! We've landed on the historic shores of Plant Hall!",

      "Back in my day, this place was a hotel hosting over 500 rooms for travelers like me! Nowadays, it's a hub for classrooms and offices.",

      "This is only one of the many important locations you'll discover during your adventure.",

      "Before I send you exploring, you'll need to learn how to navigate the campus.",

      "Captain Flint is waiting for you. Follow his instructions and complete your first story quest.",

      "Once you've completed his training, I'll send you on The Pirate's Voyage!",

      "Good luck and fair winds, matey!",

    ],

    nextScene: "campus",
  },

  // ======================================
  // CAMPUS GAME WORLD
  // ======================================

  campus: {

    type: "game",

  },
};

// ==========================================
// PLAYER DIALOGUE CHOICES
// ==========================================

const SCENE_CHOICES = [

  {
    id: "excited",

    label: "Yes! I am excited",

    response:
        "Great! The sea is vast and wide with so much to do. Let's get you started. First, tell me your name, matey!",
  },

  {
    id: "nervous",

    label: "I'm nervous...",

    response:
        "That's okay, matey! Captain Flint and I will guide you through these unfamiliar waters. First, tell me your name.",
  },

];

// ==========================================
// SCENE FLOW
// ==========================================

export function useSceneFlow() {

  const [activeScene, setActiveScene] =
      useState("prologue_p1");

  const [showSceneChoices, setShowSceneChoices] =
      useState(false);

  const [selectedSceneChoice, setSelectedSceneChoice] =
      useState(null);

  const [playerName, setPlayerName] =
      useState("");

  const selectedChoice = SCENE_CHOICES.find(
      (choice) =>
          choice.id === selectedSceneChoice
  );

  // ======================================
  // SELECT PLAYER RESPONSE
  // ======================================

  const chooseSceneOption = (choiceId) => {

    setSelectedSceneChoice(choiceId);

    setShowSceneChoices(false);
  };

  // ======================================
  // ADVANCE TO NEXT SCENE
  // ======================================

  const goToNextScene = useCallback(() => {

    setActiveScene((currentScene) => {

      if (
          currentScene === "prologue_p1" &&
          !selectedSceneChoice
      ) {

        setShowSceneChoices(true);

        return currentScene;
      }

      return (
          SCENES[currentScene]?.nextScene ??
          currentScene
      );
    });

  }, [selectedSceneChoice]);

  // ======================================
  // RETURN SCENE STATE
  // ======================================

  return {

    activeScene,

    scene: SCENES[activeScene],

    showSceneChoices,

    selectedSceneChoice,

    selectedChoice,

    playerName,

    setPlayerName,

    chooseSceneOption,

    goToNextScene,

  };
}

// ==========================================
// SCENE SCREEN
// ==========================================

export function SceneScreen({

                              activeScene,

                              selectedSceneChoice,

                              selectedChoice,

                              showSceneChoices,

                              player,

                              playerName,

                              onPlayerNameChange,

                              onNameSubmit,

                              onComplete,

                              onChooseSceneOption,

                            }) {

  const scene = SCENES[activeScene];

  if (!scene || scene.type !== "image") {
    return null;
  }

  return (

      <View style={styles.sceneContainer}>

        {/* BACKGROUND IMAGE */}
        <Image
            source={scene.image}
            style={styles.sceneImage}
            resizeMode="cover"
        />

        {/* EDITH PORTRAIT */}
        {scene.portrait && (

            <View style={styles.portraitContainer}>

              <Image
                  source={scene.portrait}
                  style={styles.portraitImage}
                  resizeMode="contain"
              />

            </View>
        )}

        {/* DIALOGUE PANEL */}
        <View style={styles.sceneDialogPanel}>

          <DialogBox

              key={
                `${activeScene}-${selectedSceneChoice ?? "none"}`
              }

              messages={

                activeScene === "prologue_p1"

                    ? selectedChoice

                        ? [

                          scene.dialogue[0],

                          selectedChoice.response,

                          ...scene.dialogue
                              .slice(1)
                              .map((message) =>

                                  message.replace(
                                      "[name]",
                                      player.name
                                  )
                              ),

                        ]

                        : scene.dialogue.slice(0, 1)

                    : scene.dialogue
              }

              initialMessageIndex={

                activeScene === "prologue_p1" &&
                selectedChoice

                    ? 1

                    : 0
              }

              namePrompt={
                  activeScene === "prologue_p1" &&
                  Boolean(selectedChoice)
              }

              name={playerName}

              onNameChange={onPlayerNameChange}

              onNameSubmit={onNameSubmit}

              onComplete={onComplete}

          />

          {/* PLAYER CHOICES */}
          {showSceneChoices && (

              <View style={styles.sceneChoices}>

                {SCENE_CHOICES.map((choice) => (

                    <Pressable

                        key={choice.id}

                        style={styles.choiceButton}

                        onPress={() =>
                            onChooseSceneOption(
                                choice.id
                            )
                        }

                    >

                      <Text style={styles.choiceText}>

                        {choice.label}

                      </Text>

                    </Pressable>

                ))}

              </View>
          )}

        </View>

      </View>
  );
}

// ==========================================
// STYLES
// ==========================================

const styles = StyleSheet.create({

  sceneContainer: {
    flex: 1,
  },

  sceneImage: {
    width: "100%",
    height: "100%",
  },

  sceneDialogPanel: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: "75%",
    zIndex: 2000,
    elevation: 11,
  },

  sceneChoices: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },

  choiceButton: {
    flex: 1,
    backgroundColor: "#25384d",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 10,
  },

  choiceText: {
    color: "#FFFFFF",
    textAlign: "center",
  },

  portraitContainer: {
    position: "absolute",
    left: 20,
    bottom: 20,
    width: "25%",
    height: 220,
    zIndex: 2000,
    elevation: 11,
  },

  portraitImage: {
    width: "100%",
    height: "100%",
  },

});
