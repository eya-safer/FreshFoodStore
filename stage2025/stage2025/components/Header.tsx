// components/InputFile.tsx
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { View } from "react-native-reanimated/lib/typescript/Animated";
import { SearchBar } from "react-native-screens";

type Props = {};
const Colors = {
  black: "#000",
  gray: "#888",
  bleu: "#0000FF",
  beige: "#F5F0E6",
  Bclair: "#FCFBF7",
  Bclair2: "#FAF7F0",
  vert: "#12322E",
  white: "#FFFFFF",
  grayC: "#e0e0e0",
};
const Header = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>FF</Text>
      <Link href={'/(tabs)/categorie'}>
      <TouchableOpacity style={styles.SearchBar}>
        <Text>Search</Text>
        <Ionicons name="search-outline" size={20} color={Colors.gray} />
      </TouchableOpacity></Link>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.beige,
    paddingHorizontal: 20,
    paddingBottom: 10,
    gap: 15,
  },
  logo: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.beige,
  },
  SearchBar: {
    flex: 1,
    backgroundColor: Colors.beige,
    borderRadius: 5,
    paddingVertical: 8,
    paddingHorizontal: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
