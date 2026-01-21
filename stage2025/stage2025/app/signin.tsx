import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Link, Stack, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import InputFile from "@/components/inputFile";
import React, { useState } from "react";
 import AsyncStorage from "@react-native-async-storage/async-storage";
 import { login } from "./utils/api";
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

const SignInScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const [error, setError] = useState("");
 

const handleSignIn = async () => {
  setError("");
  try {
    const data = await login(email, password);

    if (data.status === "success") {
      const user = data.user; 
      await AsyncStorage.setItem("clientId", user.id.toString());

      router.push("/(tabs)");
    } else {
      setError(data.message || "Email ou mot de passe incorrect");
    }
  } catch (error) {
    console.error("Erreur lors de la connexion :", error);
    setError("Erreur réseau ou serveur. Veuillez réessayer.");
  }
};


  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: "Sign in",
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
      />
      <View style={styles.container}>
        <Text style={styles.title}>Welcome back</Text>

        <InputFile
          placeholder="Email Address"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <InputFile
          placeholder="Password"
          keyboardType="default"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
{error ? <Text style={styles.errorText}>{error}</Text> : null}
        <TouchableOpacity style={styles.press} onPress={handleSignIn}>
          <Text style={styles.txt}>Sign in</Text>
        </TouchableOpacity>

        <Text>
          You haven't an account?
          <Link href="/signup" asChild>
            <TouchableOpacity>
              <Text style={styles.signin}> SignUp</Text>
            </TouchableOpacity>
          </Link>
        </Text>
      </View>
    </>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: Colors.beige,
  }, errorText: {
    color: 'red',
    marginTop: 10,
    marginBottom: 10,
    textAlign: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    letterSpacing: 1.2,
    color: Colors.black,
    marginBottom: 50,
  },
  signin: {
    color: Colors.bleu,
  },
  press: {
    backgroundColor: Colors.vert,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginTop: 20,
    marginBottom: 20,
  },
  txt: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
