import {
  View,
  Image,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Fontisto, Ionicons } from "@expo/vector-icons";
import WelcomePage from "@/components/home/home1";
import Carousel1 from "@/components/home/carousel";
import Heading from "@/components/home/heading";
import Product from "@/components/home/productCart";
import ProductPromo from "@/components/home/productPromo";
import { Link, router } from "expo-router";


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

const Home = () => {
  return (
    <SafeAreaView style={{ backgroundColor: Colors.beige, flex: 1 }}>
      <View style={styles.appBarW}>
        <View style={styles.appBar}>
          <TouchableOpacity onPress={() => router.push("/")}>
  <Ionicons name="location-outline" size={24} />
</TouchableOpacity>
          <Image
            source={require("@/assets/app/logopng.png")}
            style={styles.iconSmall}
          />
          <View style={{ alignItems: "flex-end" }}>
            <TouchableOpacity>
              <Image
                source={require("@/assets/app/login.png")}
                style={styles.img}
              />
            </TouchableOpacity>
            <Link href={"/signin"} asChild>
              <TouchableOpacity>
                <Text>Login</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </View>
      <ScrollView>
        <WelcomePage />
        <Carousel1 />
        <Heading title="Produits en promotion" style={styles.heading}/>
        <ProductPromo />
        <Product />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  txt: {
    fontFamily: "semibold",
    fontSize: sizes.medium,
    color: Colors.vert,
  },
  appBarW: {
    marginHorizontal: 22,
    marginTop: sizes.small,
  },
  appBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cartCount: {
    position: "absolute",
    bottom: 16,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: Colors.bleu,
    justifyContent: "center",
    zIndex: 999,
  },

  iconSmall: {
    width: 55,
    height: 55,
    resizeMode: "contain",
  },
  img: {
    width: 30,
    height: 30,
    marginLeft: 10,
  },
  heading: {
    marginTop: 10, 
  },
});
