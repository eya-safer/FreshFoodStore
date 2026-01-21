import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
  Modal,
} from "react-native";
import productImages from "@/data/productImages"; // dictionnaire d’images locales
import { useLocalSearchParams, useRouter, useNavigation } from "expo-router";
import Heading from "@/components/home/heading";
import {
  api,
  getProductsByCategory,
  categories as getCategoriesAPI,
} from "../utils/api";
import { Feather, Ionicons } from "@expo/vector-icons";
import EditImage from "../../components/editImage";

const Colors = {
  black: "#000",
  gray: "#888",
  vert: "#12322E",
  white: "#FFF",
  Bclair2: "#FAF7F0",
  grayC: "#e0e0e0",
};

const sizes = {
  small: 12,
  medium: 16,
  large: 20,
  xlarge: 24,
};

const CategorieDetail = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const navigation = useNavigation();

  const [isEditImageVisible, setIsEditImageVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);
  const [fullData, setFullData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryName, setCategoryName] = useState(`Catégorie ${id}`);

  // Récupération du nom de la catégorie depuis l'API
  useEffect(() => {
    const fetchCategoryName = async () => {
      try {
        const cats = await getCategoriesAPI();
        const current = cats.find((cat) => cat.id === Number(id));
        if (current) setCategoryName(current.nom);
      } catch (err) {
        console.error("Erreur récupération catégories:", err);
      }
    };
    fetchCategoryName();
  }, [id]);

  // Récupération des produits de la catégorie
  useEffect(() => {
    navigation.setOptions({ headerShown: false });
    setIsLoading(true);

    const fetchData = async () => {
      try {
        const produitsCategorie = await getProductsByCategory(Number(id));
        setData(produitsCategorie);
        setFullData(produitsCategorie);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id, navigation]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query) {
      const filtered = fullData.filter((item) =>
        item.nom.toLowerCase().includes(query.toLowerCase())
      );
      setData(filtered);
    } else {
      setData(fullData);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <Text>Chargement...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "red" }}>Erreur: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back-circle" size={30} />
        </TouchableOpacity>
        <Heading title={categoryName} style={{ marginLeft: 8 }} />
      </View>

      {/* Barre de recherche */}
      <View style={styles.search}>
        <TouchableOpacity>
          <Feather name="search" size={24} style={styles.searchIcon} />
        </TouchableOpacity>
        <View style={styles.searchW}>
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher un produit"
            placeholderTextColor={Colors.gray}
            clearButtonMode="always"
            autoCapitalize="none"
            value={searchQuery}
            onChangeText={handleSearch}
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

      {/* Liste des produits */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/product/${item.id}`)}
          >
            <View style={styles.imageContainer}>
              {productImages[item.image] ? (
                <Image
                  source={productImages[item.image]}
                  style={styles.image}
                />
              ) : (
                <Text>Image non trouvée</Text>
              )}
            </View>
            <Text style={styles.title}>{item.nom}</Text>
            <Text style={styles.price}>{item.prix.toFixed(2)} TND</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Modal pour la recherche par image */}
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
    </View>
  );
};



export default CategorieDetail;



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Bclair2,
    padding: 12,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: sizes.medium,
    padding: 10,
    marginVertical: 8,
    width: "48%",
  },
  imageContainer: {
    backgroundColor: Colors.grayC,
    height: 100,
    marginBottom: 10,
    borderRadius: 10,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  title: {
    fontSize: sizes.medium,
    fontWeight: "600",
    marginBottom: 5,
    color: Colors.black,
  },
  price: {
    fontSize: sizes.medium,
    color: Colors.vert,
    fontWeight: "bold",
  },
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
    marginTop: sizes.medium,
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
    color: Colors.gray,
  },
  searchbtn: {
    width: 50,
    height: "100%",
    borderRadius: sizes.medium,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.vert,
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
