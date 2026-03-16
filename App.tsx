import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Topo from "./components/Topo";

export default function App() {
  return (
    <View style={styles.container}>

      <Topo />

      <View style={styles.areaAzul}>

        {/* Cartão de crédito */}
        <View style={styles.card}>
          <Text style={styles.titulo}>Cartão de crédito</Text>
          <Text style={styles.subtitulo}>Fatura</Text>

          <Text style={styles.valor}>R$ 1.500,00</Text>

          <TouchableOpacity style={styles.botao}>
            <Text style={styles.botaoTexto}>Pagar fatura</Text>
          </TouchableOpacity>
        </View>

        {/* Conta */}
        <View style={styles.card}>
          <Text style={styles.titulo}>Conta</Text>
          <Text style={styles.subtitulo}>Saldo disponível</Text>

          <Text style={styles.valor}>R$ 300,00</Text>

          <TouchableOpacity style={styles.botao}>
            <Text style={styles.botaoTexto}>Transferir</Text>
          </TouchableOpacity>
        </View>

        {/* Meus cartões */}
        <View style={styles.meusCartoes}>
          <Text style={styles.meusCartoesTexto}>Meus cartões</Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#FFF200",
    padding: 20
  },

  areaAzul: {
    backgroundColor: "#1E59AE",
    borderRadius: 20,
    padding: 30
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 20,
    marginBottom: 30
  },

  titulo: {
    fontSize: 16,
    fontWeight: "bold"
  },

  subtitulo: {
    fontSize: 14,
    color: "#1E59AE"
  },

  valor: {
    fontSize: 28,
    fontWeight: "bold",
    marginVertical: 15
  },

  botao: {
    backgroundColor: "#1E59AE",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignSelf: "flex-start"
  },

  botaoTexto: {
    color: "#FFF",
    fontWeight: "bold"
  },

  meusCartoes: {
    backgroundColor: "#FFF200",
    padding: 15,
    borderRadius: 10,
    alignItems: "center"
  },

  meusCartoesTexto: {
    fontWeight: "bold"
  }
});