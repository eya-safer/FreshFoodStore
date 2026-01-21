import InputFile from "@/components/inputFile";
import { Ionicons } from "@expo/vector-icons";
import { Link, router, Stack } from "expo-router";
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { signup } from "./utils/api";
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
type Props = {};
const SignUpScreen = () => {
  const [nom,setNom]=useState("");
  const [prenom,setPrenom]=useState("");
  const [telephone,setTelephone]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [confirmPassword,setConfirmPassword]=useState("");
  const [adresse, setAdresse] = useState("");
  const handleSignUp=async () => {
    if(password!==confirmPassword){
      Alert.alert("error","Passwords do not match");
      return;
    }
    try{
      const newUser=await signup(nom,prenom,email,password,telephone,adresse);
      console.log("utilisateur creer avec succés:",newUser)
      Alert.alert("Success", "Account created successfully");
      router.push("/(tabs)");
    }catch(error:any){

      console.error("Error during signup:",error);
      Alert.alert("Error", error.message || "Failed to sign up");
    
    }
    
  }
  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: "Sign up",
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
      />

      <View style={styles.container}>
        <Text style={styles.title}>Create an account </Text>
        <InputFile placeholder="Name" value={nom} onChangeText={setNom} />
        <InputFile placeholder=" Family Name" value={prenom} onChangeText={setPrenom} />
        <InputFile placeholder="Phone number" keyboardType="phone-pad" value={telephone} onChangeText={setTelephone} />

        <InputFile placeholder="Email Address" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <InputFile placeholder="Password" secureTextEntry={true} value={password} onChangeText={setPassword} />
        <InputFile placeholder="Confirm password" secureTextEntry={true} value={confirmPassword} onChangeText={setConfirmPassword} />
        <InputFile placeholder="Address" value={adresse} onChangeText={setAdresse} />
        <TouchableOpacity style={styles.btn} onPress={handleSignUp}>
          <Text style={styles.btnTxt}>SignUp</Text>
        </TouchableOpacity>
        <Text>
          Already have an account ?
          <Link href={"/signin"} asChild>
            <TouchableOpacity>
              <Text style={styles.signup}>SignIn</Text>
            </TouchableOpacity>
          </Link>
        </Text>
        <View style={styles.divider} />
      </View>
    </>
  );
};
export default SignUpScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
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
});
