
import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  Pressable,
} from "react-native";

// Campus data
import buildings from "./data/buildings";

// Game components
import Building from "./components/Building";
import PlayableCharacterView from "./components/PlayableCharacter";
import StoryQuest from "./components/StoryQuest";

// Quest management
import {
  useQuestFlow,
  QuestHUD,
} from "./QuestFlow";

// Scene management
import {
  useSceneFlow,
  SceneScreen,
} from "./SceneFlow";

// Player model
import {
  PlayableCharacter as PlayableCharacterModel,
} from "../models/PlayableCharacter";

// ==========================================
// WORLD DIMENSIONS
// ==========================================

const WORLD_WIDTH = 2100;
const WORLD_HEIGHT = 1250;

const PLAYER_WIDTH = 40;
const PLAYER_HEIGHT = 48;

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
  // SCENE FLOW
  // ======================================

  const {
    activeScene,
    scene,
    showSceneChoices,
    selectedSceneChoice,
    selectedChoice,
    playerName,
    setPlayerName,
    chooseSceneOption,
    goToNextScene,
  } = useSceneFlow();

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
  // PLAYER NAME
  // ======================================

  const handleNameSubmit = useCallback((submittedName) => {

    const name = (
        typeof submittedName === "string"
            ? submittedName
            : playerName
    ).trim();

    if (!name) {
      return;
    }

    setPlayerName(name);

    setPlayer((previous) => {

      const updated = copyPlayer(previous);

      updated.name = name;

      return updated;
    });

  }, [playerName, setPlayerName]);

  // ======================================
  // EXPERIENCE REWARDS
  // ======================================

  const awardExperience = useCallback((amount) => {

    if (!Number.isFinite(amount) || amount <= 0) {
      return;
    }

    setPlayer((previous) => {

      const updated = copyPlayer(previous);

      updated.gainExperience(amount);

      return updated;
    });

  }, []);

  // ======================================
  // QUEST FLOW
  // ======================================

  const {
    quests,
    questOpen,
    toggleQuestWindow,
  } = useQuestFlow(player, awardExperience);

  // ======================================
  // PLAYER MOVEMENT
  // ======================================

  const movePlayer = useCallback((direction) => {

    // Prevent movement during story scenes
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

      // Horizontal boundaries
      updated.x = Math.max(
          0,
          Math.min(
              updated.x,
              WORLD_WIDTH - PLAYER_WIDTH
          )
      );

      // Vertical boundaries
      updated.y = Math.max(
          0,
          Math.min(
              updated.y,
              WORLD_HEIGHT - PLAYER_HEIGHT
          )
      );

      // Avoid unnecessary updates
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

      // Prevent movement while typing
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
  // DISPLAY STORY SCENES
  // ======================================

  if (scene?.type === "image") {

    return (

        <View style={styles.container}>

          <SceneScreen

              activeScene={activeScene}

              selectedSceneChoice={
                selectedSceneChoice
              }

              selectedChoice={selectedChoice}

              showSceneChoices={
                showSceneChoices
              }

              player={player}

              playerName={playerName}

              onPlayerNameChange={
                setPlayerName
              }

              onNameSubmit={
                handleNameSubmit
              }

              onComplete={
                goToNextScene
              }

              onChooseSceneOption={
                chooseSceneOption
              }

          />

        </View>
    );
  }

  // ======================================
  // DISPLAY CAMPUS GAME WORLD
  // ======================================

  return (

      <View style={styles.container}>

        {/* ============================== */}
        {/* CAMPUS MAP                     */}
        {/* ============================== */}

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

        {/* ============================== */}
        {/* DIRECTIONAL CONTROLS           */}
        {/* ============================== */}

        <View style={styles.controls}>

          {/* MOVE NORTH */}
          <Pressable

              style={styles.button}

              onPress={() => movePlayer("up")}

          >

            <Text style={styles.buttonText}>
              ↑
            </Text>

          </Pressable>

          <View style={styles.horizontalControls}>

            {/* MOVE WEST */}
            <Pressable

                style={styles.button}

                onPress={() => movePlayer("left")}

            >

              <Text style={styles.buttonText}>
                ←
              </Text>

            </Pressable>

            {/* MOVE SOUTH */}
            <Pressable

                style={styles.button}

                onPress={() => movePlayer("down")}

            >

              <Text style={styles.buttonText}>
                ↓
              </Text>

            </Pressable>

            {/* MOVE EAST */}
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

        {/* ============================== */}
        {/* QUEST WINDOW AND QUEST BUTTON  */}
        {/* ============================== */}

        <QuestHUD

            player={player}

            quests={quests}

            questOpen={questOpen}

            onToggle={toggleQuestWindow}

        />

        {/* ============================== */}
        {/* STORY QUEST DIALOGUE           */}
        {/* ============================== */}

        <StoryQuest quests={quests} />

      </View>
  );
}

// ==========================================
// GAME WORLD STYLES
// ==========================================

const styles = StyleSheet.create({

  container: {

    flex: 1,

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
