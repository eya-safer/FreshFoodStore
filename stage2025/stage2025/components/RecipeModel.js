import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import FormattedRecipe from './FormattedRecipe'; // Assurez-vous du bon chemin
// ...
// --- Définition des Styles Globaux (réutilisés de Panier.js) ---
const Colors = {
    black: "#000",
    bleu: "#0000FF",
    vert: "#12322E",
    white: "#FFFFFF",
    grayC: "#e0e0e0",
};
const sizes = {
    small: 12,
    medium: 16,
    large: 20,
    xlarge: 24,
};
// --- Fin Styles Globaux ---

const RecipeModal = ({ visible, onClose, recipeText, isGenerating }) => {
    return (
        <Modal
            animationType="slide" // Fait glisser la modale depuis le bas
            transparent={true}
            visible={visible}
            onRequestClose={onClose} // Gère le bouton de retour sur Android
        >
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    
                    {/* Indicateur de Chargement */}
                    {isGenerating ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color={Colors.bleu} />
                            <Text style={styles.loadingText}>Génération de votre recette IA...</Text>
                        </View>
                    ) : (
                        <>
                        {/* Retirer le modalTitle ici si vous l'incluez dans FormattedRecipe */}
                        <Text style={styles.modalSubTitle}>💡 Recette Générée :</Text> 

                        <ScrollView style={styles.recipeContentScroll}>
                            {/* 🚨 REMPLACER LE TEXTE BRUT ICI */}
                            <FormattedRecipe recipeText={recipeText} />
                            {/* Fin du remplacement */}
                        </ScrollView>

                        {/* Bouton de Fermeture */}
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={onClose}
                        >
                            <Text style={styles.closeButtonText}>Fermer</Text>
                        </TouchableOpacity>
                    </>
                    )}
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'flex-end', // Aligner la modale en bas
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Arrière-plan semi-transparent
    },
    modalView: {
        width: '100%',
        maxHeight: '80%', // Limiter la hauteur pour ne pas prendre tout l'écran
        backgroundColor: Colors.white,
        borderTopLeftRadius: sizes.large,
        borderTopRightRadius: sizes.large,
        padding: sizes.large,
        alignItems: 'center',
        shadowColor: Colors.black,
        shadowOffset: {
            width: 0,
            height: -2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: {
        fontSize: sizes.xlarge,
        fontWeight: 'bold',
        color: Colors.vert,
        marginBottom: sizes.medium,
        alignSelf: 'flex-start',
    },
    recipeContentScroll: {
        width: '100%',
        marginBottom: sizes.medium,
    },
    recipeText: {
        fontSize: sizes.medium,
        color: Colors.black,
        lineHeight: sizes.xlarge,
    },
    closeButton: {
        backgroundColor: Colors.vert,
        padding: sizes.medium,
        borderRadius: sizes.medium,
        width: '100%',
        alignItems: 'center',
        marginTop: sizes.small,
    },
    closeButtonText: {
        color: Colors.white,
        fontWeight: 'bold',
        fontSize: sizes.large,
    },
    loadingContainer: {
        padding: 50,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 200,
    },
    loadingText: {
        marginTop: sizes.medium,
        fontSize: sizes.large,
        color: Colors.vert,
    }
});

export default RecipeModal;