package com.example.demo.controllers;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.models.LignePanier;
import com.example.demo.models.Panier;
import com.example.demo.services.PanierService;
@RestController
@RequestMapping("/paniers")
@CrossOrigin(origins = {"*"})
public class PanierController {

    private final PanierService panierService;
    public PanierController(PanierService panierService) {
        this.panierService = panierService;
    }

    @GetMapping
    public List<Panier> getAllPaniers() {
        return panierService.getAllPaniers();
    }

    

    @PostMapping("/savePanier")
    public Panier savePanier(@RequestBody Panier panier) {
        return panierService.savePanier(panier);
    }

    @DeleteMapping("/{id}")
    public void deletePanier(@PathVariable Long id) {
        panierService.deletePanier(id);
    }
    @GetMapping("/client/{clientId}")
    public ResponseEntity<Panier> getPanierByClientId(@PathVariable Long clientId) {
        Panier panier = panierService.getPanierByClientId(clientId);

        if (panier == null) {
            return ResponseEntity.notFound().build(); // 404 si pas trouvé
        }

        return ResponseEntity.ok(panier); 
    }
   
}

