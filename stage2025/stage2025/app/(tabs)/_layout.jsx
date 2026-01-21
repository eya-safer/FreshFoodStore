import { View, Text } from "react-native";
import React from "react";
import { Tabs } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";
import { HeaderShownContext } from "@react-navigation/elements";

export default function TabLayout (){
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "home",
          tabBarIcon: ({ color }) => <FontAwesome name="home" size={24} color={color} /> ,
          headerShown:false
        }}
      
      />
      <Tabs.Screen
        name="categorie"
        options={{
          title: "Categorie",
          tabBarIcon: ({ color }) => <FontAwesome name="list" size={24} color={color} />,
           headerShown:false
        }}
      />
      <Tabs.Screen
        name="panier"
        options={{
          title: "Panier",
          tabBarIcon: ({ color }) => (
            <FontAwesome name="shopping-bag" size={24} color={color} />
          ),
          tabBarBadge: 3, headerShown:false
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <FontAwesome name="user" size={24} color={color} />, headerShown:false
        }}
      />
    </Tabs>
  );
};

