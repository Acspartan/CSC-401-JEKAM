
export function updateQuestProgress(quests, objectiveId) {

    // NORMALIZE OBJECTIVE IDS
    const normalizeId = (id) => {
        const value = String(id ?? "")
            .trim()
            .toLowerCase();

        const aliases = {
            mackay: "mckay",
            "health-wellness": "dickey",
            "health and wellness center": "dickey",
            "health and technology building": "tech",
            "mckay hall": "mckay",
            "morsani hall": "morsani",
            "vaughn center": "vaughn",
        };

        return aliases[value] ?? value;
    };

    const targetId = normalizeId(objectiveId);

    if (!targetId) {
        return quests;
    }

    let questsChanged = false;

    // UPDATE ACTIVE QUESTS
    const updatedQuests = quests.map((quest) => {

        // IGNORE COMPLETED OR LOCKED QUESTS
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

                // MATCH BUILDING OR MOVEMENT OBJECTIVE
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

        // CHECK QUEST COMPLETION
        const completed = objectives.every(
            (objective) => objective?.completed === true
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

    // CHECK CAPTAIN FLINT'S QUEST
    const flintCompleted = updatedQuests.some(
        (quest) =>
            quest.id === 6 &&
            quest.completed
    );

    // UNLOCK EDITH'S QUEST
    const finalQuests = updatedQuests.map((quest) => {

        if (
            flintCompleted &&
            quest.id === 5 &&
            quest.status === "locked"
        ) {
            questsChanged = true;

            return {
                ...quest,
                status: "in_progress",
            };
        }

        return quest;
    });

    // AVOID UNNECESSARY STATE UPDATES
    return questsChanged ? finalQuests : quests;
}
