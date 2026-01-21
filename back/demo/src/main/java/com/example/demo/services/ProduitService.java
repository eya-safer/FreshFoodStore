package com.example.demo.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.models.Produit;
import com.example.demo.repositories.ProduitRepository;

@Service
public class ProduitService {

    private final ProduitRepository produitRepository;

  
    public ProduitService(ProduitRepository produitRepository) {
        this.produitRepository = produitRepository;
    }

    public List<Produit> getAllProduit() {
        return (List<Produit>) produitRepository.findAll();
    }

    public Produit getProduit(String nom) {
        return produitRepository.findByNom(nom);
    }

    public List<Produit> getProduitsByCategorieId(Long idCategorie) {
        return produitRepository.findByCategorieId(idCategorie);
    }
     public Produit saveProduit(Produit produit) {
        return produitRepository.save(produit);
    }

    public void deleteProduit(Long id) {
        produitRepository.deleteById(id);
    }
    public List<Produit> getProduitsEnPromo() {
    return produitRepository.findByPromoGreaterThan(0.0);
}
public Produit getProduitById(Long id) {
    return produitRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Produit non trouvé avec id : " + id));
}
public Produit updateProduit(Long id, Produit produitDetails) {
    Produit produit = produitRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Produit non trouvé avec id : " + id));

    produit.setNom(produitDetails.getNom());
    produit.setDescription(produitDetails.getDescription());
    produit.setImage(produitDetails.getImage());
    produit.setPromo(produitDetails.getPromo());
    produit.setPrix(produitDetails.getPrix());
    produit.setCategorie(produitDetails.getCategorie());

    return produitRepository.save(produit);
}
}
