import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image
} from "react-native";
import React from "react";
import { Link, Stack } from "expo-router";

import {LinearGradient} from 'expo-linear-gradient';

import { Ionicons } from '@expo/vector-icons';
type Props = {};
const Colors = {
  black: "#000",
  gray: "#888",
  bleu:"#0000FF"
};

const WelcomeScreen = (props: Props) => {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <ImageBackground
        source={require("@/assets/app/welcome.png")}
        style={styles.back}
        resizeMode="cover"
      >
      <View style={styles.container}>
        <LinearGradient colors={["transparent",'rgba(245, 240, 230,0.9)','rgba(245, 240, 230,1)']} style={styles.background}>
        <View style={styles.wrapper}> 
          <Image
  source={require('assets/app/logopng.png')}
  style={{ width: 150, height: 150 }}
/>

          <Text style={styles.title}>Fresh Food</Text>
        <Text style={styles.description}>Easy Solution</Text>
        <View style={styles.login}> <Link href={"/signup"} asChild>
          <TouchableOpacity style={styles.button}>
            <Ionicons name="mail-outline" size={20} color={Colors.black}></Ionicons>
            <Text style={styles.btnTxt}>Continue with email </Text>
          </TouchableOpacity>
        </Link></View>
        <View style={styles.login}> <Link href={"/signup"} asChild>
          
        </Link></View>
        <Text>Already have an account ?
        <Link href={"/signin"} asChild>
          <TouchableOpacity>
            <Text style={styles.signup}>SignIn</Text>
          </TouchableOpacity>
        </Link></Text></View>
        </LinearGradient>
      </View></ImageBackground>
    </>
  );
};
export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  background:{
    flex:1,
    position:'absolute',
    top:0,
    bottom:0,
    left:0,
    right:0,
    justifyContent:"flex-end"
  },
  wrapper:{
paddingBottom:50,
paddingHorizontal:20,
alignItems:"center"
  },
  title:
  {
    fontSize:22,
    color:"#12322E",
    fontWeight:'700',
    letterSpacing:2.4,
    marginBottom:5

  },
  description:{
    fontSize:14,
    color:Colors.gray,
    letterSpacing:1.2,
    lineHeight:30,
    marginBottom:20
  },
  login:{
    alignSelf:"stretch"
  },
  button:{
    flexDirection:'row',
    padding:10,
    borderColor:Colors.gray,
    borderWidth:StyleSheet.hairlineWidth,
   alignItems:"center",
   justifyContent:"center",
   gap:5,
   marginBottom:50,
   borderRadius:25,
  },
  btnTxt:{
    fontSize:14,
    fontWeight:'600',
    color:Colors.black,
    

  },
  back: {
  flex: 1,
  width: '100%',
  height: '100%',
},
signup:{
  color:Colors.bleu
}
});
