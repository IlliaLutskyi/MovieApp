import { Text, View } from "react-native";

type Props = {
  focused: boolean;
  title: string;
  icon: React.ReactNode;
};
const TabLabel = ({ focused, icon, title }: Props) => {
  return (
    <View className="justify-center items-center gap-2 grow mt-10 h-10 w-20">
      <View>{icon}</View>
      <Text
        className={`text-xs font-roboto ${focused ? "text-highlight" : "text-white "}`}
      >
        {title}
      </Text>
    </View>
  );
};

export default TabLabel;
