import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Colors = {
    black: "#000",
    vert: "#12322E",
    vertClair: "#12322E20",
    white: "#FFFFFF",
};
const sizes = {
    small: 12,
    medium: 16,
    large: 20,
    xlarge: 24,
};

const FormattedRecipe = ({ recipeText }) => {
    if (!recipeText) {
        return <Text style={styles.errorText}>Recette non disponible ou en cours de chargement.</Text>;
    }

    // Séparer les sections en utilisant les marqueurs définis dans le prompt
    const sections = {
        title: '',
        ingredients: '',
        steps: ''
    };

    // Analyse simple du texte pour extraire les sections (vous devrez peut-être ajuster)
    const titleMatch = recipeText.match(/###\s*(.*?)[\n\r]/i);
    const ingredientsMatch = recipeText.match(/---\s*([\s\S]*?)(\+\+\+|\n\n)/i);
    const stepsMatch = recipeText.match(/\+\+\+\s*([\s\S]*)/i);

    if (titleMatch) sections.title = titleMatch[1].trim();
    if (ingredientsMatch) sections.ingredients = ingredientsMatch[1].trim();
    if (stepsMatch) sections.steps = stepsMatch[1].trim();

    // Fonction pour transformer une liste d'étapes/ingrédients en éléments Text
    const renderListItems = (text) => {
        // Séparation par sauts de ligne, points, ou tirets (l'IA utilise souvent des tirets ou des chiffres)
        return text.split(/[\r\n]+/).filter(line => line.trim().length > 0).map((line, index) => (
            <Text key={index} style={styles.listItem}>
                <Text style={styles.listBullet}>{line.startsWith('-') || line.startsWith('•') ? '' : `• `}</Text>
                {line.replace(/^- |^\d+\. |^• /g, '').trim()}
            </Text>
        ));
    };

    return (
        <View style={styles.container}>
            {sections.title ? (
                <Text style={styles.mainTitle}>{sections.title}</Text>
            ) : (
                <Text style={styles.mainTitle}>Recette Générée</Text>
            )}

            {/* Ingrédients */}
            {sections.ingredients && (
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Ingrédients</Text>
                    {renderListItems(sections.ingredients)}
                </View>
            )}

            {/* Étapes */}
            {sections.steps && (
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Préparation</Text>
                    {renderListItems(sections.steps)}
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    mainTitle: {
        fontSize: sizes.xlarge + 4,
        fontWeight: '900',
        color: Colors.vert,
        marginBottom: sizes.large,
        textAlign: 'center',
        paddingBottom: sizes.small,
        borderBottomWidth: 2,
        borderBottomColor: Colors.vertClair,
    },
    sectionContainer: {
        marginTop: sizes.medium,
        marginBottom: sizes.medium,
        padding: sizes.medium,
        backgroundColor: Colors.vertClair,
        borderRadius: sizes.medium,
    },
    sectionTitle: {
        fontSize: sizes.large,
        fontWeight: 'bold',
        color: Colors.vert,
        marginBottom: sizes.small,
        borderBottomWidth: 1,
        borderBottomColor: Colors.vert,
        paddingBottom: 4,
    },
    listItem: {
        fontSize: sizes.medium,
        color: Colors.black,
        marginBottom: 4,
    },
    listBullet: {
        fontWeight: 'bold',
        color: Colors.vert,
    },
    errorText: {
        fontSize: sizes.medium,
        color: 'red',
        textAlign: 'center',
    }
});

export default FormattedRecipe;