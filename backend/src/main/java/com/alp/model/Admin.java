package com.alp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;

/**
 * Admin Entity - Represents an administrator in the system
 * 
 * Extends User with admin-specific attributes.
 * Has full system access and control privileges.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Entity
@DiscriminatorValue("ADMIN")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Admin extends User {

    @NotBlank(message = "Admin ID is required")
    @Column(nullable = false, unique = true, length = 50)
    private String adminId;

    @Column(length = 100)
    private String department;

    @Column(length = 100)
    private String designation;

    @Column(length = 50)
    private String status = "ACTIVE";

    @Column(name = "is_super_admin")
    private Boolean isSuperAdmin = false;

    @Column(length = 500)
    private String permissions;

    /**
     * Check if admin has super admin privileges
     * 
     * @return true if admin is super admin, false otherwise
     */
    public boolean hasSuperAdminAccess() {
        return this.isSuperAdmin != null && this.isSuperAdmin;
    }

    /**
     * Check if admin has specific permission
     * 
     * @param permission Permission to check
     * @return true if admin has permission, false otherwise
     */
    public boolean hasPermission(String permission) {
        if (isSuperAdmin) {
            return true;
        }
        return permissions != null && permissions.contains(permission);
    }
}
