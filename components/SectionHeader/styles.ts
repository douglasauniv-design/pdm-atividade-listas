import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    // Fundo opaco: o cabeçalho fixo no topo cobre os itens que passam por baixo
    backgroundColor: "#1e293b",
    borderLeftWidth: 4,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 15,
    fontWeight: "bold",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
});

export default styles;
