package com.example.demo.controllers;
import java.util.HashMap;

import java.util.Map;
import java.util.Optional;


import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.models.User;
import com.example.demo.services.UserService;

@RestController
@RequestMapping("/user")

@CrossOrigin(origins = "*")

public class UserController {
    private final UserService user;
    public UserController(UserService userS){
        this.user=userS;
    }
    @GetMapping("/test")
public String test() {
    return "UserController OK";
}

   @PostMapping("/login")
public @ResponseBody Map<String, Object> login(@RequestBody Map<String, String> credentials) {
    String email = credentials.get("email");
    String password = credentials.get("password");

    User loggedUser = user.login(email, password);
    Map<String, Object> response = new HashMap<>();

    if (loggedUser != null) {
        response.put("status", "success");
        response.put("user", loggedUser);
    } else {
        response.put("status", "error");
        response.put("message", "Invalid email or password");
    }

    return response;
}
 @GetMapping("/{id}")
public Optional<User> getUserById(@PathVariable Long id) {
    return user.getUserById(id); 
}

}
