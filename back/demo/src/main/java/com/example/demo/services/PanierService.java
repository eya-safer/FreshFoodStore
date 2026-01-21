package com.example.demo.services;

import com.example.demo.models.*;
import com.example.demo.repositories.ClientRepository;
import com.example.demo.repositories.PanierRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PanierService {

    private final PanierRepository panierRepository;

    public PanierService(PanierRepository panierRepository) {
        this.panierRepository = panierRepository;
    }

    public List<Panier> getAllPaniers() {
        return (List<Panier>) panierRepository.findAll();
    }

    public Panier getPanierById(Long id) {
        return panierRepository.findById(id).orElse(null);
    }

   @Autowired
private ClientRepository clientRepository;

public Panier savePanier(Panier panier) {
    if (panier.getClient() != null && panier.getClient().getId() != null) {
        Client client = clientRepository.findById(panier.getClient().getId()).orElse(null);
        
        if (client == null) {
            throw new RuntimeException("Client introuvable");
        }

        Panier panierExistant = client.getPanier();

        if (panierExistant != null) {
            // Ajouter les nouvelles lignes au panier existant
            for (LignePanier ligne : panier.getLignes()) {
                ligne.setPanier(panierExistant);
                panierExistant.getLignes().add(ligne);
            }

            return panierRepository.save(panierExistant);
        } else {
            // Nouveau panier à créer
            panier.setClient(client);
            client.setPanier(panier);

            for (LignePanier ligne : panier.getLignes()) {
                ligne.setPanier(panier);
            }

            return panierRepository.save(panier);
        }
    } else {
        throw new RuntimeException("Client invalide");
    }
}





    public void deletePanier(Long id) {
        panierRepository.deleteById(id);
    }

    public Panier getPanierByClientId(Long clientId) {
        return panierRepository.findByClientId(clientId);
    }
}
