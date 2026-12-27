import { View } from "react-native";
import GameSearch from "./../../components/GameSearch";

export default function Index() {
  return (
    <View style={{ flex: 1, backgroundColor: "#0e1620" }}>
      <GameSearch />
    </View>
  );
}
