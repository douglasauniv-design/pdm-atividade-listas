import { SectionList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MotorcycleItem from "../../components/MotorcycleItem";
import SectionFooter from "../../components/SectionFooter";
import SectionHeader from "../../components/SectionHeader";
import { groupByCategory } from "../../helpers/groupByCategory";
import motorcycles from "../../mocks/motorcycles.json";
import styles from "./styles";

// Os dados são fixos: o agrupamento roda uma única vez, fora do componente
const sections = groupByCategory(motorcycles);

export default function MotorcycleListScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.title}>Catálogo de Motos</Text>
        <Text style={styles.subtitle}>
          {motorcycles.length} motocicletas em {sections.length} categorias
        </Text>
      </View>

      {/* SectionList: lista otimizada para itens agrupados com cabeçalho de seção */}
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MotorcycleItem motorcycle={item} />}
        renderSectionHeader={({ section }) => <SectionHeader title={section.title} />}
        renderSectionFooter={({ section }) => <SectionFooter total={section.data.length} />}
        stickySectionHeadersEnabled
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}
