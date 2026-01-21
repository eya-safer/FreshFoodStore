package com.example.demo.controllers;

import com.example.demo.models.Produit;
import com.example.demo.services.ProduitService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/produits")
@CrossOrigin(origins = {"*"})
public class ProduitController {

    private final ProduitService produitService;

    public ProduitController(ProduitService produitService) {
        this.produitService = produitService;
    }

    @GetMapping
    public List<Produit> getAllProduits() {
        return produitService.getAllProduit();
    }

    

    @GetMapping("/byCategorie/{id}")
    public List<Produit> getProduitsByCategorieId(@PathVariable Long id) {
        return produitService.getProduitsByCategorieId(id);
    }
    @GetMapping("/promo")
public List<Produit> getProduitsEnPromo() {
    return produitService.getProduitsEnPromo();
}
@GetMapping("/{id}")
public Produit getProduitById(@PathVariable Long id) {
    return produitService.getProduitById(id);
}

@GetMapping("/byNom/{nom}")
public Produit getProduitByNom(@PathVariable String nom) {
    return produitService.getProduit(nom);
}

@PostMapping
public Produit createProduit(@RequestBody Produit produit) {
    return produitService.saveProduit(produit);
}

@PutMapping("/{id}")
public Produit updateProduit(@PathVariable Long id, @RequestBody Produit produitDetails) {
    return produitService.updateProduit(id, produitDetails);
}

@DeleteMapping("/{id}")
public void deleteProduit(@PathVariable Long id) {
    produitService.deleteProduit(id);
}

    
}
