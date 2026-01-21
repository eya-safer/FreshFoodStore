import { View, StyleSheet, Image, Dimensions } from "react-native";
import React from "react";
import Carousel from 'react-native-reanimated-carousel';

const { width } = Dimensions.get("window"); 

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



const Carousel1 = () => {
  const slides = [
    require("../../assets/categorie/biscuit.jpg"),
    require("../../assets/categorie/boisson.jpg"),
    require("../../assets/categorie/fruit.png"),
    require("../../assets/categorie/legume.jpg"),
    require("../../assets/categorie/epice.jpg"),
    require("../../assets/categorie/laitier.jpg"),
    require("../../assets/categorie/pain.jpg"),
    require("../../assets/categorie/pate.jpg"),
    require("../../assets/categorie/poisson.jpg"),
    require("../../assets/categorie/snack.jpg"),
  ];

  return (
    <View style={styles.carousel}>
      <Carousel
        loop
        autoPlay
        width={width*0.9}
        height={200}
        data={slides} 
        scrollAnimationDuration={1000}
        renderItem={({ item }) => (
          <Image
            source={item}
            style={{ width: "100%", height: 190,marginTop:4, borderRadius: 20 }}
            resizeMode="cover"
          />
        )}
      />
    </View>
  );
};

export default Carousel1;

const styles = StyleSheet.create({
  carousel: {
   // flex: 1,
    alignItems: "center",
  },
});
