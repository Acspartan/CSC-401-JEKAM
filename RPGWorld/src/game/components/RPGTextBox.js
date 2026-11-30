
import React from "react";

import {
    Modal,
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet,
    Image,
} from "react-native";

export default function RPGTextBox({
                                       visible,
                                       speaker,
                                       text,
                                       portrait,
                                       choices = [],
                                       input,
                                       onNext,
                                       nextLabel = "Next",
                                   }) {

    const disabled = input
        ? !String(input.value ?? "").trim()
        : false;

    return (

        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={() => {}}
        >

            <View style={styles.overlay}>

                <View style={styles.dialogueContainer}>

                    {/* CHARACTER PORTRAIT */}

                    {portrait && (
                        <Image
                            source={portrait}
                            style={styles.portrait}
                            resizeMode="contain"
                        />
                    )}

                    <View style={styles.dialogWindow}>

                        {/* CHARACTER NAME */}

                        <Text style={styles.title}>
                            {speaker}
                        </Text>

                        {/* CHARACTER DIALOGUE */}

                        <Text style={styles.message}>
                            {text}
                        </Text>

                        {/* PLAYER INPUT */}

                        {input && (
                            <TextInput
                                style={styles.nameInput}
                                value={input.value}
                                onChangeText={input.onChange}
                                placeholder={input.placeholder}
                                placeholderTextColor="#666"
                            />
                        )}

                        {/* DIALOGUE CHOICES */}

                        {choices.map((choice) => (

                            <Pressable
                                key={choice.label}
                                style={styles.choiceButton}
                                onPress={choice.onPress}
                            >

                                <Text style={styles.choiceText}>
                                    {choice.label}
                                </Text>

                            </Pressable>

                        ))}

                        {/* NEXT BUTTON */}

                        {choices.length === 0 && (

                            <Pressable
                                disabled={disabled}
                                style={[
                                    disabled && styles.disabledButton,
                                ]}
                                onPress={onNext}
                            >

                                <Text style={styles.footer}>
                                    {nextLabel === "Continue"
                                        ? "Next"
                                        : nextLabel}
                                </Text>

                            </Pressable>

                        )}

                    </View>

                </View>

            </View>

        </Modal>
    );
}

// ==========================================
// DIALOGUE STYLES
// MATCHES EDITH'S ORIGINAL DIALOG BOX
// ==========================================

const styles = StyleSheet.create({

    // Dialogue positioning

    overlay: {
        flex: 1,
        backgroundColor: "transparent",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: 20,
    },

    dialogueContainer: {
        width: "100%",
        alignItems: "flex-start",
    },

    // Character portrait

    portrait: {
        width: 200,
        height: 240,
        marginLeft: 15,
        marginBottom: -3,
    },

    // Main dialogue window

    dialogWindow: {
        width: "100%",
        backgroundColor: "#e2b27e",
        borderWidth: 4,
        borderColor: "#252525",
        borderRadius: 8,
        padding: 15,
    },

    // Character name

    title: {
        color: "#000000",
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10,
    },

    // Character dialogue

    message: {
        color: "#000000",
        fontSize: 16,
    },

    // Player input

    nameInput: {
        backgroundColor: "#fffaf2",
        borderColor: "#252525",
        borderWidth: 1,
        borderRadius: 6,
        marginTop: 10,
        paddingHorizontal: 10,
        paddingVertical: 8,
        color: "#252525",
    },

    // Dialogue choices

    choiceButton: {
        backgroundColor: "#fffaf2",
        borderColor: "#252525",
        borderWidth: 1,
        borderRadius: 6,
        padding: 10,
        marginTop: 10,
    },

    choiceText: {
        color: "#000000",
        fontSize: 16,
        textAlign: "center",
    },

    // Next button

    footer: {
        color: "#000000",
        marginTop: 12,
        textAlign: "right",
    },

    // Disabled button

    disabledButton: {
        opacity: 0.4,
    },

});
