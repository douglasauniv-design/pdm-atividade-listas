import { Text, View } from "react-native";
import styles from "./styles";

interface SectionFooterProps {
  total: number;
}

// Rodapé da seção (desafio extra): quantas motos a categoria tem
export default function SectionFooter({ total }: SectionFooterProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Total: {total} motocicletas</Text>
    </View>
  );
}
