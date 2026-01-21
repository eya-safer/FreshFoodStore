package com.example.demo.models;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.*;
import lombok.*;
@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class LignePanier {
   @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int qte;
private Double prixUnitaire; 
    @ManyToOne
@JoinColumn(name = "produit_id")
private Produit produit;


    @ManyToOne
@JoinColumn(name = "panier_id")
@JsonBackReference
private Panier panier;

    
}
