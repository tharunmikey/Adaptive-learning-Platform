package com.alp.service;

import com.alp.exception.ResourceNotFoundException;
import com.alp.model.User;
import com.alp.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * User business service.
 */
@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
    }

    public User saveUser(User user) {
        return userRepository.save(user);
    }
}
