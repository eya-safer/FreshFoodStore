import React from "react";
import { View, Text, SafeAreaView, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router"; 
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
const Profile = () => {
  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topSection}>
          <View style={styles.propicArea}>
            <Image
              source={require("@/assets/app/profile.png")}
              style={styles.img}
            />
            
          </View><Text style={styles.nom}> User Name</Text>
        </View>
        <View style={styles.btnSection}>
          <View style={styles.btnArea}>
            <View style={styles.iconArea}>
              <Image
                source={require("@/assets/app/account.png")}
                style={styles.iconStyle}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.buttonName}>Account</Text>
             <TouchableOpacity onPress={()=> router.push("/profile1")}><Ionicons name="chevron-forward" size={20} color="black" />
</TouchableOpacity>
          </View>
          <View style={styles.sp}></View>
          <View style={styles.btnArea}>
            <View style={styles.iconArea}>
              <Image
                source={require("@/assets/app/about.png")}
                style={styles.iconStyle}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.buttonName}>About Us</Text>
             <Ionicons name="chevron-forward" size={20} color="black" />

          </View>
          <View style={styles.sp}></View>
          <View style={styles.btnArea}>
            <View style={styles.iconArea}>
              <Image
                source={require("@/assets/app/setting.png")}
                style={styles.iconStyle}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.buttonName}>Setting</Text>
             <Ionicons name="chevron-forward" size={20} color="black" />

          </View>
          <View style={styles.sp}></View>
          <View style={styles.btnArea}>
            <View style={styles.iconArea}>
              <Image
                source={require("@/assets/app/logout.png")}
                style={styles.iconStyle}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.buttonName}>LogOut</Text>
            <TouchableOpacity onPress={()=> router.push("/welcome")}><Ionicons name="chevron-forward" size={20} color="black" />
</TouchableOpacity>
             
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default Profile;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.beige,
  },
  safeArea: {
    flex: 1,
  },
  topSection: {
    height: 300,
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
  img: {
    width: "100%",
    height: "100%",
  },
  nom: {
    marginTop: 20,
    color: Colors.vert,
    fontSize: 30,
  },
  btnSection: {
   // padding: 15,
    paddingLeft:25,
    paddingRight:25
  },
  btnArea: { flexDirection: "row" },
  iconArea: {
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    
  },
  buttonName: {
    width:300,
    fontSize:20,
    color:Colors.vert,
    marginLeft:20,
    

  },
  iconStyle: {
    width: 30,
    height: 30,
    marginLeft:10
  },
  sp:{
    height:1,
    backgroundColor:Colors.gray,
    marginBottom:20,
    marginTop:15
  }
});
