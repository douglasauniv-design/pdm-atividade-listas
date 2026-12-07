import { Text, View } from "react-native";
import { Motorcycle } from "../../types/Motorcycle";
import styles from "./styles";

interface MotorcycleItemProps {
  motorcycle: Motorcycle;
}

// Uma linha da lista: modelo, marca e ano
export default function MotorcycleItem({ motorcycle }: MotorcycleItemProps) {
  return (
    <View style={styles.container}>
      <View style={styles.texts}>
        <Text style={styles.model}>{motorcycle.model}</Text>
        <Text style={styles.brand}>{motorcycle.brand}</Text>
      </View>

      <View style={styles.yearBadge}>
        <Text style={styles.yearText}>{motorcycle.year}</Text>
      </View>
    </View>
  );
}
