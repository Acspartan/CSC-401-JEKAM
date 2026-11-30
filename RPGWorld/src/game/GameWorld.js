
import React from "react";
import {
    View,
    ScrollView,
    StyleSheet,
} from "react-native";

// Campus data
import buildings from "./data/buildings";

// Game components
import Building from "./components/Building";
import PlayableCharacterView from "./components/PlayableCharacter";
import StoryQuest from "./components/StoryQuest";

// Player management
import {
    usePlayerFlow,
    PlayerControls,
} from "./PlayerFlow";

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

const WORLD_WIDTH = 2100;
const WORLD_HEIGHT = 1250;

export default function GameWorld() {

    // Scene flow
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

    // Player flow
    const {
        player,
        movePlayer,
        awardExperience,
        savePlayerName,
    } = usePlayerFlow({
        worldWidth: WORLD_WIDTH,
        worldHeight: WORLD_HEIGHT,
        movementEnabled: activeScene === "campus",
        playerName,
        setPlayerName,
    });

    // Quest flow
    const {
        quests,
        questOpen,
        toggleQuestWindow,
    } = useQuestFlow(player, awardExperience);

    // Display story scenes
    if (scene?.type === "image") {
        return (
            <View style={styles.container}>

                <SceneScreen
                    activeScene={activeScene}
                    selectedSceneChoice={selectedSceneChoice}
                    selectedChoice={selectedChoice}
                    showSceneChoices={showSceneChoices}
                    player={player}
                    playerName={playerName}
                    onPlayerNameChange={setPlayerName}
                    onNameSubmit={savePlayerName}
                    onComplete={goToNextScene}
                    onChooseSceneOption={chooseSceneOption}
                />

            </View>
        );
    }

    // Display campus game world
    return (
        <View style={styles.container}>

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

                        {/* Campus buildings */}

                        {buildings.map((building) => (
                            <Building
                                key={building.id}
                                building={building}
                            />
                        ))}

                        {/* Playable character */}

                        <PlayableCharacterView
                            x={player.x}
                            y={player.y}
                        />

                    </View>

                </ScrollView>

            </ScrollView>

            {/* Directional controls */}

            <PlayerControls onMove={movePlayer} />

            {/* Quest window */}

            <QuestHUD
                player={player}
                quests={quests}
                questOpen={questOpen}
                onToggle={toggleQuestWindow}
            />

            {/* Story quest dialogue */}

            <StoryQuest quests={quests} />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    screen: {
        flex: 1,
        backgroundColor: "#7ec850",
    },

    gameWorld: {
        width: WORLD_WIDTH,
        height: WORLD_HEIGHT,
        backgroundColor: "#7ec850",
    },
});
