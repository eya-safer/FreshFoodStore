import axios from 'axios';
import { API_KEY } from './secrets';

const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

/**
 * Génère une recette à partir du panier.
 * @param {Array<Object>} panierItems - Liste des produits (avec produit.nom et qte)
 * @returns {Promise<string>} - Recette générée ou message d’erreur
 */
export const generateRecipe = async (panierItems) => {
  // ✅ Transformation du panier en liste d’ingrédients lisible
  const ingredientsList = panierItems.map(
    (item) => `- ${item.qte} unité(s) de ${item.produit.nom}`
  ).join('\n');

  // 🧾 Prompt pour l’IA Gemini
  const prompt = `En tant que Chef cuisinier, crée une recette courte (max 5 étapes) et créative en français basée sur cette liste d'ingrédients :
${ingredientsList}

Tu n'es **PAS obligé** d'utiliser tous les ingrédients si cela ne sert pas la recette. Le style peut être **tunisien**.
Sépare la recette en sections claires en utilisant :
- "###" pour le titre,
- "---" avant la liste d'ingrédients,
- "+++" avant la section des étapes.
La recette doit commencer par le marqueur "###".`;

  // 🔧 Configuration de la requête
  const payload = {
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.7 },
  };

  try {
    // 🚀 Envoi de la requête à l’API Gemini
    const response = await axios.post(GEMINI_API_URL, payload);

    // 📜 Extraction du texte généré
    const recipeText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (recipeText) {
      return recipeText;
    } else {
      console.error("Réponse Gemini inattendue :", response.data);
      return "Erreur : Réponse IA vide ou invalide.";
    }
  } catch (error) {
    console.error("Erreur API Gemini :", error);

    if (axios.isAxiosError(error)) {
      if (error.response) {
        const apiMessage = error.response.data.error?.message;
        return `Erreur API: ${apiMessage || error.response.statusText}`;
      } else if (error.request) {
        return "Erreur de connexion (réseau ou timeout).";
      }
    }
    return "Une erreur inconnue s'est produite.";
  }
};
