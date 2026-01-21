package com.example.demo.services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.models.User;
import com.example.demo.repositories.UserRepository;


@Service
public class UserService {
    private UserRepository user;

    public UserService(UserRepository userR){
        this.user=userR;
    }
    public List<User> getAllUsers() {
    return (List<User>) user.findAll(); 
}
    public User login(String email, String password) {
    User existingUser = user.findByEmail(email);
    if (existingUser != null && existingUser.getPassword().equals(password)) {
        return existingUser;
    }
    return null; 
}
 public Optional<User> getUserById(Long id) {
        return user.findById(id); 
    }

}
