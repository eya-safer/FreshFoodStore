import { TouchableOpacity, Text, View, Image, StyleSheet } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
// 🚨 1. Import your local image map
import productImages from "@/data/productImages";


const Colors = {
  black: "#000",
  gray: "#888",
  vert: "#12322E",
  white: "#FFFFFF",
  grayC: "#e0e0e0",
  // Ensure all necessary colors from styles are defined here
};

const sizes = {
  // Ensure all necessary sizes from styles are defined here
  small: 12,
  medium: 16,
  large: 20,
};

// 🚨 3. Component accepts a single 'product' object as a prop
const Promo = ({ product }) => {
  const router = useRouter();

  // Safety check: Don't render if product data is missing
  if (!product) return null;

  // 🚨 4. Use the productImages map with a safety fallback
  const imageSource = productImages[product.image] || defaultImage;

  return (
    // The component renders ONLY ONE item (no .map() needed)
    <TouchableOpacity
      // 🚨 Use the 'id' field from the backend
      key={product.id.toString()}
      onPress={() => router.push(`/product/${product.id}`)}
    >
      <View style={styles.container}>
        <View style={styles.imageCon}>
          {/* 🚨 Use the local image source */}
          <Image source={imageSource} style={styles.image} />
        </View>

        <View style={styles.details}>
          {/* 🚨 Use the 'nom' field from the backend */}
          <Text style={styles.titre} numberOfLines={1}>
            {product.nom}
          </Text>
          <Text style={styles.desc} numberOfLines={2}>
            {product.description}
          </Text>
          <Text style={styles.price}>
            {/* 🚨 Use the 'promo' field and display the correct price */}
            {product.promo ? product.promo.toFixed(2) : "N/A"} TND{" "}
            <Text style={styles.oldPrice}>{product.prix.toFixed(2)} TND</Text>
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default Promo;

const styles = StyleSheet.create({
  // ... (Vos styles existants sont corrects pour la mise en page)
  container: {
    width: 182,
    height: 240,
    marginEnd: 22,
    borderRadius: sizes.medium,
    backgroundColor: Colors.white,
  },
  imageCon: {
    flex: 1,
    width: 170,
    marginLeft: sizes.small / 2,
    marginTop: sizes.small / 2,
    borderRadius: sizes.small,
    overflow: "hidden",
    backgroundColor: Colors.grayC,
  },
  image: {
    aspectRatio: 1,
    resizeMode: "cover",
  },
  details: {
    padding: sizes.small,
  },
  titre: {
    // fontFamily: "bold", // Check font loading
    fontWeight: "bold",
    fontSize: sizes.large,
    marginBottom: 2,
  },
  desc: {
    // fontFamily: "regular", // Check font loading
    fontSize: sizes.small,
    color: Colors.gray,
  },
  price: {
    // fontFamily: "bold", // Check font loading
    fontWeight: "bold",
    fontSize: sizes.medium,
    color: Colors.vert, // Use vert for the promo price
  },
  oldPrice: {
    // fontFamily: "regular", // Check font loading
    fontSize: sizes.small,
    color: Colors.gray,
    textDecorationLine: "line-through",
    marginLeft: 4,
  },
});
