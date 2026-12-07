import { Text, View } from "react-native";
import { CATEGORY_COLORS, DEFAULT_CATEGORY_COLOR } from "../../constants/categoryColors";
import styles from "./styles";

interface SectionHeaderProps {
  title: string;
}

// Cabeçalho da seção: o nome da categoria com a cor dela
export default function SectionHeader({ title }: SectionHeaderProps) {
  const color = CATEGORY_COLORS[title] ?? DEFAULT_CATEGORY_COLOR;

  return (
    <View style={[styles.container, { borderLeftColor: color }]}>
      <Text style={[styles.title, { color }]}>{title}</Text>
    </View>
  );
}
