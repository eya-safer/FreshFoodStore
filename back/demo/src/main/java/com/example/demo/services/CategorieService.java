package com.example.demo.services;

import java.util.List;
import org.springframework.stereotype.Service;

import com.example.demo.models.Categorie;
import com.example.demo.repositories.CategorieRepository;

@Service
public class CategorieService {

    private final CategorieRepository categorieRepository;

    public CategorieService(CategorieRepository categorieRepository) {
        this.categorieRepository = categorieRepository;
    }

    public List<Categorie> getAllCategories() {
        return (List<Categorie>) categorieRepository.findAll();
    }

    public Categorie getCategorieByNom(String nom) {
        return categorieRepository.findByNom(nom);
    }

    public Categorie getCategorieById(Long id) {
        return categorieRepository.findById(id).orElse(null);
    }

    public Categorie saveCategorie(Categorie categorie) {
        return categorieRepository.save(categorie);
    }

    public void deleteCategorie(Long id) {
        categorieRepository.deleteById(id);
    }
   public Categorie updateCategorie(Long id, Categorie categorieDetails) {
    Categorie categorie = categorieRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Categorie non trouvée avec id : " + id));

    categorie.setNom(categorieDetails.getNom());
    categorie.setImage(categorieDetails.getImage());

    return categorieRepository.save(categorie);
}


}
