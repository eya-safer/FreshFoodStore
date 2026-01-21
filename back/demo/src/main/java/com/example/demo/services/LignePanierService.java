package com.example.demo.services;

import com.example.demo.models.LignePanier;
import com.example.demo.models.Panier;
import com.example.demo.models.Produit;
import com.example.demo.repositories.LignePanierRepository;
import com.example.demo.repositories.PanierRepository;
import com.example.demo.repositories.ProduitRepository;

import jakarta.transaction.Transactional;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LignePanierService {
private final  ProduitRepository produitRepository;
    private final LignePanierRepository LignePanierRepository;
 private final PanierRepository panierRepository;
    public LignePanierService(LignePanierRepository lignePanierRepository, 
                               PanierRepository panierRepository, 
                               ProduitRepository produitRepository) {
        this.LignePanierRepository = lignePanierRepository;
        this.panierRepository = panierRepository;
        this.produitRepository = produitRepository;
    }

    public List<LignePanier> getAllItems() {
        return (List<LignePanier>) LignePanierRepository.findAll();
    }

    public LignePanier getItemById(Long id) {
        return LignePanierRepository.findById(id).orElse(null);
    }

   
    public List<LignePanier> getItemsByPanierId(Long panierId) {
        return LignePanierRepository.findByPanierId(panierId);
    }
    @Transactional
public LignePanier saveItem(LignePanier nouvelleLigne) {
    if (nouvelleLigne.getPanier() == null || nouvelleLigne.getPanier().getId() == null) {
        throw new IllegalArgumentException("L'ID du Panier est manquant.");
    }
    if (nouvelleLigne.getProduit() == null || nouvelleLigne.getProduit().getId() == null) {
        throw new IllegalArgumentException("L'ID du Produit est manquant.");
    }

    Long panierId = nouvelleLigne.getPanier().getId();
    Long produitId = nouvelleLigne.getProduit().getId();
    int quantiteAAjouter = nouvelleLigne.getQte();
      if (quantiteAAjouter <= 0) {
        throw new IllegalArgumentException("La quantité doit être positive pour un ajout.");
    }


    Panier panier = panierRepository.findById(panierId)
        .orElseThrow();

    Produit produit = produitRepository.findById(produitId)
        .orElseThrow();
     double prixFinal = produit.getPromo() != null ? produit.getPromo() : produit.getPrix();
    Optional<LignePanier> existingLigne = 
        LignePanierRepository.findByPanierIdAndProduitId(panierId, produitId);

    if (existingLigne.isPresent()) {
        // --- 5. MISE À JOUR (UPDATE) : Le produit existe déjà ---
        LignePanier ligneAUpdater = existingLigne.get();
        
        // Mise à jour de la quantité
        ligneAUpdater.setQte(ligneAUpdater.getQte() + quantiteAAjouter);
        
        // On met à jour le prix au cas où la promotion ait changé
        ligneAUpdater.setPrixUnitaire(prixFinal);
        
        return LignePanierRepository.save(ligneAUpdater);

    } else {
        // --- 6. AJOUT (INSERT) : Nouvelle ligne ---

        // Attache les entités chargées (gérées par JPA) à la nouvelle ligne
        nouvelleLigne.setPanier(panier);
        nouvelleLigne.setProduit(produit);
        nouvelleLigne.setPrixUnitaire(prixFinal);
        nouvelleLigne.setId(null);   
        return LignePanierRepository.save(nouvelleLigne);
    }
}
    @Transactional
    public void deleteItem(Long id) {
        LignePanierRepository.deleteById(id);
    }
}