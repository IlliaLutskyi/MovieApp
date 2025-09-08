import TabLabel from "@/components/TabLabel";
import Foundation from "@expo/vector-icons/build/Foundation";
import FontAwesome from "@expo/vector-icons/build/FontAwesome";
import { Tabs } from "expo-router";

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 100,
          borderColor: "#0296E5",
          borderTopWidth: 2,
          backgroundColor: "#242A32",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "movies",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabLabel
              focused={focused}
              title="Home"
              icon={
                <Foundation
                  name="home"
                  size={24}
                  color={`${focused ? "#0296E5" : "white"}`}
                />
              }
            />
          ),
        }}
      />
      <Tabs.Screen
        name="Search"
        options={{
          title: "search",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabLabel
              focused={focused}
              title="Search"
              icon={
                <FontAwesome
                  name="search"
                  size={24}
                  color={`${focused ? "#0296E5" : "white"}`}
                />
              }
            />
          ),
        }}
      />
      <Tabs.Screen
        name="WatchList"
        options={{
          title: "Watch List",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabLabel
              focused={focused}
              title="Watch List"
              icon={
                <Foundation
                  name="bookmark"
                  size={24}
                  color={`${focused ? "#0296E5" : "white"}`}
                />
              }
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
