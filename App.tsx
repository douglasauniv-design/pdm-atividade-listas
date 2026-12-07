import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import MotorcycleListScreen from "./screens/MotorcycleListScreen";

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <MotorcycleListScreen />
    </SafeAreaProvider>
  );
}
