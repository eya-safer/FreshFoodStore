import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator, // Ajout pour l'état de chargement
} from "react-native";
import { SuperGridSectionList } from "react-native-super-grid";
import { useRouter } from "expo-router";

import { Getproducts } from "@/app/utils/api"; 
import Heading from "@/components/home/heading"; 
import productImages from "@/data/productImages"; // <-- Corrected spelling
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
    // ... vos définitions de tailles
    xSmall: 10,
    small: 12,
    medium: 16,
    large: 20,
    xlarge: 24,
    xxlarge: 44,
};

const Product = () => {
    const router = useRouter();
    
    // Nouveaux états pour gérer les données, le chargement et l'erreur
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fonction pour récupérer les données depuis le back-end
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // Appel à la fonction API
                const data = await Getproducts();
                // Assurez-vous que l'ID dans le front correspond à celui du back (ici 'id')
                // Les données du back ressemblent à : { id: 1001, nom: "Pomme", ...}
                setProducts(data); 
            } catch (err) {
                console.error("Erreur lors de la récupération des produits:", err);
                setError("Impossible de charger les produits. Veuillez vérifier votre connexion.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, []); // Le tableau vide s'assure que cela ne s'exécute qu'une fois au montage.

    // --- Gestion des états d'affichage ---

    if (isLoading) {
        return (
            <SafeAreaView style={styles.centerContainer}>
                <ActivityIndicator size="large" color={Colors.vert} />
                <Text style={{ marginTop: 10 }}>Chargement des produits...</Text>
            </SafeAreaView>
        );
    }

    if (error) {
        return (
            <SafeAreaView style={styles.centerContainer}>
                <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>
                <Text style={{ marginTop: 10, color: Colors.gray }}>Veuillez vérifier que le back-end est démarré.</Text>
            </SafeAreaView>
        );
    }
    
    // --- Rendu final ---
    
    // Important: Assurez-vous que les champs JSON du back-end 
    // (nom, prix, id, image) correspondent à ceux utilisés ici:
    
    const sectionsData = [{ title: "", data: products }];

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.beige }}>
            <Heading title="Tous nos produits" />
            
            <SuperGridSectionList
                itemDimension={170}
                sections={sectionsData} 
                spacing={12}
                // Changement clé : Utiliser 'id' du back-end au lieu de 'idProd'
                keyExtractor={(item) => item.id.toString()} 
                renderItem={({ item: product }) => (
                    // Changement clé : Utiliser 'id' pour la navigation
                    <TouchableOpacity onPress={() => router.push(`/product/${product.id}`)}>
                        <View style={styles.card}>
                            <View style={styles.imageContainer}>
                                {/* Problème potentiel: les images du back sont des noms de fichiers (ex: "pomme.jpg").
                                    Vous devrez implémenter une logique pour construire l'URI complet de l'image
                                    (ex: <Image source={{ uri: `http://votre.serveur.com/images/${product.image}` }} />)
                                    Pour l'instant, je garde 'product.image' qui devrait être le nom du champ dans le JSON */}
                         <Image 
                                    // Utilise le nom du fichier (ex: "pomme.jpg") comme clé pour trouver l'objet require()
                                    source={productImages[product.image]} 
                                    style={styles.image} 
                                />    </View>
                            <View style={styles.details}>
                                {/* Changement clé : Utiliser 'nom' du back-end au lieu de 'nomProd' */}
                                <Text style={styles.title} numberOfLines={1}>{product.nom}</Text>
                                <Text style={styles.desc} numberOfLines={2}>{product.description}</Text>
                                {/* Changement clé : Utiliser 'prix' du back-end */}
                                <Text style={styles.price}>{product.prix ? product.prix.toFixed(2) : 'N/A'} TND</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
};

export default Product;


const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: sizes.medium,
    overflow: "hidden",
    height: 240,
  },
  imageContainer: {
    backgroundColor: Colors.grayC,
    height: 130,
    width: "100%",
  },
  image: {
    height: "100%",
    width: "100%",
    resizeMode: "cover",
  },
  details: {
    padding: sizes.small,
  },
  title: {
    fontFamily: "bold", 
    fontSize: sizes.medium,
    color: Colors.black,
    marginBottom: 4,
  },
  desc: {
    fontFamily: "regular",
    fontSize: sizes.small,
    color: Colors.gray,
    marginBottom: 4,
  },
  price: {
    fontFamily: "bold",
    fontSize: sizes.medium,
    color: Colors.vert,
  },
});
