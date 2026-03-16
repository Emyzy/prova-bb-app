import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function Topo() {
    return (
        <View style={styles.container}>
            <Image
                source={require("../assets/logo_banco_do_brasil.png")}
                style={styles.logo}
                resizeMode="contain"
            />

            <Text style={styles.texto}>Olá, Emylly</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        marginBottom: 20
    },

    logo: {
        width: 180,
        height: 60,
    },

    texto: {
        fontSize: 16,
        marginTop: 5
    }
});