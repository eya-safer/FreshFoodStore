import InputFile from "@/components/inputFile";
import { Ionicons } from "@expo/vector-icons";
import { Link, router, Stack } from "expo-router";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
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
const profileSetting = () => {
  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: "Profile",
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
      />
      <ScrollView>
      <View style={styles.container}>
        <View style={styles.topSection}>
                  <View style={styles.propicArea}>
                    <Image
                      source={require("@/assets/app/profile.png")}
                      style={styles.img}
                    />
                    
                  </View>
                </View>
        <Text style={styles.title}>My account </Text>
        <InputFile placeholder="Name" defaultValue="eya" />
        <InputFile placeholder=" Family Name" defaultValue="safer" />
        <InputFile placeholder="Phone number" keyboardType="phone-pad" defaultValue="000" />
        <InputFile placeholder="Email Address" keyboardType="email-address"  defaultValue="eya@gmail.com"/>
        <InputFile placeholder="Password" secureTextEntry={true} defaultValue="1111" />
        <TouchableOpacity style={styles.btn}  onPress={() =>router.push("/(tabs)")}>
          <Text style={styles.btnTxt}>UpDate</Text>
        </TouchableOpacity>
        
        
      </View></ScrollView>
    </>
  );
};
export default profileSetting;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 60,
    backgroundColor: Colors.beige,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    letterSpacing: 1.2,
    color: Colors.black,
    marginBottom: 50,
  },
  btn: {
    backgroundColor: Colors.vert,
    paddingVertical: 15,
    paddingHorizontal: 20,
    
    alignItems: "center",
    borderRadius: 10,
    marginBottom: 20,
    width: "90%",
    justifyContent: "center",
  },
  btnTxt: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  signup: {
    color: Colors.bleu,
  },
  divider: {
    marginTop: 30,
    borderTopColor: Colors.gray,
    borderTopWidth: StyleSheet.hairlineWidth,
    width: "30%",
    marginBottom: 20,
  },
  img: {
    width: "100%",
    height: "100%",
  },
   topSection: {
    height: 150,
    justifyContent: "center",
    alignItems: "center",
  },
  propicArea: {
    width: 100,
    height: 100,
    borderRadius: "100%",
    backgroundColor: Colors.vert,
    borderWidth: 2,
    borderColor: Colors.vert,
  },
});

