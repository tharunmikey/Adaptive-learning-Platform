package com.alp.repository;

import com.alp.model.BlockchainRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * BlockchainRecord Repository - Data access for BlockchainRecord entities
 * 
 * Provides database operations for BlockchainRecord entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface BlockchainRecordRepository extends JpaRepository<BlockchainRecord, Long> {

    /**
     * Find records for a student
     * 
     * @param studentId Student ID
     * @return List of student's blockchain records
     */
    List<BlockchainRecord> findByStudentId(Long studentId);

    /**
     * Find record by transaction hash
     * 
     * @param transactionHash Transaction hash
     * @return Optional containing record if found
     */
    Optional<BlockchainRecord> findByTransactionHash(String transactionHash);

    /**
     * Find record by data hash
     * 
     * @param dataHash Data hash
     * @return Optional containing record if found
     */
    Optional<BlockchainRecord> findByDataHash(String dataHash);

    /**
     * Find verified records
     * 
     * @param studentId Student ID
     * @return List of verified records
     */
    @Query("SELECT br FROM BlockchainRecord br WHERE br.student.id = :studentId AND br.isVerified = true")
    List<BlockchainRecord> findVerifiedRecords(@Param("studentId") Long studentId);

    /**
     * Find unverified records
     * 
     * @param studentId Student ID
     * @return List of unverified records
     */
    @Query("SELECT br FROM BlockchainRecord br WHERE br.student.id = :studentId AND br.isVerified = false")
    List<BlockchainRecord> findUnverifiedRecords(@Param("studentId") Long studentId);

    /**
     * Find records by type
     * 
     * @param recordType Record type
     * @return List of records of type
     */
    List<BlockchainRecord> findByRecordType(String recordType);

    /**
     * Find records by date range
     * 
     * @param startDate Start date
     * @param endDate End date
     * @return List of records in date range
     */
    @Query("SELECT br FROM BlockchainRecord br WHERE br.storedDate BETWEEN :startDate AND :endDate")
    List<BlockchainRecord> findByDateRange(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    /**
     * Find records by contract address
     * 
     * @param contractAddress Contract address
     * @return List of records from contract
     */
    List<BlockchainRecord> findByContractAddress(String contractAddress);

    /**
     * Count verified records
     * 
     * @return Count of verified records
     */
    @Query("SELECT COUNT(br) FROM BlockchainRecord br WHERE br.isVerified = true")
    long countVerifiedRecords();

    /**
     * Find recent records
     * 
     * @param studentId Student ID
     * @param days Number of days back
     * @return List of recent records
     */
    @Query(value = "SELECT * FROM blockchain_records WHERE student_id = :studentId AND stored_date >= DATE_SUB(NOW(), INTERVAL :days DAY)", nativeQuery = true)
    List<BlockchainRecord> findRecentRecords(@Param("studentId") Long studentId, @Param("days") Integer days);
}
