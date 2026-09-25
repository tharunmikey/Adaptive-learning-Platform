-- ============================================================================
-- ADAPTIVE LEARNING PLATFORM - COMPREHENSIVE SEED DATA
-- Database: adaptive_learning_platform
-- ============================================================================

USE adaptive_learning_platform;

-- Seed RAG Knowledge Documents
INSERT INTO rag_documents (title, file_name, file_path, file_size_bytes, subject, topic, total_pages, chunk_count, status, uploaded_by)
VALUES 
('Database Management Systems Core Notes', 'database_management_systems.md', 'knowledge_base/database_management_systems.md', 4537, 'Database Management Systems', 'Normalization, Transactions, Indexing', 8, 6, 'INDEXED', 'Dr. Rajesh Sharma'),
('Data Structures and Algorithms Syllabus', 'data_structures_algorithms.md', 'knowledge_base/data_structures_algorithms.md', 5199, 'Data Structures and Algorithms', 'Trees, Graphs, Sorting, Dynamic Programming', 12, 8, 'INDEXED', 'Dr. Rajesh Sharma'),
('Operating Systems Architecture and Kernels', 'operating_systems.md', 'knowledge_base/operating_systems.md', 5080, 'Operating Systems', 'Process Scheduling, Memory Management, Deadlocks', 10, 7, 'INDEXED', 'Dr. Rajesh Sharma'),
('Computer Networks Protocols and OSI', 'computer_networks.md', 'knowledge_base/computer_networks.md', 3843, 'Computer Networks', 'TCP/IP, Routing, Subnetting, Socket Programming', 9, 5, 'INDEXED', 'Dr. Priya Patel')
ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP;

-- Seed Dynamic Learning Gaps
INSERT INTO learning_gaps (student_id, subject_id, subject_name, score_percentage, weak_topics, severity, status, recommended_action)
VALUES
(1, 1, 'Database Management Systems', 58.00, 'Normalization (2NF/3NF/BCNF), ACID Transactions, B-Tree Indexing', 'HIGH', 'OPEN', 'Review DBMS Normalization notes in RAG Assistant and complete the 5-question practice quiz.'),
(1, 4, 'Operating Systems', 68.50, 'Deadlock Detection and Prevention Algorithms, Virtual Memory Page Replacement', 'MEDIUM', 'IN_PROGRESS', 'Practice Banker Algorithm exercises and revise LRU paging.'),
(2, 2, 'Data Structures and Algorithms', 62.00, 'Graph Traversals (Dijkstra, Bellman-Ford), AVL Tree Rotations', 'MEDIUM', 'OPEN', 'Review Graph algorithms guide and test with sample problems.'),
(3, 3, 'Computer Networks', 54.00, 'Subnet Masking Calculations, TCP 3-Way Handshake vs UDP', 'HIGH', 'OPEN', 'Complete Network Subnetting tutorial and practice addressing problems.')
ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP;

-- Seed RAG Queries
INSERT INTO rag_queries (student_id, question, answer, retrieval_used, sources, topic, latency_ms)
VALUES
(1, 'What is normalization in DBMS and why is it needed?', 'Normalization is a systematic database design technique used to organize tables and reduce data redundancy while eliminating undesirable anomalies (insertion, update, and deletion). In simple terms, it divides large tables into smaller, well-structured relational tables linked by foreign keys.', TRUE, '[{"document":"database_management_systems.md","chapter":"Relational Databases","section":"Normalization and Normal Forms (1NF, 2NF, 3NF, BCNF)"}]', 'Normalization', 85),
(1, 'Explain 2NF with a simple example.', 'Second Normal Form (2NF) builds upon 1NF by requiring that all non-key attributes be fully functionally dependent on the primary key, meaning no partial dependency on a composite key is allowed.', TRUE, '[{"document":"database_management_systems.md","chapter":"Relational Databases","section":"Normalization and Normal Forms (1NF, 2NF, 3NF, BCNF)"}]', '2NF', 92),
(1, 'How does TCP ensure reliable data transfer compared to UDP?', 'TCP (Transmission Control Protocol) is connection-oriented and guarantees ordered, error-checked data delivery using sequence numbers, acknowledgments (ACKs), and retransmissions. UDP (User Datagram Protocol) is connectionless and best-effort with lower latency.', TRUE, '[{"document":"computer_networks.md","chapter":"Transport Layer Protocols","section":"TCP vs UDP Architecture"}]', 'TCP vs UDP', 110)
ON DUPLICATE KEY UPDATE query_id = query_id;

-- Seed Quiz Results
INSERT INTO quiz_results (student_id, topic, total_questions, correct_answers, score_percentage, details)
VALUES
(1, 'DBMS Normalization and Indexing', 5, 4, 80.00, '{"topic":"DBMS Normalization and Indexing","questions":5,"correct":4,"grade":"A"}'),
(1, 'Operating Systems Deadlocks', 5, 5, 100.00, '{"topic":"Operating Systems Deadlocks","questions":5,"correct":5,"grade":"A+"}'),
(2, 'Data Structures Trees and Graphs', 5, 3, 60.00, '{"topic":"Data Structures Trees and Graphs","questions":5,"correct":3,"grade":"B"}')
ON DUPLICATE KEY UPDATE quiz_result_id = quiz_result_id;

-- Verification Query for MySQL Workbench
SELECT 'Students' as 'Table', COUNT(*) as 'Records' FROM students
UNION ALL SELECT 'Users', COUNT(*) FROM users
UNION ALL SELECT 'Subjects', COUNT(*) FROM subjects
UNION ALL SELECT 'Attendance', COUNT(*) FROM attendance
UNION ALL SELECT 'Assessments', COUNT(*) FROM assessments
UNION ALL SELECT 'Assessment Results', COUNT(*) FROM assessment_results
UNION ALL SELECT 'Subject Performance (Performance Records)', COUNT(*) FROM subject_performance
UNION ALL SELECT 'Learning Gaps', COUNT(*) FROM learning_gaps
UNION ALL SELECT 'Recommendations', COUNT(*) FROM recommendations
UNION ALL SELECT 'RAG Documents', COUNT(*) FROM rag_documents
UNION ALL SELECT 'RAG Queries', COUNT(*) FROM rag_queries
UNION ALL SELECT 'Quiz Results', COUNT(*) FROM quiz_results;
