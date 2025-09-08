import { TextInput, View } from "react-native";
import FontAwesome from "@expo/vector-icons/build/FontAwesome";

import { useRef } from "react";
const SearchBar = () => {
  const searchRef = useRef<TextInput>(null);

  return (
    <View className="flex flex-row items-center gap-2">
      <TextInput
        ref={searchRef}
        placeholder="Search..."
        placeholderTextColor={"#C4C4C4"}
        className="relative grow p-4 text-sm bg-secondary text-white rounded-2xl font-roboto"
      />

      <FontAwesome
        name="search"
        size={24}
        color="#C4C4C4"
        className="absolute top-1/2 right-0 m-auto -translate-x-1/2 -translate-y-1/2"
        onPress={() => {
          if (searchRef.current) {
            searchRef.current.focus();
          }
        }}
      />
    </View>
  );
};

export default SearchBar;
