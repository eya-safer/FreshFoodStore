package com.example.demo.repositories;

import com.example.demo.models.Panier;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PanierRepository extends CrudRepository<Panier, Long> {
    Panier findByClientId(Long clientId);
}
