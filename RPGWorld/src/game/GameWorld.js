
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  Pressable,
  Image,
} from "react-native";

// Dialogue components
import DialogBox from "./components/DialogBox";
import StoryQuest from "./components/StoryQuest";

// Campus buildings
import buildings from "./data/buildings";

// Game components
import Building from "./components/Building";
import PlayableCharacterView from "./components/PlayableCharacter";
import QuestWindow, {
  initialQuests,
} from "./components/QuestWindow";

// Game systems
import {
  isPlayerAtBuilding,
} from "./systems/buildingCollision";

import {
  updateQuestProgress,
} from "./systems/questTracker";

// Character -> Player -> PlayableCharacter
import {
  PlayableCharacter as PlayableCharacterModel,
} from "../models/PlayableCharacter";

// Campus dimensions
const WORLD_WIDTH = 2100;
const WORLD_HEIGHT = 1250;

// Player dimensions
const PLAYER_WIDTH = 40;
const PLAYER_HEIGHT = 48;

// ==========================================
// STORY SCENES
// ==========================================

const SCENES = {
  prologue_p1: {
    type: "image",

    image: require("./assets/backgrounds/prologue1.png"),

    portrait: require("./assets/portraits/guide_port.png"),

    dialogue: [
      "Ahoy matey! I'm Edith, your mentor on this journey! Are you ready to become the greatest pirate and set sail on an adventure away from home?",

      "Welcome aboard! Together, we'll navigate the rough waters of your first semester.",

      "Every great pirate needs to learn how to explore unfamiliar territory.",

      "My trusty parrot, Captain Flint, will teach you everything you need to know about moving around campus.",

      "Once you've completed his training, I'll send you on your first adventure: The Pirate's Voyage!",

      "Your adventure will take you to important locations around campus, where you'll discover valuable resources and earn experience.",

      "As you complete quests, you'll receive rewards for your hard work.",

      "Look ahead! LAND HO! PREPARE TO DOCK!",

      "Captain Flint is waiting for you on campus. Good luck and fair winds, matey!",
    ],

    nextScene: "campus",
  },

  campus: {
    type: "game",
  },
};

// ==========================================
// PROLOGUE CHOICES
// ==========================================

const SCENE_CHOICES = [
  {
    id: "excited",
    label: "Yes! I am excited",
    response:
        "Great! The sea is vast and wide, with plenty of adventures waiting for you. You'll make a fine pirate!",
  },

  {
    id: "nervous",
    label: "I'm nervous...",
    response:
        "That's okay, matey! Captain Flint and I will guide you through your journey. You won't have to navigate these waters alone.",
  },
];

// ==========================================
// BUILDING QUEST OBJECTIVES
// ==========================================

function resolveBuildingObjective(building) {

  // Ignore invalid buildings and the background map
  if (!building?.id || building.type === "map") {
    return null;
  }

  // Use the actual ID from buildings.js
  return building.id;
}

// ==========================================
// CREATE INITIAL QUEST STATE
// ==========================================

function createInitialQuests() {

  return initialQuests.map((quest) => ({
    ...quest,

    objectives: (quest.objectives ?? []).map(
        (objective) =>
            typeof objective === "object" &&
            objective !== null
                ? { ...objective }
                : objective
    ),
  }));
}

// ==========================================
// COPY PLAYER AND PRESERVE PROGRESS
// ==========================================

function copyPlayer(previous, level = previous.level) {

  const updated = new PlayableCharacterModel(
      previous.name,
      previous.health,
      level,
      previous.attackPower,
      previous.username,
      previous.x,
      previous.y
  );

  updated.experience = previous.experience;
  updated.speed = previous.speed;

  return updated;
}

// ==========================================
// GAME WORLD
// ==========================================

export default function GameWorld() {

  // ======================================
  // SCENE STATE
  // ======================================

  const [activeScene, setActiveScene] =
      useState("prologue_p1");

  const [showSceneChoices, setShowSceneChoices] =
      useState(false);

  const [selectedSceneChoice, setSelectedSceneChoice] =
      useState(null);

  const selectedChoice = SCENE_CHOICES.find(
      (choice) => choice.id === selectedSceneChoice
  );

  // Select prologue response
  const chooseSceneOption = (choiceId) => {

    setSelectedSceneChoice(choiceId);
    setShowSceneChoices(false);
  };

  // Advance to next scene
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
  // PLAYER STATE
  // ======================================

  const [player, setPlayer] = useState(() =>

      new PlayableCharacterModel(
          "Hero",
          100,
          1,
          10,
          "Player1",
          400,
          300
      )
  );

  // ======================================
  // QUEST STATE
  // ======================================

  const [quests, setQuests] =
      useState(createInitialQuests);

  const [questOpen, setQuestOpen] =
      useState(false);

  // Track previous player position
  const previousPosition = useRef({
    x: player.x,
    y: player.y,
  });

  // Prevent duplicate XP rewards
  const claimedXpRewards = useRef(new Set());

  // Track whether Edith's quest is active
  const edithQuestActive = quests.some(
      (quest) =>
          quest.id === 5 &&
          quest.status === "in_progress" &&
          !quest.completed
  );

  // ======================================
  // PLAYER MOVEMENT
  // ======================================

  const movePlayer = useCallback((direction) => {

    // Prevent movement during the prologue
    if (activeScene !== "campus") {
      return;
    }

    setPlayer((previous) => {

      const updated = copyPlayer(previous);

      switch (direction) {

        case "up":
          updated.moveUp();
          break;

        case "down":
          updated.moveDown();
          break;

        case "left":
          updated.moveLeft();
          break;

        case "right":
          updated.moveRight();
          break;

        default:
          return previous;
      }

      // Keep player inside horizontal boundaries
      updated.x = Math.max(
          0,
          Math.min(
              updated.x,
              WORLD_WIDTH - PLAYER_WIDTH
          )
      );

      // Keep player inside vertical boundaries
      updated.y = Math.max(
          0,
          Math.min(
              updated.y,
              WORLD_HEIGHT - PLAYER_HEIGHT
          )
      );

      // Ignore movement if position did not change
      if (
          updated.x === previous.x &&
          updated.y === previous.y
      ) {
        return previous;
      }

      return updated;
    });

  }, [activeScene]);

  // ======================================
  // CAPTAIN FLINT MOVEMENT QUEST
  // ======================================

  useEffect(() => {

    if (activeScene !== "campus") {

      previousPosition.current = {
        x: player.x,
        y: player.y,
      };

      return;
    }

    const previous = previousPosition.current;

    const completedActions = [];

    // Detect east movement
    if (player.x > previous.x) {
      completedActions.push("east");
    }

    // Detect west movement
    if (player.x < previous.x) {
      completedActions.push("west");
    }

    // Detect south movement
    if (player.y > previous.y) {
      completedActions.push("south");
    }

    // Detect north movement
    if (player.y < previous.y) {
      completedActions.push("north");
    }

    // Save current position
    previousPosition.current = {
      x: player.x,
      y: player.y,
    };

    if (completedActions.length === 0) {
      return;
    }

    // Complete campus entry objective
    completedActions.push("campus");

    // Update movement quests
    setQuests((previousQuests) =>

        completedActions.reduce(
            (currentQuests, objectiveId) =>

                updateQuestProgress(
                    currentQuests,
                    objectiveId
                ),

            previousQuests
        )
    );

  }, [
    player.x,
    player.y,
    activeScene,
  ]);

  // ======================================
  // EDITH'S PIRATE VOYAGE
  // BUILDING QUEST TRACKING
  // ======================================

  useEffect(() => {

    // Only detect buildings on campus
    if (activeScene !== "campus") {
      return;
    }

    const visitedObjectives = [];

    buildings.forEach((building) => {

      // Get actual building ID
      const objectiveId =
          resolveBuildingObjective(building);

      // Ignore background map and invalid IDs
      if (!objectiveId) {
        return;
      }

      // Check if player overlaps building
      if (isPlayerAtBuilding(player, building)) {

        visitedObjectives.push(objectiveId);
      }
    });

    if (visitedObjectives.length === 0) {
      return;
    }

    // Update all active quests
    // Buildings can count again after a new quest unlocks
    setQuests((previousQuests) =>

        visitedObjectives.reduce(
            (currentQuests, objectiveId) =>

                updateQuestProgress(
                    currentQuests,
                    objectiveId
                ),

            previousQuests
        )
    );

  }, [
    player.x,
    player.y,
    activeScene,
    edithQuestActive,
  ]);

  // ======================================
  // QUEST EXPERIENCE REWARDS
  // ======================================

  useEffect(() => {

    const newlyCompletedXpQuests =
        quests.filter((quest) => {

          // Ignore incomplete quests
          if (!quest.completed) {
            return false;
          }

          // Prevent duplicate rewards
          if (
              claimedXpRewards.current.has(quest.id)
          ) {
            return false;
          }

          const xpReward =
              String(quest.reward).match(
                  /(\d+)\s*XP/i
              );

          if (!xpReward) {
            return false;
          }

          claimedXpRewards.current.add(quest.id);

          return true;
        });

    // Calculate total XP earned
    const xpToAward =
        newlyCompletedXpQuests.reduce(
            (total, quest) => {

              const xpReward =
                  String(quest.reward).match(
                      /(\d+)\s*XP/i
                  );

              return total + (
                  xpReward
                      ? Number(xpReward[1])
                      : 0
              );
            },

            0
        );

    // Grant XP using inherited player class
    if (xpToAward > 0) {

      setPlayer((previous) => {

        const updated = copyPlayer(previous);

        updated.gainExperience(xpToAward);

        return updated;
      });
    }

  }, [quests]);

  // ======================================
  // KEYBOARD MOVEMENT
  // ======================================

  useEffect(() => {

    if (
        typeof window === "undefined" ||
        activeScene !== "campus"
    ) {
      return;
    }

    const handleKeyDown = (event) => {

      const tag = event.target?.tagName;

      // Ignore typing inside input fields
      if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          event.target?.isContentEditable
      ) {
        return;
      }

      const directions = {

        w: "up",
        arrowup: "up",

        s: "down",
        arrowdown: "down",

        a: "left",
        arrowleft: "left",

        d: "right",
        arrowright: "right",
      };

      const direction =
          directions[event.key.toLowerCase()];

      if (direction) {

        event.preventDefault();

        movePlayer(direction);
      }
    };

    window.addEventListener(
        "keydown",
        handleKeyDown
    );

    return () => {

      window.removeEventListener(
          "keydown",
          handleKeyDown
      );
    };

  }, [movePlayer, activeScene]);

  // ======================================
  // DISPLAY GAME
  // ======================================

  return (

      <View style={styles.container}>

        {SCENES[activeScene].type === "image" ? (

            // ==========================
            // PROLOGUE SCENE
            // ==========================

            <View style={styles.sceneContainer}>

              <Image
                  source={SCENES[activeScene].image}
                  style={styles.sceneImage}
                  resizeMode="cover"
              />

              {/* EDITH PORTRAIT */}
              {SCENES[activeScene].portrait && (

                  <View style={styles.portraitContainer}>

                    <Image
                        source={
                          SCENES[activeScene].portrait
                        }
                        style={styles.portraitImage}
                        resizeMode="contain"
                    />

                  </View>
              )}

              {/* PROLOGUE DIALOGUE */}
              <View style={styles.sceneDialogPanel}>

                <DialogBox

                    key={
                      `${activeScene}-${selectedSceneChoice ?? "none"}`
                    }

                    messages={
                      activeScene === "prologue_p1"

                          ? selectedChoice

                              ? [
                                SCENES[activeScene]
                                    .dialogue[0],

                                selectedChoice.response,

                                ...SCENES[activeScene]
                                    .dialogue.slice(1),
                              ]

                              : SCENES[activeScene]
                                  .dialogue.slice(0, 1)

                          : SCENES[activeScene].dialogue
                    }

                    initialMessageIndex={
                      activeScene === "prologue_p1" &&
                      selectedChoice
                          ? 1
                          : 0
                    }

                    onComplete={goToNextScene}
                />

                {/* PLAYER CHOICES */}
                {showSceneChoices && (

                    <View style={styles.sceneChoices}>

                      {SCENE_CHOICES.map((choice) => (

                          <Pressable
                              key={choice.id}
                              style={styles.choiceButton}
                              onPress={() =>
                                  chooseSceneOption(choice.id)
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

        ) : (

            <>

              {/* ====================== */}
              {/* CAMPUS MAP             */}
              {/* ====================== */}

              <ScrollView
                  style={styles.screen}
                  contentContainerStyle={{
                    height: WORLD_HEIGHT,
                  }}
                  showsVerticalScrollIndicator={false}
                  bounces={false}
              >

                <ScrollView
                    horizontal
                    contentContainerStyle={{
                      width: WORLD_WIDTH,
                    }}
                    showsHorizontalScrollIndicator={false}
                    bounces={false}
                >

                  <View style={styles.gameWorld}>

                    {/* CAMPUS BUILDINGS */}
                    {buildings.map((building) => (

                        <Building
                            key={building.id}
                            building={building}
                        />
                    ))}

                    {/* PLAYABLE CHARACTER */}
                    <PlayableCharacterView
                        x={player.x}
                        y={player.y}
                    />

                  </View>

                </ScrollView>

              </ScrollView>

              {/* ====================== */}
              {/* DIRECTIONAL CONTROLS   */}
              {/* ====================== */}

              <View style={styles.controls}>

                <Pressable
                    style={styles.button}
                    onPress={() => movePlayer("up")}
                >

                  <Text style={styles.buttonText}>
                    ↑
                  </Text>

                </Pressable>

                <View style={styles.horizontalControls}>

                  <Pressable
                      style={styles.button}
                      onPress={() => movePlayer("left")}
                  >

                    <Text style={styles.buttonText}>
                      ←
                    </Text>

                  </Pressable>

                  <Pressable
                      style={styles.button}
                      onPress={() => movePlayer("down")}
                  >

                    <Text style={styles.buttonText}>
                      ↓
                    </Text>

                  </Pressable>

                  <Pressable
                      style={styles.button}
                      onPress={() => movePlayer("right")}
                  >

                    <Text style={styles.buttonText}>
                      →
                    </Text>

                  </Pressable>

                </View>

              </View>

              {/* ====================== */}
              {/* QUEST WINDOW           */}
              {/* ====================== */}

              {questOpen && (

                  <View style={styles.questPanel}>

                    <QuestWindow
                        player={player}
                        quests={quests}
                    />

                  </View>
              )}

              {/* ====================== */}
              {/* QUEST WINDOW BUTTON    */}
              {/* ====================== */}

              <Pressable
                  style={styles.questButton}
                  onPress={() =>
                      setQuestOpen((previous) => !previous)
                  }
              >

                <Text style={styles.questButtonText}>

                  {questOpen
                      ? "Close Quests"
                      : "Quests"}

                </Text>

              </Pressable>

              {/* ====================== */}
              {/* STORY QUEST DIALOGUE   */}
              {/* ====================== */}

              <StoryQuest quests={quests} />

            </>
        )}

      </View>
  );
}

// ==========================================
// STYLES
// ==========================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  // Prologue scene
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

  // Prologue portrait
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

  // Campus map
  screen: {
    flex: 1,
    backgroundColor: "#7ec850",
  },

  gameWorld: {
    width: WORLD_WIDTH,
    height: WORLD_HEIGHT,
    backgroundColor: "#7ec850",
  },

  // Quest window
  questPanel: {
    position: "absolute",
    bottom: 90,
    left: 20,
    width: 300,
    height: 520,
    zIndex: 1500,
    elevation: 10,
  },

  // Quest button
  questButton: {
    position: "absolute",
    bottom: 20,
    left: 20,
    backgroundColor: "#252525",
    borderWidth: 2,
    borderColor: "#888888",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 22,
    zIndex: 2000,
    elevation: 11,
  },

  questButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  // Directional controls
  controls: {
    position: "absolute",
    bottom: 20,
    right: 20,
    alignItems: "center",
    zIndex: 2000,
  },

  horizontalControls: {
    flexDirection: "row",
    gap: 8,
  },

  button: {
    width: 52,
    height: 52,
    backgroundColor: "#25384d",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    margin: 4,
  },

  buttonText: {
    fontSize: 26,
    color: "#FFFFFF",
    fontWeight: "bold",
  },

});
