
import React, {
    useState,
    useEffect,
} from "react";

import RPGTextBox from "./RPGTextBox";

// ==========================================
// CHARACTER PORTRAITS
// ==========================================

const FLINT_PORTRAIT = require(
    "../assets/portraits/Captin Flint.png"
);

const EDITH_PORTRAIT = require(
    "../assets/portraits/guide_port.png"
);

// ==========================================
// STORY QUEST COMPONENT
// ==========================================

export default function StoryQuest({
                                       quests = [],
                                   }) {

    const [step, setStep] = useState(0);

    // ======================================
    // FIND STORY QUESTS
    // ======================================

    const flintQuest = quests.find(
        (quest) => quest.id === 6
    );

    const edithQuest = quests.find(
        (quest) => quest.id === 5
    );

    const trainingQuest = quests.find(
        (quest) => quest.id === 7
    );

    const expeditionQuest = quests.find(
        (quest) => quest.id === 8
    );

    // ======================================
    // DIALOGUE CONTROLS
    // ======================================

    const nextStep = () => {

        setStep(
            (previousStep) => previousStep + 1
        );
    };

    // ======================================
    // CAPTAIN FLINT QUEST COMPLETION
    // ======================================

    useEffect(() => {

        if (
            step === 10 &&
            flintQuest?.completed
        ) {
            setStep(11);
        }

    }, [step, flintQuest?.completed]);

    // ======================================
    // PIRATE'S VOYAGE COMPLETION
    // ======================================

    useEffect(() => {

        if (
            step === 20 &&
            edithQuest?.completed
        ) {
            setStep(21);
        }

    }, [step, edithQuest?.completed]);

    // ======================================
    // TRAINING QUEST COMPLETION
    // ======================================

    useEffect(() => {

        if (
            step === 30 &&
            trainingQuest?.completed
        ) {
            setStep(31);
        }

    }, [step, trainingQuest?.completed]);

    // ======================================
    // EXPEDITION QUEST COMPLETION
    // ======================================

    useEffect(() => {

        if (
            step === 40 &&
            expeditionQuest?.completed
        ) {
            setStep(41);
        }

    }, [step, expeditionQuest?.completed]);

    // ======================================
    // STORY DIALOGUE
    // ======================================

    const dialogue = {

        // ==================================
        // QUEST 1: CAPTAIN FLINT
        // ==================================

        0: {
            speaker: "Captain Flint",
            text:
                "SQUAWK! Ahoy, matey! I'm Captain Flint, Edith's trusty parrot and your first guide!",
            onNext: nextStep,
        },

        1: {
            speaker: "Captain Flint",
            text:
                "Before ye can become a legendary pirate, ye must learn how to navigate these unfamiliar lands!",
            onNext: nextStep,
        },

        2: {
            speaker: "Captain Flint",
            text:
                "Use the WASD keys, arrow keys, or directional buttons on your screen to move.",
            onNext: nextStep,
        },

        3: {
            speaker: "Captain Flint",
            text:
                "Try moving north, south, east, and west. Open your Quest Log and select the Story tab to track your progress.",
            onNext: nextStep,
        },

        4: {
            speaker: "Captain Flint",
            text:
                `Complete all four movement objectives and earn ${flintQuest?.reward ?? "150 XP"}! Show me what ye can do, matey!`,
            nextLabel: "Begin Tutorial",
            onNext: () => setStep(10),
        },

        // Step 10 waits for quest completion

        11: {
            speaker: "Captain Flint",
            text:
                "SQUAWK! Well done, matey! Ye've mastered the art of moving around without getting yer feathers ruffled!",
            onNext: nextStep,
        },

        12: {
            speaker: "Captain Flint",
            text:
                `Captain Flint's Introduction is complete! You've earned ${flintQuest?.reward ?? "150 XP"}!`,
            onNext: nextStep,
        },

        13: {
            speaker: "Captain Flint",
            text:
                "My work here is done! Edith has another adventure waiting for ye. Fair winds, matey!",
            nextLabel: "Meet Edith",
            onNext: nextStep,
        },

        // ==================================
        // QUEST 2: THE PIRATE'S VOYAGE
        // ==================================

        14: {
            speaker: "Edith",
            text:
                "Excellent work, matey! Captain Flint tells me you've mastered the basics of movement.",
            onNext: nextStep,
        },

        15: {
            speaker: "Edith",
            text:
                "Now it's time for your first great adventure: The Pirate's Voyage!",
            onNext: nextStep,
        },

        16: {
            speaker: "Edith",
            text:
                "Your Quest Log has been updated. My quest has taken Captain Flint's place in the Story tab.",
            onNext: nextStep,
        },

        17: {
            speaker: "Edith",
            text:
                "Begin your adventure by visiting Morsani Hall, the Health and Technology Building, and McKay Hall.",
            onNext: nextStep,
        },

        18: {
            speaker: "Edith",
            text:
                "Next, visit the Health and Wellness Center and Vaughn Center. These locations will help ye discover important campus resources.",
            onNext: nextStep,
        },

        19: {
            speaker: "Edith",
            text:
                `Complete all five objectives and earn ${edithQuest?.reward ?? "200 XP"}! Keep your Quest Log close, matey!`,
            nextLabel: "Begin The Pirate's Voyage",
            onNext: () => setStep(20),
        },

        // Step 20 waits for quest completion

        21: {
            speaker: "Edith",
            text:
                "Shiver me timbers! You've completed The Pirate's Voyage!",
            onNext: nextStep,
        },

        22: {
            speaker: "Edith",
            text:
                `You've discovered important campus locations and earned ${edithQuest?.reward ?? "200 XP"}!`,
            onNext: nextStep,
        },

        // ==================================
        // QUEST 3: A PIRATE'S TRAINING
        // ==================================

        23: {
            speaker: "Captain Flint",
            text:
                "SQUAWK! Exploring campus is important, but a pirate needs strong muscles and healthy habits too!",
            onNext: nextStep,
        },

        24: {
            speaker: "Edith",
            text:
                "Flint is right! A healthy pirate is always prepared for the challenges of the open seas.",
            onNext: nextStep,
        },

        25: {
            speaker: "Edith",
            text:
                "Your next story quest is called A Pirate's Training. You'll discover two places where students can stay active.",
            onNext: nextStep,
        },

        26: {
            speaker: "Edith",
            text:
                "First, visit the Benson Alex Riseman Fitness and Recreation Center. It's a great place to exercise and improve your strength.",
            onNext: nextStep,
        },

        27: {
            speaker: "Captain Flint",
            text:
                "Then visit the Benson Alex Riseman Aquatic Center! Every good pirate should know how to handle the water!",
            onNext: nextStep,
        },

        28: {
            speaker: "Edith",
            text:
                "Remember, taking care of your physical health is just as important as keeping up with your studies.",
            onNext: nextStep,
        },

        29: {
            speaker: "Edith",
            text:
                `Visit both locations to complete your training and earn ${trainingQuest?.reward ?? "150 XP"}!`,
            nextLabel: "Begin Pirate Training",
            onNext: () => setStep(30),
        },

        // Step 30 waits for quest completion

        31: {
            speaker: "Captain Flint",
            text:
                "SQUAWK! Look at ye now, matey! Stronger, healthier, and ready to sail!",
            onNext: nextStep,
        },

        32: {
            speaker: "Edith",
            text:
                `Excellent work! You've completed A Pirate's Training and earned ${trainingQuest?.reward ?? "150 XP"}!`,
            onNext: nextStep,
        },

        // ==================================
        // QUEST 4: GRAND CAMPUS EXPEDITION
        // ==================================

        33: {
            speaker: "Edith",
            text:
                "You've learned how to navigate campus, discovered important resources, and found places to stay healthy.",
            onNext: nextStep,
        },

        34: {
            speaker: "Edith",
            text:
                "But every legendary pirate needs to know where their fellow crewmates call home.",
            onNext: nextStep,
        },

        35: {
            speaker: "Captain Flint",
            text:
                "SQUAWK! It's time for The Grand Campus Expedition! Explore the residence halls scattered across campus!",
            onNext: nextStep,
        },

        36: {
            speaker: "Edith",
            text:
                "Begin by visiting Brevard Hall, Austin Hall, and Vaughn Center.",
            onNext: nextStep,
        },

        37: {
            speaker: "Edith",
            text:
                "Then make your way to Palm Apartments and Jenkins Hall. Keep an eye on your Quest Log so you don't miss any locations.",
            onNext: nextStep,
        },

        38: {
            speaker: "Captain Flint",
            text:
                "Finally, visit McKay Hall and Morsani Hall! Ye may have visited some of these places before, but now it's time to complete the grand expedition!",
            onNext: nextStep,
        },

        39: {
            speaker: "Edith",
            text:
                `Visit all seven residence halls and earn ${expeditionQuest?.reward ?? "350 XP"}! Show us what a legendary navigator can do!`,
            nextLabel: "Begin Grand Expedition",
            onNext: () => setStep(40),
        },

        // Step 40 waits for quest completion

        41: {
            speaker: "Edith",
            text:
                "Shiver me timbers! You've completed The Grand Campus Expedition!",
            onNext: nextStep,
        },

        42: {
            speaker: "Captain Flint",
            text:
                "SQUAWK! From a beginner who could barely navigate to a legendary explorer of the campus!",
            onNext: nextStep,
        },

        43: {
            speaker: "Edith",
            text:
                `You've earned ${expeditionQuest?.reward ?? "350 XP"} and completed your final story quest!`,
            onNext: nextStep,
        },

        44: {
            speaker: "Edith",
            text:
                "You've discovered important campus resources, learned where to stay healthy, and explored the places your fellow students call home.",
            onNext: nextStep,
        },

        45: {
            speaker: "Captain Flint",
            text:
                "SQUAWK! You're officially a legendary campus pirate! There are still side quests and adventures waiting for ye!",
            onNext: nextStep,
        },

        46: {
            speaker: "Edith",
            text:
                "Your journey has only just begun. Keep exploring, meeting new people, and making the most of your time here. Good luck and fair winds, matey!",
            nextLabel: "Continue Exploring",
            onNext: () => setStep(50),
        },
    };

    // ======================================
    // GET CURRENT DIALOGUE
    // ======================================

    const currentDialogue = dialogue[step];

    // Hide dialogue while completing quests
    if (!currentDialogue) {
        return null;
    }

    // ======================================
    // SELECT CHARACTER PORTRAIT
    // ======================================

    const portrait =
        currentDialogue.speaker === "Captain Flint"
            ? FLINT_PORTRAIT
            : EDITH_PORTRAIT;

    // ======================================
    // DISPLAY RPG TEXT BOX
    // ======================================

    return (

        <RPGTextBox

            visible={true}

            speaker={currentDialogue.speaker}

            text={currentDialogue.text}

            portrait={portrait}

            choices={
                currentDialogue.choices ?? []
            }

            input={currentDialogue.input}

            onNext={currentDialogue.onNext}

            nextLabel={
                currentDialogue.nextLabel ??
                "Continue"
            }

        />
    );
}
