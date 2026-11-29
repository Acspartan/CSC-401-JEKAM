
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
                                       nextLabel = "Continue",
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

                    <View style={styles.box}>

                        {/* CHARACTER NAME */}
                        <Text style={styles.speaker}>
                            {speaker}
                        </Text>

                        {/* CHARACTER DIALOGUE */}
                        <Text style={styles.text}>
                            {text}
                        </Text>

                        {/* PLAYER INPUT */}
                        {input && (
                            <TextInput
                                style={styles.input}
                                value={input.value}
                                onChangeText={input.onChange}
                                placeholder={input.placeholder}
                                placeholderTextColor="#AAAAAA"
                            />
                        )}

                        {/* DIALOGUE CHOICES */}
                        {choices.map((choice) => (
                            <Pressable
                                key={choice.label}
                                style={styles.button}
                                onPress={choice.onPress}
                            >
                                <Text style={styles.buttonText}>
                                    {choice.label}
                                </Text>
                            </Pressable>
                        ))}

                        {/* CONTINUE BUTTON */}
                        {choices.length === 0 && (
                            <Pressable
                                disabled={disabled}
                                style={[
                                    styles.button,
                                    disabled && styles.disabledButton,
                                ]}
                                onPress={onNext}
                            >
                                <Text style={styles.buttonText}>
                                    {nextLabel} ▶
                                </Text>
                            </Pressable>
                        )}

                    </View>

                </View>

            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({

    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.45)",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: 24,
    },

    dialogueContainer: {
        width: "100%",
        maxWidth: 900,
        alignItems: "flex-start",
    },

    portrait: {
        width: 200,
        height: 240,
        marginLeft: 15,
        marginBottom: -3,
    },

    box: {
        width: "100%",
        backgroundColor: "#292929",
        borderColor: "#c6a15b",
        borderWidth: 3,
        borderRadius: 8,
        padding: 20,
    },

    speaker: {
        color: "#f4d58d",
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 12,
    },

    text: {
        color: "#FFFFFF",
        fontSize: 17,
        lineHeight: 25,
        marginBottom: 16,
    },

    input: {
        color: "#FFFFFF",
        backgroundColor: "#202020",
        borderWidth: 1,
        borderColor: "#AAAAAA",
        borderRadius: 4,
        padding: 10,
        marginBottom: 12,
        fontSize: 16,
    },

    button: {
        backgroundColor: "#51432c",
        borderColor: "#c6a15b",
        borderWidth: 1,
        padding: 12,
        marginTop: 8,
        borderRadius: 4,
    },

    buttonText: {
        color: "#FFFFFF",
        fontWeight: "bold",
        textAlign: "center",
    },

    disabledButton: {
        opacity: 0.4,
    },

});
