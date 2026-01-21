import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ActivityIndicator,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { generateRecipe } from "../utils/geminiApi"; // Assurez-vous que le chemin est correct
import AsyncStorage from "@react-native-async-storage/async-storage";
// Importation des fonctions API corrigées et nécessaires
import { getActivePanierId, getLignesPanierByPanierId } from "../utils/api";
// import { getPanierByClientId } from "@/data/data"; // Remplacé par les imports ci-dessus
import RecipeModal from "@/components/RecipeModel"; // Assurez-vous que le chemin est correct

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

const Panier = () => {
  const [clientId, setClientId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [produitsPanier, setProduitsPanier] = useState<any[]>([]);

  useEffect(() => {
    const fetchPanierData = async () => {
      try {
        const idStr = await AsyncStorage.getItem("clientId");
        if (idStr && !isNaN(parseInt(idStr))) {
          const parsedId = parseInt(idStr);
          setClientId(parsedId); // 1. Récupérer l'ID du panier actif (via la fonction que nous venons de corriger)
          const panierId = await getActivePanierId(parsedId);

          if (panierId) {
            // 2. Si un ID de panier est trouvé, récupérer les lignes (produits) de ce panier
            const lignesPanier = await getLignesPanierByPanierId(panierId);
            setProduitsPanier(lignesPanier);
          } else {
            setProduitsPanier([]); // Pas de panier actif, donc le panier est vide
          }
        } else {
          setClientId(null); // Client non connecté
          setProduitsPanier([]);
        }
      } catch (error) {
        console.error(
          "Erreur lors de la récupération des données du panier :",
          error
        );
        setProduitsPanier([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPanierData();
  }, []); // Le tableau de dépendances reste vide //API de Gemini

  const [recette, setRecette] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false); // ... (dans le composant Panier)
  const [isModalVisible, setIsModalVisible] = useState(false);
  const handleGenerateRecipe = async () => {
    if (produitsPanier.length === 0) {
      alert("Ajoutez des produits pour générer une recette !");
      return;
    }

    setIsModalVisible(true); // 🚨 OUVRE LA MODALE IMMÉDIATEMENT
    setIsGenerating(true);
    setRecette(null);

    try {
      const generatedText = await generateRecipe(produitsPanier);

      setRecette(generatedText); // Si la recette est générée, la modale reste ouverte pour affichage.
    } catch (error) {
      setRecette("Erreur : Problème de connexion ou de l'API."); // Si erreur critique, on laisse le message d'erreur s'afficher dans la modale
    } finally {
      setIsGenerating(false);
    }
  }; // ... (Le reste du composant reste inchangé, y compris le JSX) // Calcul du total (Assurez-vous que chaque item dans produitsPanier contient item.produit.prix et item.qte)

  const totalGeneral = produitsPanier
    .reduce((sum, item) => sum + item.produit.prix * item.qte, 0)
    .toFixed(2);

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
                <ActivityIndicator size="large" color={Colors.vert} />       {" "}
        <Text style={{ color: Colors.vert }}>Chargement...</Text>     {" "}
      </SafeAreaView>
    );
  }

  if (!clientId) {
    return (
      <SafeAreaView style={styles.center}>
       
        <Text style={styles.msg}>
        Veuillez vous connecter pour voir votre panier. 
        </Text>
      
      </SafeAreaView>
    );
  }

  const renderItem = ({ item }: { item: any }) => {
    // Assurez-vous que les produits ont bien les champs nom, prix et qte
    // Le backend renvoie probablement l'objet LignePanier { produit: { nom, prix }, qte }
    const nomProduit = item.produit.nom || "Produit Inconnu";
    const prixProduit = item.produit.prix || 0;
    const quantite = item.qte || 0;
    const total = (prixProduit * quantite).toFixed(2);

    return (
      <View style={styles.item}>
    
        <View style={styles.itemDetails}>
         <Text style={styles.nom}>{nomProduit}</Text>
          <Text style={styles.itemPrix}>Prix : {prixProduit} DT</Text>
        </View>
       
        <View style={styles.itemQte}>
        <Text style={styles.qteText}>Qté: {quantite}</Text>
          <Text style={styles.itemTotal}>{total} DT</Text>
        </View>
      
      </View>
    );
  }; // ... reste de ton code

  return (
    <SafeAreaView style={styles.container}>
 
      <View style={styles.titleContainer}>
       
        <Text
          style={[styles.title]} // <-- Ajout de marginBottom: 0 pour un meilleur contrôle
        >
          Mon Panier
        </Text>
   
        <Image
          source={require("@/assets/app/panier.png")}
          style={styles.iconSmall}
        />
    
      </View>
  
      {produitsPanier.length === 0 ? (
        <Text style={styles.msg}>Votre panier est vide.</Text>
      ) : (
        <>
                   {" "}
          <FlatList
            data={produitsPanier}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
          />
          <TouchableOpacity
            style={styles.aiBtn}
            onPress={() => {
              handleGenerateRecipe();
            }}
            disabled={isGenerating}
          >
            <Text style={styles.aiText}>
              {isGenerating ? "⏳ Génération..." : "🍳 Recettes IA"}
            </Text>
          </TouchableOpacity>
         
          <View style={styles.summaryBox}>
          
            <View style={styles.totalRow}>
             
              <Text style={styles.totalLabel}>Total à Payer :</Text>
             <Text style={styles.totalAmount}>{totalGeneral} DT</Text>
            
            </View> 
            <TouchableOpacity
              style={styles.checkoutBtn}
              onPress={() => {
               
              }}
            >
             
              <Text style={styles.checkoutText}>Valider la Commande</Text>
             
            </TouchableOpacity>
           
          </View>
          <RecipeModal
            visible={isModalVisible}
            onClose={() => setIsModalVisible(false)}
            recipeText={recette}
            isGenerating={isGenerating}
          />
        
        </>
      )}
     
    </SafeAreaView>
  );
};
export default Panier;

const styles = StyleSheet.create({
  // --- Styles Généraux et de Chargement ---
  container: {
    flex: 1,
    backgroundColor: Colors.beige, // Utilisation de la couleur de fond
    padding: sizes.medium,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.beige,
  },
  msg: {
    fontSize: sizes.medium,
    color: Colors.gray,
    textAlign: "center",
    marginTop: sizes.xlarge,
  },
  listContent: {
    paddingBottom: 150, // Espace pour ne pas que le contenu soit caché par le résumé
  }, // --- Styles des Articles du Panier ---

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: sizes.small,
    padding: sizes.medium,
    backgroundColor: Colors.white,
    borderRadius: sizes.medium,
    borderWidth: 1,
    borderColor: Colors.grayC,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  itemDetails: {
    flex: 2,
  },
  itemQte: {
    flex: 1,
    alignItems: "flex-end",
  },
  nom: {
    fontWeight: "bold",
    fontSize: sizes.large,
    color: Colors.black,
    marginBottom: 2,
  },
  itemPrix: {
    fontSize: sizes.small,
    color: Colors.gray,
  },
  qteText: {
    fontSize: sizes.medium,
    color: Colors.vert,
    fontWeight: "bold",
  },
  itemTotal: {
    fontSize: sizes.medium,
    fontWeight: "600",
    color: Colors.vert,
    marginTop: 5,
  }, // --- Styles du Résumé et du Bouton ---

  summaryBox: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: sizes.medium,
    backgroundColor: Colors.Bclair, // Fond clair pour contraster
    borderTopWidth: 1,
    borderTopColor: Colors.grayC,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: sizes.medium,
  },
  totalLabel: {
    fontSize: sizes.large,
    fontWeight: "bold",
    color: Colors.black,
  },
  totalAmount: {
    fontSize: sizes.large,
    fontWeight: "bold",
    color: Colors.vert, // Couleur d'accentuation
  },
  checkoutBtn: {
    backgroundColor: Colors.vert,
    padding: sizes.medium,
    borderRadius: sizes.medium,
    alignItems: "center",
    marginBottom: sizes.medium, // Espace par rapport au bord Safe Area
  },
  checkoutText: {
    color: Colors.white,
    fontSize: sizes.large,
    fontWeight: "bold",
  },
  aiBtn: {
    position: "absolute",
    bottom: 160, // juste au-dessus du résumé
    right: 20,
    backgroundColor: Colors.bleu,
    paddingVertical: sizes.small,
    paddingHorizontal: sizes.medium,
    borderRadius: sizes.large,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  aiText: {
    color: Colors.white,
    fontSize: sizes.medium,
    fontWeight: "bold",
  },

  titleContainer: {
    flexDirection: "row",
    marginTop: sizes.large,
    marginBottom: sizes.medium,
    alignItems: "flex-start",
  },

  title: {
    fontSize: sizes.xxlarge, // C'est 'Mon' ici
    fontWeight: "bold",
    color: Colors.vert,
    // Ceci est le marginBottom pour le TEXT "Mon"
  },

  iconSmall: {
    width: 30,
    height: 30,
    resizeMode: "contain", // Pas besoin de `marginRight` si l'icône est après le texte.
  }, // ... (le reste des styles)
});
