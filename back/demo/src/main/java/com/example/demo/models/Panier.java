package com.example.demo.models;

import jakarta.persistence.*;
import lombok.*;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Panier {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "client_id")
    @JsonIgnore
    private Client client;

   @OneToMany(mappedBy = "panier", cascade = CascadeType.ALL, orphanRemoval = true)
@JsonManagedReference
private List<LignePanier> lignes = new ArrayList<>();

    public void addLigne(LignePanier ligne) {
        lignes.add(ligne);
        ligne.setPanier(this);
    }
}
