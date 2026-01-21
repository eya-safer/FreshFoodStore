package com.example.demo.models;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.stereotype.Component;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Component
public class Client extends User{
        private String adresse;

 public Client(String nom, String prenom, String email, String password, String telephone,String adresse){
    super(nom,prenom,email,password,telephone);
    this.adresse=adresse;
 }
        
    @OneToOne(mappedBy = "client", cascade = CascadeType.ALL)
    private Panier panier;

}
