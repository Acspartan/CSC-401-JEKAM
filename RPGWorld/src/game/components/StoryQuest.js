const FLINT_PORTRAIT = require("../assets/portraits/Captin Flint.png");

const EDITH_PORTRAIT = require("../assets/portraits/guide_port.png");
import React, { useState, useEffect } from "react";
import RPGTextBox from "./RPGTextBox";

export default function StoryQuest({ quests = [] }) {

    // STORY DIALOGUE STATE
    const [step, setStep] = useState(0);

    // FIND CAPTAIN FLINT'S QUEST
    const flintQuest = quests.find(
        (quest) => quest.id === 6
    );

    // FIND EDITH'S QUEST
    const edithQuest = quests.find(
        (quest) => quest.id === 5
    );

    // ADVANCE DIALOGUE
    const nextStep = () => {
        setStep((previousStep) => previousStep + 1);
    };

    // MONITOR CAPTAIN FLINT'S QUEST
    useEffect(() => {

        if (
            step === 10 &&
            flintQuest?.completed
        ) {
            setStep(11);
        }

    }, [step, flintQuest?.completed]);

    // MONITOR EDITH'S QUEST
    useEffect(() => {

        if (
            step === 20 &&
            edithQuest?.completed
        ) {
            setStep(21);
        }

    }, [step, edithQuest?.completed]);

    // STORY DIALOGUE
    const dialogue = {

        // ======================================
        // CAPTAIN FLINT INTRODUCTION
        // ======================================

        0: {
            speaker: "Captain Flint",

            text:
                "SQUAWK! Ahoy, matey! I'm Captain Flint, " +
                "Edith's trusty parrot and your first guide!",

            onNext: nextStep,
        },

        1: {
            speaker: "Captain Flint",

            text:
                "Before ye can become a legendary pirate, " +
                "ye must learn how to navigate these " +
                "unfamiliar lands!",

            onNext: nextStep,
        },

        2: {
            speaker: "Captain Flint",

            text:
                "Use the WASD keys, arrow keys, or the " +
                "directional buttons on your screen to move.",

            onNext: nextStep,
        },

        3: {
            speaker: "Captain Flint",

            text:
                "Try moving north, south, east, and west. " +
                "Open your Quest Log and select the Story " +
                "tab to track your progress.",

            onNext: nextStep,
        },

        4: {
            speaker: "Captain Flint",

            text:
                "Complete all four movement objectives " +
                `and earn ${flintQuest?.reward ?? "150 XP"}! ` +
                "Show me what ye can do, matey!",

            nextLabel: "Begin Tutorial",

            onNext: () => {
                setStep(10);
            },
        },

        // STEP 10:
        // WAIT FOR FLINT'S QUEST TO COMPLETE

        // ======================================
        // CAPTAIN FLINT COMPLETION
        // ======================================

        11: {
            speaker: "Captain Flint",

            text:
                "SQUAWK! Well done, matey! Ye've mastered " +
                "the art of moving around without getting " +
                "yer feathers ruffled!",

            onNext: nextStep,
        },

        12: {
            speaker: "Captain Flint",

            text:
                "Captain Flint's Introduction is complete! " +
                `You've earned ${flintQuest?.reward ?? "150 XP"}!`,

            onNext: nextStep,
        },

        13: {
            speaker: "Captain Flint",

            text:
                "My work here is done! Edith has another " +
                "adventure waiting for ye. Fair winds, matey!",

            nextLabel: "Meet Edith",

            onNext: nextStep,
        },

        // ======================================
        // EDITH INTRODUCTION
        // ======================================

        14: {
            speaker: "Edith",

            text:
                "Excellent work, matey! Captain Flint tells " +
                "me you've mastered the basics of movement.",

            onNext: nextStep,
        },

        15: {
            speaker: "Edith",

            text:
                "Now it's time for your first great adventure: " +
                "The Pirate's Voyage!",

            onNext: nextStep,
        },

        16: {
            speaker: "Edith",

            text:
                "Your Quest Log has been updated. Captain " +
                "Flint's quest is complete, and my quest " +
                "has taken its place in the Story tab.",

            onNext: nextStep,
        },

        17: {
            speaker: "Edith",

            text:
                "Begin your adventure by visiting Morsani Hall, " +
                "the Health and Technology Building, " +
                "and McKay Hall.",

            onNext: nextStep,
        },

        18: {
            speaker: "Edith",

            text:
                "Next, visit the Health and Wellness Center " +
                "and Vaughn Center. These locations will " +
                "help ye discover important campus resources.",

            onNext: nextStep,
        },

        19: {
            speaker: "Edith",

            text:
                "Complete all five objectives and earn " +
                `${edithQuest?.reward ?? "200 XP"}! ` +
                "Keep your Quest Log close and enjoy " +
                "your adventure!",

            nextLabel: "Begin The Pirate's Voyage",

            onNext: () => {
                setStep(20);
            },
        },

        // STEP 20:
        // WAIT FOR EDITH'S QUEST TO COMPLETE

        // ======================================
        // EDITH COMPLETION
        // ======================================

        21: {
            speaker: "Edith",

            text:
                "Shiver me timbers! You've completed " +
                "The Pirate's Voyage!",

            onNext: nextStep,
        },

        22: {
            speaker: "Edith",

            text:
                "You've discovered important locations " +
                "around campus and proven yourself to be " +
                "a worthy member of my crew!",

            onNext: nextStep,
        },

        23: {
            speaker: "Edith",

            text:
                `You've earned ${edithQuest?.reward ?? "200 XP"}! ` +
                "There are still plenty of side quests " +
                "and adventures waiting for ye.",

            onNext: nextStep,
        },

        24: {
            speaker: "Captain Flint",

            text:
                "SQUAWK! Congratulations, matey! Keep " +
                "exploring, collecting experience, and " +
                "becoming a legendary pirate!",

            onNext: nextStep,
        },

        25: {
            speaker: "Edith",

            text:
                "Your adventure has only just begun. " +
                "Explore the campus, meet new people, " +
                "and make the most of your journey. " +
                "Good luck and fair winds, matey!",

            nextLabel: "Continue Exploring",

            onNext: () => {
                setStep(30);
            },
        },
    };

    // GET CURRENT DIALOGUE
    const currentDialogue = dialogue[step];

    // HIDE DIALOGUE WHILE COMPLETING QUESTS
    if (!currentDialogue) {
        return null;
    }

    // DISPLAY RPG TEXT BOX
    return (
        <RPGTextBox
            visible={true}
            speaker={currentDialogue.speaker}
            text={currentDialogue.text}
            choices={currentDialogue.choices ?? []}
            input={currentDialogue.input}
            onNext={currentDialogue.onNext}
            nextLabel={
                currentDialogue.nextLabel ?? "Continue"
            }
        />
    );
}
