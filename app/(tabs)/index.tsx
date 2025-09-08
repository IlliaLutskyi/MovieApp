import { Text, View } from "react-native";
import "expo-router/entry";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "@/components/SearchBar";
import Top10 from "@/components/Top10";
import Movies from "@/components/Movies";

export default function Home() {
  return (
    <SafeAreaView className="flex-1 gap-3 bg-primary">
      <View className="gap-3 px-6 pt-4">
        <Text className="font-roboto-bold text-xl text-white">
          What do you want to watch?
        </Text>
        <SearchBar />
      </View>

      <Top10 />
      <Movies />
    </SafeAreaView>
  );
}
