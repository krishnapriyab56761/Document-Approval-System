package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
public class AuthController {

    @Autowired 
    private UserRepository userRepository;

    @PostMapping("/login")
    public User login(@RequestBody User user){

        User existingUser = userRepository.findByUsername(user.getUsername());

        if(existingUser != null &&
           existingUser.getPassword().equals(user.getPassword())){

            return existingUser;
        }

        return null;
    }
}