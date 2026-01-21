import { Feather, Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, TextInput, StyleSheet, ScrollView, Modal, ActivityIndicator } from 'react-native';
import { router } from "expo-router";
import Carousel1 from '@/components/home/carousel';
import Heading from '@/components/home/heading';
import Product from '@/components/home/productCart';
import EditImage from '@/components/editImage';

// 🔹 importer tes fonctions API
import { categories as fetchCategories, Getproducts as fetchProducts } from '@/app/utils/api';

const Colors = {
  black: "#000",
  gray: "#888",
  beige: "#F5F0E6",
  Bclair2: "#FAF7F0",
  vert: "#12322E",
  white: "#FFFFFF"
};

const sizes = {
  xSmall: 10,
  small: 12,
  medium: 16,
  large: 20,
  xlarge: 24
};

const Categorie = () => {
  const [isEditImageVisible, setIsEditImageVisible] = useState(false);

  // 🔹 données venant de l’API
  const [categories, setCategories] = useState<any[]>([]);
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);

  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Charger catégories + produits depuis l’API
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [cats, prods] = await Promise.all([
          fetchCategories(),
          fetchProducts(),
        ]);
        setCategories(cats);
        setAllProducts(prods);
        setFilteredProducts(prods);
      } catch (err: any) {
        setError(err.message || "Erreur lors du chargement");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Recherche produit
  useEffect(() => {
    const filtered = allProducts.filter((prod) => {
      const nom = prod?.nomProd ?? ""; // sécurité
      return nom.toLowerCase().includes(searchText.toLowerCase());
    });
    setFilteredProducts(filtered);
  }, [searchText, allProducts]);

  const handleCategoryPress = (id: string) => {
    router.push(`/categorie/${id}`);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color={Colors.vert} style={{ marginTop: 50 }} />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: "red", margin: 20 }}>{error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* 🔎 barre de recherche */}
      <View style={styles.search}>
        <TouchableOpacity>
          <Feather name="search" size={24} style={styles.searchIcon} />
        </TouchableOpacity>
        <View style={styles.searchW}>
          <TextInput
            style={styles.searchInput}
            placeholder="Que cherchez-vous ?"
            placeholderTextColor={Colors.gray}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
        <TouchableOpacity style={styles.searchbtn}>
          <Ionicons
            name="camera-outline"
            size={sizes.xlarge}
            color={Colors.Bclair2}
            onPress={() => setIsEditImageVisible(true)}
          />
        </TouchableOpacity>
      </View>

      <ScrollView>
        {/* 🔹 affichage catégories */}
        <View style={styles.btnSection}>
         {categories.map((cat) => (
  <View key={cat.id}>
    <View style={styles.btnArea}>
      <Text style={styles.buttonName}>{cat.nom}</Text>
      <TouchableOpacity onPress={() => handleCategoryPress(cat.id.toString())}>
        <Ionicons name="chevron-forward" size={20} color="black" />
      </TouchableOpacity>
    </View>
    <View style={styles.sp}></View>
  </View>
))}

        </View>

        <Carousel1 />
        <Heading title="Produits en promotion" style={undefined} />
        <Product />
      </ScrollView>

      {/* 🔹 modal édition image */}
      <Modal
        visible={isEditImageVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsEditImageVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <EditImage onClose={() => setIsEditImageVisible(false)} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Categorie;

// 🎨 styles (inchangés)
const styles = StyleSheet.create({
  search: {
    flexDirection: "row",
    justifyContent: "center",
    alignContent: "center",
    marginHorizontal: sizes.small,
    backgroundColor: Colors.white,
    borderRadius: sizes.medium,
    marginVertical: sizes.medium,
    height: 50,
  },
  searchIcon: {
    marginHorizontal: 20,
    color: Colors.gray,
    marginTop: sizes.medium
  },
  searchW: {
    flex: 1,
    backgroundColor: Colors.white,
    marginRight: sizes.xSmall,
    borderRadius: sizes.xSmall,
  },
  searchInput: {
    fontFamily: "regular",
    width: "100%",
    height: "100%",
    paddingHorizontal: sizes.small,
    color: Colors.gray
  },
  searchbtn: {
    width: 50,
    height: "100%",
    borderRadius: sizes.medium,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.vert,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.beige,
  },
  btnSection: {
    paddingLeft: 25,
    paddingRight: 25,
  },
  btnArea: { flexDirection: "row" },
  buttonName: {
    width: 300,
    fontSize: 20,
    color: Colors.vert,
    marginLeft: 20,
  },
  sp: {
    height: 1,
    backgroundColor: Colors.gray,
    marginBottom: 20,
    marginTop: 15,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalBox: {
    backgroundColor: Colors.white,
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: 200,
    maxHeight: "70%",
  },
});
