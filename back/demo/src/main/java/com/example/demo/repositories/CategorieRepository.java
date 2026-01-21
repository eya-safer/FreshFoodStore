package com.example.demo.repositories;

import org.springframework.data.repository.CrudRepository;

import com.example.demo.models.Categorie;

public interface CategorieRepository extends CrudRepository<Categorie, Long> {
    Categorie findByNom(String nom);
}
