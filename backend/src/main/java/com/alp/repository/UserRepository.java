package com.alp.repository;

import com.alp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * User Repository - Data access for User entities
 * 
 * Provides database operations for User entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Find user by email
     * 
     * @param email User email
     * @return Optional containing user if found
     */
    Optional<User> findByEmail(String email);

    /**
     * Check if email exists
     * 
     * @param email Email to check
     * @return true if email exists
     */
    boolean existsByEmail(String email);

    /**
     * Find all active users
     * 
     * @return List of active users
     */
    List<User> findByIsActiveTrue();

    /**
     * Find users by role
     * 
     * @param role User role/discriminator
     * @return List of users with given role
     */
    @Query(value = "SELECT * FROM users WHERE role = :role", nativeQuery = true)
    List<User> findByRole(@Param("role") String role);

    /**
     * Find user by full name
     * 
     * @param firstName First name
     * @param lastName Last name
     * @return Optional containing user if found
     */
    Optional<User> findByFirstNameAndLastName(String firstName, String lastName);

    /**
     * Search users by email or name
     * 
     * @param email Email to search
     * @param firstName First name to search
     * @param lastName Last name to search
     * @return List of matching users
     */
    @Query("SELECT u FROM User u WHERE u.email LIKE %:email% OR u.firstName LIKE %:firstName% OR u.lastName LIKE %:lastName%")
    List<User> searchUsers(@Param("email") String email, @Param("firstName") String firstName, @Param("lastName") String lastName);

    /**
     * Find inactive users
     * 
     * @return List of inactive users
     */
    List<User> findByIsActiveFalse();

    /**
     * Count active users by role
     * 
     * @param role User role
     * @return Count of active users with role
     */
    @Query(value = "SELECT COUNT(*) FROM users WHERE role = :role AND is_active = true", nativeQuery = true)
    long countActiveByRole(@Param("role") String role);
}
