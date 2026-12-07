import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#1e293b",
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  model: {
    fontSize: 16,
    fontWeight: "600",
    color: "#f8fafc",
  },
  brand: {
    fontSize: 13,
    color: "#94a3b8",
  },
  yearBadge: {
    backgroundColor: "#1e293b",
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  yearText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#cbd5e1",
  },
});

export default styles;
