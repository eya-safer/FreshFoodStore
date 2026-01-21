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
import com.example.demo.services.LignePanierService;

@RestController
@RequestMapping("/lignepanier")
@CrossOrigin(origins = {"*"})
public class LignePanierController {

    private final LignePanierService lignePanierService;
    public LignePanierController(LignePanierService itemPanierService) {
        this.lignePanierService = itemPanierService;
    }

    @GetMapping
    public List<LignePanier> getAllLignePanier() {
        return lignePanierService.getAllItems();
    }

   

    @PostMapping("/saveLignePanier")
    public LignePanier saveLignePanier(@RequestBody LignePanier itemPanier) {
        return lignePanierService.saveItem(itemPanier);
    }

    @DeleteMapping("/{id}")
    public void deleteLignePanier(@PathVariable Long id) {
        lignePanierService.deleteItem(id);
    }
 @PostMapping
    public LignePanier addOrUpdateLignePanier(@RequestBody LignePanier itemPanier) {
        return lignePanierService.saveItem(itemPanier);
    }
     @GetMapping("/byPanier/{panierId}")
    public ResponseEntity<List<LignePanier>> getLignesPanierByPanierId(@PathVariable Long panierId) {
        // NOTE: Vous devez implémenter findByPanierId dans votre service LignePanierService
        List<LignePanier> lignes = lignePanierService.getItemsByPanierId(panierId);
        if (lignes.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(lignes);
    }
}

