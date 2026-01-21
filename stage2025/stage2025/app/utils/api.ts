import AsyncStorage from "@react-native-async-storage/async-storage";

const api = "http://10.71.168.237:8080";

//login
export const login = async (email: string, password: string) => {
    const response = await fetch(`${api}/user/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });
    if (!response.ok) throw new Error("Failed to login");
    return response.json();
};
//avoir toutes les categories
export const categories = async () => {
    const response = await fetch(`${api}/categories`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    });
    if (!response.ok) throw new Error("Failed to fetch categories");
    return response.json();
}
//avoir toutes les images des categories
export const ImageCategories = async () => {
    const response = await fetch(`${api}/images`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    });
    if (!response.ok) throw new Error("Failed to fetch image categories");
    return response.json();
}
//avoir les produits 
export const Getproducts = async () => {
    const response = await fetch(`${api}/produits`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    });
    if (!response.ok) throw new Error("Failed to fetch products");
    return response.json();
}
//get user by id
export const getUserById = async (id: number) => {
    const response = await fetch(`${api}/user/${id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) throw new Error("Failed to fetch user");
    return response.json();
};
//signup
export const signup = async (
    nom: string,
    prenom: string,
    email: string,
    password: string,
    telephone: string,
    adresse: string
) => {
    const response = await fetch(`${api}/clients`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            nom,
            prenom,
            email,
            password,
            telephone,
            adresse,
        }),
    });

    if (!response.ok) throw new Error("Failed to sign up");
    return response.json();
};
//get products by category
export const getProductsByCategory = async (id: number) => {
    const response = await fetch(`${api}/produits/byCategorie/${id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) throw new Error("Failed to fetch products by category");
    return response.json();
};
export const GetproductsPromo = async () => {
    try {
        // 🚨 Utilisation de l'endpoint que vous venez de confirmer
        const response = await fetch(`${api}/produits/promo`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        if (!response.ok) {
            // Affiche l'erreur spécifique du serveur si possible
            throw new Error(`Échec de la récupération des produits promo. Statut: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Erreur lors de la récupération des produits promotionnels:", error);
        throw error;
    }
};

export const GetproduitById = async (id: number | string) => {
    const response = await fetch(`${api}/produits/${String(id)}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        const errorDetail = `Statut: ${response.status}. ID: ${id}`;
        throw new Error(`Échec de la récupération du produit ${id}. ${errorDetail}`);
    }

    return response.json();
};

// --- API POUR LIGNEPANIER (PRODUITS DANS LE PANIER) ---

/**
 * Récupère toutes les lignes de panier enregistrées.
 * Mappe à GET /lignepanier
 * @returns {Promise<any[]>} La liste de toutes les LignePanier.
 */
export const getLignePanier = async () => {
    const response = await fetch(`${api}/lignepanier`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    });
    if (!response.ok) throw new Error("Échec de la récupération de toutes les lignes de panier.");
    return response.json();
};

/**
 * Ajoute ou met à jour une ligne de panier (un produit) dans le panier du client.
 * Mappe à POST /lignepanier
 * @param {object} lignePanier - L'objet LignePanier à sauvegarder/mettre à jour. 
 * @returns {Promise<any>} La ligne de panier sauvegardée (avec l'ID si c'est une nouvelle entrée).
 */
export const addLignePanier = async (lignePanier: {
    panier: { id: number },
    produit: { id: number },
    qte: number,
    id?: number // Optionnel pour la mise à jour d'une ligne existante
}) => {
    // Le format correspond à ce que Spring Boot attend pour créer/modifier une LignePanier
    const dataToSend = {
        panier: lignePanier.panier,
        produit: lignePanier.produit,
        qte: lignePanier.qte,
        id: lignePanier.id
    };

    const response = await fetch(`${api}/lignepanier`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dataToSend)
    });

    if (!response.ok) {
        const errorDetail = await response.text();
        console.error("Détail de l'erreur LignePanier:", errorDetail);
        throw new Error(`Échec de l'ajout/mise à jour de la ligne de panier. Statut: ${response.status}`);
    }

    return response.json();
};

/**
 * Supprime une ligne de panier (un produit) du panier par son ID.
 * Mappe à DELETE /lignepanier/{id}
 * @param {number} id - L'ID de la LignePanier à supprimer.
 * @returns {Promise<void>}
 */
export const deleteLignePanier = async (id: number) => {
    const response = await fetch(`${api}/lignepanier/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
        throw new Error(`Échec de la suppression de la ligne de panier ${id}. Statut: ${response.status}`);
    }
    // Une suppression réussie retourne un statut 204 (No Content), donc pas de .json() nécessaire.
};
export const getClientIdFromStorage = async () => {
    try {
        const id = await AsyncStorage.getItem("clientId");
        if (id && !isNaN(parseInt(id))) {
            return parseInt(id);
        }
        return null;
    } catch (error) {
        console.error("Erreur lors de la récupération de l'ID client :", error);
        return null;
    }
};
export const getActivePanierId = async (clientId: number): Promise<number | null> => { 
    try {
        // CHEMIN CORRIGÉ POUR CORRESPONDRE AU PanierController.java
        const response = await fetch(`${api}/paniers/client/${clientId}`, { 
             method: "GET",
             headers: { "Content-Type": "application/json" }
        });

        if (!response.ok) {
            // Le 404 est géré ici et retourne null, ce qui est correct si le panier n'existe pas encore.
            console.error(`Erreur lors de la récupération du panier pour client ${clientId}. Statut: ${response.status}`);
            return null; 
        }

        const data = await response.json();
        let panier: any;

        // Si le backend retourne un tableau (moins courant ici, mais géré)
        if (Array.isArray(data) && data.length > 0) {
            panier = data[0];
        } 
        // Si le backend retourne un objet Panier unique (le cas attendu)
        else if (data && typeof data === 'object') {
            panier = data;
        }

        // On retourne l'ID du panier trouvé
        if (panier && panier.id) {
            return panier.id;
        }
        
        // Aucun panier trouvé ou pas d'ID
        return null; 

    } catch (error) {
        console.error("Erreur critique getActivePanierId:", error);
        return null;
    }
};
export const getLignesPanierByPanierId = async (panierId: number): Promise<any[]> => {
    const response = await fetch(`${api}/lignepanier/byPanier/${panierId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
        console.error(`Échec de la récupération des lignes de panier pour ID ${panierId}. Statut: ${response.status}`);
        return [];
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
};
