import { router, useLocalSearchParams } from "expo-router";
import {
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  Image,
  ActivityIndicator,
  Alert, // Utiliser Alert de RN
} from "react-native";
import React, { useState, useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";

// Importez toutes les fonctions utilitaires nécessaires, y compris les nouvelles
import { 
    GetproduitById, 
    addLignePanier, 
    getClientIdFromStorage,
    getActivePanierId,
    defaultImage 
} from "@/app/utils/api"; 

import productImages from "@/data/productImages";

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
  width: 414,
}; 

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  // Suppression de l'annotation <any>
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  // Suppression de l'annotation <string | null>
  const [error, setError] = useState(null);

  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false); // État pour l'indicateur d'ajout
  
  // Nouveaux états pour gérer les IDs
  // Suppression de l'annotation <number | null>
  const [clientId, setClientId] = useState(null);
  const [panierId, setPanierId] = useState(null);

  // --- LOGIQUE DE CHARGEMENT : Produit, Client ID, Panier ID ---
  useEffect(() => {
    if (!id) {
      setError("ID de produit manquant.");
      setIsLoading(false);
      return;
    }

    const fetchAllData = async () => {
      try {
        // 1. Récupérer l'ID Client
        const cId = await getClientIdFromStorage();
        setClientId(cId);

        // 2. Récupérer l'ID Panier (si client ID est dispo)
        let pId = null; // Type implicite
        if (cId) {
            // Cette fonction doit contacter le backend pour obtenir le panier actif
            pId = await getActivePanierId(cId); 
            setPanierId(pId);
        }

        // 3. Récupérer le Produit
        const data = await GetproduitById(id);
        setProduct(data);
        
      } catch (err) { // Suppression de l'annotation : any
        console.error("Erreur de l'API:", err);
        setError("Impossible de charger le produit ou les infos client/panier.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchAllData();
  }, [id]);


  // --- LOGIQUE DU PANIER ---
  const handleAddToCart = async () => {
    // Vérification de sécurité
    if (!product || !panierId || quantity <= 0) {
        Alert.alert("Erreur", "Veuillez vous assurer que vous êtes connecté et que le panier est disponible.");
        return;
    }

    const produitId = product.id; // L'ID vient directement de l'objet produit chargé

    try {
        setIsAdding(true); 
        
        const lignePanierData = {
            panier: { id: panierId },
            produit: { id: produitId },
            qte: quantity,
        };

        const result = await addLignePanier(lignePanierData);
        
        console.log("Ligne de panier ajoutée/mise à jour :", result);
        
        // Afficher un message de succès
        Alert.alert(
            "Ajouté au panier", 
            `${product.nom} ajouté (${quantity}x).`
        );
        
    } catch (apiError) { // Suppression de l'annotation : any
        console.error("Erreur lors de l'ajout au panier:", apiError.message);
        Alert.alert("Erreur", `Impossible d'ajouter au panier : ${apiError.message.substring(0, 50)}...`);
    } finally {
        setIsAdding(false); 
    }
  };


  const increaseQuantity = () => setQuantity((prev) => Math.min(prev + 1, 99));
  const decreaseQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.vert} />
        <Text>Chargement du produit...</Text>
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={styles.centerContainer}>
        <Text style={{ color: "red" }}>{error || "Produit introuvable."}</Text>
      </View>
    );
  }
  
  if (!clientId || !panierId) {
    return (
        <View style={styles.centerContainer}>
            <Text style={{ color: "orange", textAlign: 'center', padding: 20 }}>
                Vous devez vous connecter pour ajouter des articles au panier.
            </Text>
        </View>
    );
  }


  const imageSource = productImages[product.image] || defaultImage;
  const displayPrice = product.promo !== null ? product.promo : product.prix;
  
  return (
    <View style={styles.container}>
      {/* ... (Upper Row / Image / Details) ... */}
      <View style={styles.upperRow}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back-circle" size={30} />
        </TouchableOpacity>
      </View>

      <Image source={imageSource} style={styles.image} />

      <View style={styles.details}>
        <View style={styles.titreR}>
          <Text style={styles.titre}>{product.nom}</Text>
          <View style={styles.priceR}>
            <Text style={styles.price}>{displayPrice.toFixed(2)} TND</Text>
          </View>
        </View>

        {product.promo !== null && (
          <View style={styles.promoRow}>
            {/* Old Price, only shown on promo items */}
            <Text style={styles.oldPriceDetail}>
              {product.prix.toFixed(2)} TND
            </Text>
            {/* Promo Tag */}
            <Text style={styles.promoTag}>EN PROMO</Text>
          </View>
        )}

        <View style={styles.descrip}>
          <Text style={styles.description}>Description</Text>
          <Text style={styles.descriptiontxt}>{product.description}</Text>
        </View>

        <View style={styles.cartRow}>
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              onPress={decreaseQuantity}
              style={styles.quantityBtn}
            >
              <Text style={styles.quantityBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity
              onPress={increaseQuantity}
              style={styles.quantityBtn}
            >
              <Text style={styles.quantityBtnText}>+</Text>
            </TouchableOpacity>
          </View>

          {/* BOUTON AJOUTER AU PANIER AVEC LOGIQUE */}
          <TouchableOpacity 
            onPress={handleAddToCart} 
            style={styles.cartbtn}
            // Désactiver si en cours d'ajout
            disabled={isAdding || !clientId || !panierId}
          >
            {isAdding ? (
                <ActivityIndicator color={Colors.white} />
            ) : (
                <Text style={styles.carttitre}> AJOUTER AU PANIER</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.beige,
  },
  upperRow: {
    marginHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position: "absolute",
    top: sizes.xxlarge,
    top: sizes.xxlarge,
    width: sizes.width - 44,
    zIndex: 999,
  },
  image: { width: "100%", height: 360, aspectRatio: 1, resizeMode: "cover" },
  details: {
    marginTop: -sizes.large,
  },
  details: {
    marginTop: -sizes.large,
    backgroundColor: Colors.beige,
    width: sizes.width,
    borderTopLeftRadius: sizes.medium,
    borderTopRightRadius: sizes.medium,
  },
  titreR: {
    marginHorizontal: 20,
    paddingBottom: sizes.small,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: sizes.width - 44,
    top: 20,
  },
  titre: {
    paddingHorizontal: 10,
    fontFamily: "semibold",
    fontSize: sizes.large,
  },
  priceR: {
    backgroundColor: Colors.white,
    borderRadius: sizes.large,
  },
  price: {
    paddingHorizontal: 10,
    fontFamily: "semibold",
    fontSize: sizes.large,
  },
  descrip: {
    marginTop: sizes.large + 2,
    marginHorizontal: sizes.large,
  },
  description: {
    fontFamily: "medium",
    fontSize: sizes.large - 2,
  },
  descriptiontxt: {
    marginTop: 20,
    fontFamily: "regular",
    fontSize: sizes.small,
    textAlign: "justify",
    marginBottom: sizes.small,
  },
  cartbtn: {
    width: sizes.width * 0.7,
    backgroundColor: Colors.vert,
    padding: sizes.small,
    borderRadius: sizes.large,
    marginLeft: 20,
  },
  carttitre: {
    fontFamily: "semibold",
    fontSize: sizes.medium,
    color: Colors.Bclair2,
  },
  cartRow: {
    paddingBottom: sizes.small,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: sizes.width - 44,
  },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.grayC,
    borderRadius: sizes.small,
    backgroundColor: Colors.Bclair2,
    marginLeft: 12,
    height: 40,
  },
  quantityText: {
    paddingHorizontal: 10,
    fontSize: sizes.medium,
    fontFamily: "medium",
    color: Colors.black,
    textAlign: "center",
  },
  quantityBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: Colors.vert,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: sizes.small,
  },
  quantityBtnText: {
    color: Colors.white,
    fontSize: sizes.medium,
    fontWeight: "bold",
  },
  promoRow: {
    marginHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    top: 10, // Adjust this value for vertical spacing below the product name
    marginBottom: 20, // Add space before the description section
  },
  oldPriceDetail: {
    fontFamily: "regular",
    fontSize: sizes.medium,
    color: Colors.gray, // A lighter color for the old price
    textDecorationLine: "line-through", // Essential for showing it's the old price
    marginRight: sizes.medium, // Space between old price and promo tag
  },
  promoTag: {
    fontFamily: "bold",
    fontSize: sizes.xSmall,
    color: Colors.vert, 
    borderWidth: 1,
    borderColor: Colors.vert,
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 5,
  },
});
//2:24:41
