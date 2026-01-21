package com.example.demo.repositories;

import org.springframework.stereotype.Repository;
import org.springframework.data.repository.CrudRepository;
import com.example.demo.models.Produit;
import java.util.List;

@Repository
public interface ProduitRepository extends CrudRepository<Produit, Long>  {
    Produit findByNom(String nom);
List<Produit> findByCategorieId(Long id);
 List<Produit> findByPromoGreaterThan(Double valeur);
}
