
// ==========================================
// STORY QUEST ORDER
// ==========================================

const STORY_QUEST_ORDER = [
    6, // Captain Flint's Introduction
    5, // The Pirate's Voyage
    7, // A Pirate's Training
    8, // The Grand Campus Expedition
];

// ==========================================
// NORMALIZE OBJECTIVE IDS
// ==========================================

function normalizeId(id) {

    const value = String(id ?? "")
        .trim()
        .toLowerCase();

    const aliases = {
        mackay: "mckay",
        "mckay hall": "mckay",
        "morsani hall": "morsani",
        "brevard hall": "brevard",
        "austin hall": "austin",
        "jenkins hall": "jenkins",
        "palm apartments": "palm",
        "vaughn center": "vaughn",
        "health-wellness": "dickey",
        "health and wellness center": "dickey",
        "health and technology building": "tech",
        "gym": "fit",
        "fitness center": "fit",
        "aquatic center": "pool",
    };

    return aliases[value] ?? value;
}

// ==========================================
// UPDATE QUEST PROGRESS
// ==========================================

export function updateQuestProgress(
    quests,
    objectiveId
) {

    const targetId = normalizeId(objectiveId);

    if (!targetId) {
        return quests;
    }

    let questsChanged = false;

    // ======================================
    // UPDATE ACTIVE QUESTS
    // ======================================

    const updatedQuests = quests.map((quest) => {

        if (
            quest.completed ||
            quest.status === "locked"
        ) {
            return quest;
        }

        let changed = false;

        const objectives = quest.objectives.map(
            (objective) => {

                if (
                    !objective ||
                    typeof objective !== "object"
                ) {
                    return objective;
                }

                if (
                    normalizeId(objective.id) === targetId &&
                    !objective.completed
                ) {

                    changed = true;

                    return {
                        ...objective,
                        completed: true,
                    };
                }

                return objective;
            }
        );

        if (!changed) {
            return quest;
        }

        questsChanged = true;

        const completed = objectives.every(
            (objective) =>
                objective?.completed === true
        );

        return {
            ...quest,
            objectives,
            completed,
            status: completed
                ? "completed"
                : "in_progress",
        };
    });

    // ======================================
    // UNLOCK NEXT STORY QUEST
    // ======================================

    const finalQuests = updatedQuests.map((quest) => {

        const storyIndex =
            STORY_QUEST_ORDER.indexOf(quest.id);

        // Ignore side quests and first story quest
        if (
            storyIndex <= 0 ||
            quest.status !== "locked" ||
            quest.completed
        ) {
            return quest;
        }

        // Check that all previous story quests
        // have been completed
        const previousQuestIds =
            STORY_QUEST_ORDER.slice(0, storyIndex);

        const previousQuestsCompleted =
            previousQuestIds.every((questId) =>

                updatedQuests.some(
                    (previousQuest) =>
                        previousQuest.id === questId &&
                        previousQuest.completed
                )
            );

        if (!previousQuestsCompleted) {
            return quest;
        }

        questsChanged = true;

        return {
            ...quest,
            status: "in_progress",
        };
    });

    // Avoid unnecessary React state updates
    return questsChanged
        ? finalQuests
        : quests;
}
