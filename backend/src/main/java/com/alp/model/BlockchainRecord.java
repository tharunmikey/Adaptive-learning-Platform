package com.alp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.time.LocalDateTime;

/**
 * BlockchainRecord Entity - Stores blockchain verification hashes
 * 
 * Records academic data stored on blockchain for verification.
 * Links to student records with transaction details.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Entity
@Table(name = "blockchain_records")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BlockchainRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @Column(length = 100)
    private String recordType;

    @Column(nullable = false, unique = true, length = 500)
    private String dataHash;

    @Column(nullable = false, unique = true, length = 500)
    private String transactionHash;

    @Column(name = "block_number")
    private Long blockNumber;

    @Column(length = 100)
    private String contractAddress;

    @Column(nullable = false)
    @Builder.Default
    private Boolean isVerified = false;

    @Column(length = 500)
    private String recordDetails;

    @Column(name = "stored_date", nullable = false)
    @Builder.Default
    private LocalDateTime storedDate = LocalDateTime.now();

    @Column(name = "verified_date")
    private LocalDateTime verifiedDate;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    /**
     * Mark record as verified
     */
    public void markAsVerified() {
        this.isVerified = true;
        this.verifiedDate = LocalDateTime.now();
    }

    /**
     * Check if record is verified on blockchain
     * 
     * @return true if verified
     */
    public boolean isVerifiedOnBlockchain() {
        return Boolean.TRUE.equals(isVerified);
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
