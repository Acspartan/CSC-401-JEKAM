
import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import QuestWindow, {
  initialQuests,
} from "./components/QuestWindow";

import buildings from "./data/buildings";

import {
  isPlayerAtBuilding,
} from "./systems/buildingCollision";

import {
  updateQuestProgress,
} from "./systems/questTracker";

// ==========================================
// RESOLVE BUILDING OBJECTIVE
// ==========================================

function resolveBuildingObjective(building) {

  if (!building?.id || building.type === "map") {
    return null;
  }

  return building.id;
}

// ==========================================
// CREATE INITIAL QUESTS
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
// QUEST FLOW
// ==========================================

export function useQuestFlow(player, awardExperience) {

  const [quests, setQuests] =
      useState(createInitialQuests);

  const [questOpen, setQuestOpen] =
      useState(false);

  const previousPosition = useRef({
    x: player.x,
    y: player.y,
  });

  const claimedXpRewards = useRef(new Set());

  // Detect when Edith's quest becomes active
  const edithQuestActive = quests.some(
      (quest) =>
          quest.id === 5 &&
          quest.status === "in_progress" &&
          !quest.completed
  );

  // ======================================
  // CAPTAIN FLINT'S MOVEMENT QUEST
  // ======================================

  useEffect(() => {

    const previous = previousPosition.current;

    const completedActions = [];

    if (player.x > previous.x) {
      completedActions.push("east");
    }

    if (player.x < previous.x) {
      completedActions.push("west");
    }

    if (player.y > previous.y) {
      completedActions.push("south");
    }

    if (player.y < previous.y) {
      completedActions.push("north");
    }

    previousPosition.current = {
      x: player.x,
      y: player.y,
    };

    if (completedActions.length === 0) {
      return;
    }

    completedActions.push("campus");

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

  }, [player.x, player.y]);

  // ======================================
  // EDITH'S PIRATE VOYAGE
  // BUILDING QUEST TRACKING
  // ======================================

  useEffect(() => {

    const visitedObjectives = [];

    buildings.forEach((building) => {

      const objectiveId =
          resolveBuildingObjective(building);

      if (!objectiveId) {
        return;
      }

      if (isPlayerAtBuilding(player, building)) {

        visitedObjectives.push(objectiveId);
      }
    });

    if (visitedObjectives.length === 0) {
      return;
    }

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
    edithQuestActive,
  ]);

  // ======================================
  // QUEST XP REWARDS
  // ======================================

  useEffect(() => {

    const newlyCompletedXpQuests =
        quests.filter((quest) => {

          if (
              !quest.completed ||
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

    if (xpToAward > 0) {

      awardExperience(xpToAward);
    }

  }, [quests, awardExperience]);

  // ======================================
  // RETURN QUEST STATE
  // ======================================

  return {

    quests,

    questOpen,

    toggleQuestWindow: () =>
        setQuestOpen((previous) => !previous),
  };
}

// ==========================================
// QUEST HUD
// ==========================================

export function QuestHUD({
                           player,
                           quests,
                           questOpen,
                           onToggle,
                         }) {

  return (

      <>

        {/* QUEST WINDOW */}
        {questOpen && (

            <View style={styles.questPanel}>

              <QuestWindow
                  player={player}
                  quests={quests}
              />

            </View>
        )}

        {/* QUEST BUTTON */}
        <Pressable
            style={styles.questButton}
            onPress={onToggle}
        >

          <Text style={styles.questButtonText}>

            {questOpen
                ? "Close Quests"
                : "Quests"}

          </Text>

        </Pressable>

      </>
  );
}

// ==========================================
// STYLES
// ==========================================

const styles = StyleSheet.create({

  questPanel: {
    position: "absolute",
    bottom: 90,
    left: 20,
    width: 300,
    height: 520,
    zIndex: 1500,
    elevation: 10,
  },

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

});
