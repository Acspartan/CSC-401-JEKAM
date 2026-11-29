
import React, { useState } from "react";
import {
    View,
    Text,
    Pressable,
    ScrollView,
    StyleSheet,
} from "react-native";

import { experienceForLevel } from "../../models/player";

// STARTING QUESTS
export const initialQuests = [

    // STORY QUEST 1 - CAPTAIN FLINT
    {
        id: 6,
        type: "story",
        title: "Captain Flint's Introduction",
        description:
            "Squawk! Ahoy, matey! Before ye begin your " +
            "adventure, learn how to move around campus.",

        objectives: [
            {
                id: "north",
                text: "Move north",
                completed: false,
            },
            {
                id: "south",
                text: "Move south",
                completed: false,
            },
            {
                id: "east",
                text: "Move east",
                completed: false,
            },
            {
                id: "west",
                text: "Move west",
                completed: false,
            },
        ],

        reward: "150 XP",
        completed: false,
        status: "in_progress",
    },

    // STORY QUEST 2 - EDITH
    // UNLOCKS AFTER CAPTAIN FLINT
    {
        id: 5,
        type: "story",
        title: "The Pirate's Voyage",
        description:
            "Follow Edith's guidance and discover important " +
            "locations around the University of Tampa.",

        objectives: [
            {
                id: "morsani",
                text: "Visit Morsani Hall",
                completed: false,
            },
            {
                id: "TECH",
                text: "Visit the Health and Technology Building",
                completed: false,
            },
            {
                id: "mckay",
                text: "Visit McKay Hall",
                completed: false,
            },
            {
                id: "dickey",
                text: "Visit the Health and Wellness Center",
                completed: false,
            },
            {
                id: "vaughn",
                text: "Visit Vaughn Center",
                completed: false,
            },
        ],

        reward: "200 XP",
        completed: false,
        status: "locked",
    },
    // STORY QUEST 3: A PIRATE'S TRAINING
    {
        id: 7,
        type: "story",
        title: "A Pirate's Training",
        description:
            "Every pirate needs to stay strong and healthy. Visit the campus fitness and aquatic centers.",
        objectives: [
            {
                id: "fit",
                text: "Visit the Fitness and Recreation Center",
                completed: false,
            },
            {
                id: "pool",
                text: "Visit the Pool",
                completed: false,
            },
        ],
        reward: "150 XP",
        completed: false,
        status: "locked",
    },

// STORY QUEST 4: THE GRAND CAMPUS EXPEDITION
    {
        id: 8,
        type: "story",
        title: "The Grand Campus Expedition",
        description:
            "Explore the residence halls across campus and prove yourself to be a legendary navigator.",
        objectives: [
            {
                id: "brevard",
                text: "Visit Brevard Hall",
                completed: false,
            },
            {
                id: "austin",
                text: "Visit Austin Hall",
                completed: false,
            },
            {
                id: "vaughn",
                text: "Visit Vaughn Center",
                completed: false,
            },
            {
                id: "palm",
                text: "Visit Palm Apartments",
                completed: false,
            },
            {
                id: "jenkins",
                text: "Visit Jenkins Hall",
                completed: false,
            },
            {
                id: "mckay",
                text: "Visit McKay Hall",
                completed: false,
            },
            {
                id: "morsani",
                text: "Visit Morsani Hall",
                completed: false,
            },
        ],
        reward: "350 XP",
        completed: false,
        status: "locked",
    },

    // SIDE QUEST - GETTING TO KNOW THE GAME
    {
        id: 4,
        type: "side",
        title: "Getting to Know the Game",
        description:
            "Explore the campus by visiting three important buildings.",

        objectives: [
            {
                id: "mckay",
                text: "Walk to McKay Hall",
                completed: false,
            },
            {
                id: "morsani",
                text: "Walk to Morsani Hall",
                completed: false,
            },
            {
                id: "TECH",
                text: "Walk to the Health and Technology Building",
                completed: false,
            },
        ],

        reward: "100 XP",
        completed: false,
        status: "in_progress",
    },

    // SIDE QUEST - EXPLORE CAMPUS
    {
        id: 1,
        type: "side",
        title: "Explore Campus",
        description:
            "Visit three important campus locations.",

        objectives: [
            {
                id: "straz",
                text: "Visit Straz Hall",
                completed: false,
            },
            {
                id: "pepin",
                text: "Visit Pepin Stadium",
                completed: false,
            },
            {
                id: "library",
                text: "Visit Macdonald-Kelce Library",
                completed: false,
            },
        ],

        reward: "100 XP",
        completed: false,
        status: "in_progress",
    },

    // SIDE QUEST - FIRST STEPS
    {
        id: 2,
        type: "side",
        title: "First Steps",
        description:
            "Learn how to move around the campus.",

        objectives: [
            {
                id: "north",
                text: "Move north",
                completed: false,
            },
            {
                id: "south",
                text: "Move south",
                completed: false,
            },
            {
                id: "east",
                text: "Move east",
                completed: false,
            },
            {
                id: "west",
                text: "Move west",
                completed: false,
            },
        ],

        reward: "50 XP",
        completed: false,
        status: "in_progress",
    },

    // SIDE QUEST - WELCOME TO CAMPUS
    {
        id: 3,
        type: "side",
        title: "Welcome to Campus",
        description:
            "Begin your journey as a new student.",

        objectives: [
            {
                id: "campus",
                text: "Enter the campus",
                completed: false,
            },
        ],

        reward: "25 XP",
        completed: false,
        status: "in_progress",
    },
];

// QUEST WINDOW COMPONENT
export default function QuestWindow({
                                        player,
                                        quests = initialQuests,
                                    }) {

    const [selectedTab, setSelectedTab] = useState("Story");

    // FILTER QUESTS
    const visibleQuests = quests.filter((quest) => {

        // SHOW COMPLETED QUESTS
        if (selectedTab === "Completed") {
            return quest.completed;
        }

        // HIDE LOCKED AND COMPLETED QUESTS
        if (
            quest.completed ||
            quest.status === "locked"
        ) {
            return false;
        }

        // SHOW ACTIVE STORY QUESTS
        if (selectedTab === "Story") {
            return quest.type === "story";
        }

        // SHOW ACTIVE SIDE QUESTS
        return quest.type !== "story";
    });

    return (
        <View style={styles.window}>

            {/* CHARACTER STATUS */}
            <View style={styles.statusPanel}>

                <Text style={styles.statusTitle}>
                    CHARACTER STATUS
                </Text>

                <View style={styles.statusRow}>
                    <Text style={styles.statusLabel}>
                        Name
                    </Text>

                    <Text style={styles.statusValue}>
                        {player?.name ?? "Hero"}
                    </Text>
                </View>

                <View style={styles.statusRow}>
                    <Text style={styles.statusLabel}>
                        Level
                    </Text>

                    <Text style={styles.statusValue}>
                        {player?.level ?? 1}
                    </Text>
                </View>

                <View style={styles.statusRow}>
                    <Text style={styles.statusLabel}>
                        Health
                    </Text>

                    <Text style={styles.healthValue}>
                        {player?.health ?? 100} HP
                    </Text>
                </View>

                <View style={styles.statusRow}>
                    <Text style={styles.statusLabel}>
                        Attack
                    </Text>

                    <Text style={styles.statusValue}>
                        {player?.attackPower ?? 10}
                    </Text>
                </View>

                <View style={styles.statusRow}>
                    <Text style={styles.statusLabel}>
                        Experience
                    </Text>

                    <Text style={styles.experienceValue}>
                        {player?.experience ?? 0} XP
                    </Text>
                </View>

                <View style={styles.statusRow}>
                    <Text style={styles.statusLabel}>
                        Next Level Up
                    </Text>

                    <Text style={styles.experienceValue}>
                        {experienceForLevel(
                            (player?.level ?? 1) + 1
                        )} XP
                    </Text>
                </View>

            </View>

            {/* QUEST LOG HEADER */}
            <View style={styles.header}>
                <Text style={styles.title}>
                    QUEST LOG
                </Text>
            </View>

            {/* QUEST TABS */}
            <View style={styles.tabs}>

                {["Story", "Active", "Completed"].map((tab) => (
                    <Pressable
                        key={tab}
                        onPress={() => setSelectedTab(tab)}
                        style={[
                            styles.tab,
                            selectedTab === tab &&
                            styles.activeTab,

                            selectedTab === tab &&
                            tab === "Story" &&
                            styles.activeStoryTab,
                        ]}
                    >
                        <Text style={styles.tabText}>
                            {tab}
                        </Text>
                    </Pressable>
                ))}

            </View>

            {/* QUEST LIST */}
            <ScrollView
                style={styles.questList}
                showsVerticalScrollIndicator={true}
                nestedScrollEnabled={true}
            >

                {visibleQuests.length === 0 && (
                    <Text style={styles.emptyMessage}>

                        {selectedTab === "Completed"
                            ? "No completed quests yet."
                            : selectedTab === "Story"
                                ? "All available story quests completed!"
                                : "No active side quests available."}

                    </Text>
                )}

                {visibleQuests.map((quest) => {

                    const isStoryQuest =
                        quest.type === "story";

                    const completedCount =
                        quest.objectives.filter(
                            (objective) =>
                                typeof objective === "object" &&
                                objective !== null
                                    ? objective.completed
                                    : quest.completed
                        ).length;

                    const progress =
                        quest.objectives.length > 0
                            ? (
                            completedCount /
                            quest.objectives.length
                        ) * 100
                            : 0;

                    return (
                        <View
                            key={quest.id}
                            style={[
                                styles.questCard,
                                isStoryQuest &&
                                styles.storyQuestCard,
                            ]}
                        >

                            {/* QUEST TYPE */}
                            <Text
                                style={[
                                    styles.questType,
                                    isStoryQuest &&
                                    styles.storyQuestType,
                                ]}
                            >
                                {isStoryQuest
                                    ? "★ STORY QUEST"
                                    : "SIDE QUEST"}
                            </Text>

                            {/* QUEST TITLE */}
                            <Text style={styles.questTitle}>
                                {quest.title}
                            </Text>

                            {/* QUEST GIVER */}
                            {quest.id === 6 && (
                                <Text style={styles.questGiver}>
                                    Quest Giver: Captain Flint 🦜
                                </Text>
                            )}

                            {quest.id === 5 && (
                                <Text style={styles.questGiver}>
                                    Quest Giver: Edith
                                </Text>
                            )}

                            {/* QUEST DESCRIPTION */}
                            <Text style={styles.description}>
                                {quest.description}
                            </Text>

                            {/* OBJECTIVE COUNT */}
                            <Text style={styles.sectionTitle}>
                                Objectives ({completedCount}/
                                {quest.objectives.length})
                            </Text>

                            {/* PROGRESS BAR */}
                            <View style={styles.progressBackground}>

                                <View
                                    style={[
                                        styles.progressFill,
                                        {
                                            width: `${progress}%`,
                                        },
                                        quest.completed &&
                                        styles.completedProgress,
                                    ]}
                                />

                            </View>

                            {/* INDIVIDUAL OBJECTIVES */}
                            {quest.objectives.map(
                                (objective, index) => {

                                    const isObject =
                                        objective !== null &&
                                        typeof objective === "object";

                                    const isCompleted = isObject
                                        ? objective.completed
                                        : quest.completed;

                                    const objectiveText = isObject
                                        ? objective.text
                                        : objective;

                                    return (
                                        <Text
                                            key={
                                                isObject
                                                    ? objective.id
                                                    : index
                                            }
                                            style={[
                                                styles.objective,
                                                isCompleted &&
                                                styles.completedObjective,
                                            ]}
                                        >
                                            {isCompleted ? "✓" : "□"}{" "}
                                            {objectiveText}
                                        </Text>
                                    );
                                }
                            )}

                            {/* QUEST REWARD */}
                            <Text style={styles.reward}>
                                Reward: {quest.reward}
                            </Text>

                            {/* COMPLETED MESSAGE */}
                            {quest.completed && (
                                <Text style={styles.completedText}>
                                    ✓ QUEST COMPLETED
                                </Text>
                            )}

                        </View>
                    );
                })}

            </ScrollView>

        </View>
    );
}

// QUEST WINDOW STYLING
const styles = StyleSheet.create({

    window: {
        width: "100%",
        height: "100%",
        backgroundColor: "#202020",
        borderWidth: 3,
        borderColor: "#8c8c8c",
        borderRadius: 4,
        padding: 10,
    },

    statusPanel: {
        backgroundColor: "#292929",
        borderWidth: 2,
        borderColor: "#8c8c8c",
        padding: 10,
        marginBottom: 12,
    },

    statusTitle: {
        color: "#f4d58d",
        fontSize: 16,
        fontWeight: "bold",
        letterSpacing: 1,
        marginBottom: 10,
    },

    statusRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 6,
    },

    statusLabel: {
        color: "#CCCCCC",
        fontSize: 13,
    },

    statusValue: {
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "bold",
    },

    healthValue: {
        color: "#a5e6a5",
        fontSize: 13,
        fontWeight: "bold",
    },

    experienceValue: {
        color: "#f4d58d",
        fontSize: 13,
        fontWeight: "bold",
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottomWidth: 2,
        borderBottomColor: "#666",
        paddingBottom: 12,
    },

    title: {
        color: "#FFFFFF",
        fontSize: 20,
        fontWeight: "bold",
        letterSpacing: 2,
    },

    tabs: {
        flexDirection: "row",
        marginTop: 12,
        marginBottom: 10,
        gap: 4,
    },

    tab: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 4,
        backgroundColor: "#343434",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#666",
    },

    activeTab: {
        backgroundColor: "#646464",
    },

    activeStoryTab: {
        backgroundColor: "#51432c",
        borderColor: "#c6a15b",
    },

    tabText: {
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "bold",
    },

    questList: {
        flex: 1,
    },

    questCard: {
        backgroundColor: "#303030",
        borderWidth: 1,
        borderColor: "#777",
        padding: 10,
        marginBottom: 12,
        borderRadius: 4,
    },

    storyQuestCard: {
        backgroundColor: "#352e23",
        borderColor: "#c6a15b",
        borderWidth: 2,
    },

    questType: {
        color: "#AAAAAA",
        fontSize: 10,
        fontWeight: "bold",
        letterSpacing: 1,
        marginBottom: 6,
    },

    storyQuestType: {
        color: "#c6a15b",
    },

    questTitle: {
        color: "#f4d58d",
        fontSize: 17,
        fontWeight: "bold",
    },

    questGiver: {
        color: "#c6a15b",
        fontSize: 12,
        fontStyle: "italic",
        marginTop: 5,
    },

    description: {
        color: "#DDDDDD",
        fontSize: 13,
        marginTop: 6,
        marginBottom: 12,
        lineHeight: 19,
    },

    sectionTitle: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "bold",
        marginBottom: 6,
    },

    progressBackground: {
        height: 7,
        backgroundColor: "#181818",
        borderRadius: 4,
        overflow: "hidden",
        marginBottom: 12,
    },

    progressFill: {
        height: "100%",
        backgroundColor: "#c6a15b",
        borderRadius: 4,
    },

    completedProgress: {
        backgroundColor: "#a5e6a5",
    },

    objective: {
        color: "#CCCCCC",
        fontSize: 13,
        marginBottom: 5,
    },

    completedObjective: {
        color: "#a5e6a5",
        textDecorationLine: "line-through",
    },

    reward: {
        color: "#a5e6a5",
        fontSize: 14,
        fontWeight: "bold",
        marginTop: 12,
    },

    completedText: {
        color: "#a5e6a5",
        fontSize: 13,
        fontWeight: "bold",
        marginTop: 10,
    },

    emptyMessage: {
        color: "#AAAAAA",
        fontSize: 14,
        textAlign: "center",
        marginTop: 20,
    },

});
