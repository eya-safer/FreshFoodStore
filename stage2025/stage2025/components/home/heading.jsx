import { View, TouchableOpacity, StyleSheet ,Text} from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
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

const sizes = {
  xSmall: 10,
  small: 12,
  medium: 16,
  large: 20,
  xlarge: 24,
  xxlarge: 44,
};
const Heading = ({ title,style }) => {
  return (
    <View style={[styles.container,style]}>
      <View style={styles.header}>
        <Text style={styles.headerTxt}>{title}</Text>
        <TouchableOpacity>
          <Ionicons name="grid" size={24} color={Colors.vert} />
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default Heading;
const styles = StyleSheet.create({
  container: {
    marginTop:10,
    marginHorizontal: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerTxt: {
    fontFamily: "semibold",
    fontSize: sizes.xlarge,
  },
});
