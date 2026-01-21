import { FlatList, View, Text, StyleSheet, ActivityIndicator } from "react-native";
import React, { useState, useEffect } from "react";

import Promo from './promo';
// 🚨 IMPORTANT: Importez la fonction API pour les produits en promo
import { GetproductsPromo } from "@/app/utils/api"; 

// Assurez-vous d'importer les couleurs nécessaires
const Colors = {
    vert: "#12322E",
    gray: "#888",
};

const sizes = {
  medium: 16,
};

const ProductPromo = () => {
    // 1. Initialisation des états
    const [promoProducts, setPromoProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // 2. Fonction pour récupérer les données du backend
    useEffect(() => {
        const fetchPromoProducts = async () => {
            try {
                // Appel à l'endpoint /produits/promo
                const data = await GetproductsPromo();
                setPromoProducts(data);
            } catch (err) {
                console.error("Promo Fetch Error:", err);
                setError("Échec du chargement des promotions. Vérifiez l'API.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchPromoProducts();
    }, []); // Se lance une seule fois au montage du composant

    // 3. Gestion de l'état de chargement
    if (isLoading) {
        return (
            <View style={styles.stateContainer}>
                <ActivityIndicator size="large" color={Colors.vert} />
            </View>
        );
    }

    // 4. Gestion des erreurs et de l'absence de produits
    if (error || promoProducts.length === 0) {
        return (
            <View style={styles.stateContainer}>
                <Text style={styles.errorText}>
                    {error || "Aucun produit en promotion actuellement."}
                </Text>
            </View>
        );
    }
    
    // 5. Rendu de la liste
    return (
        <View style={{ marginTop: sizes.medium }}>
            <FlatList
                data={promoProducts}
                // 🚨 CORRECTION: Utiliser 'id' (du JSON backend) au lieu de 'idProd'
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => <Promo product={item} />}
                horizontal
                ItemSeparatorComponent={() => <View style={{ width: sizes.medium }} />}
                contentContainerStyle={{ paddingHorizontal: sizes.medium }}
                showsHorizontalScrollIndicator={false}
            />
        </View>
    );
};

export default ProductPromo;

const styles = StyleSheet.create({
    stateContainer: {
        height: 240, // Hauteur fixe pour éviter le saut de contenu
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        color: 'red',
        fontSize: sizes.medium,
        textAlign: 'center',
        paddingHorizontal: sizes.medium,
    }
});