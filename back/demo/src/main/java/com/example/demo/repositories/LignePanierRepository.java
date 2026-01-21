package com.example.demo.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.repository.CrudRepository;

import com.example.demo.models.LignePanier;

public interface LignePanierRepository extends CrudRepository<LignePanier,Long>{

    List<LignePanier> findByPanierId(Long panierId);
    Optional<LignePanier> findByPanierIdAndProduitId(Long panierId, Long produitId);

}
