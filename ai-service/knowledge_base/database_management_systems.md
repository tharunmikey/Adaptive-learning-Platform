# Module: Database Management Systems (DBMS)
**Course Code:** CS402 | **Semester:** Semester 4 | **Credits:** 4

## Chapter 1: Relational Model and Relational Algebra

### Section 1.1: Core Concepts
A Database Management System (DBMS) manages organized collections of data with ACID guarantees, multi-user concurrency, and fault tolerance.
- **Relational Model:** Data represented in two-dimensional relations (tables) consisting of tuples (rows) and attributes (columns).
- **Integrity Constraints:**
  - *Entity Integrity:* Primary keys cannot be NULL and must be unique.
  - *Referential Integrity:* Foreign key must either be NULL or reference a valid primary key in referenced table.
  - *Domain Integrity:* Attributes adhere to specific data types, formats, and ranges.

### Section 1.2: Relational Algebra Operations
- Selection ($\sigma$): Horizontal filtering of tuples satisfying predicate.
- Projection ($\pi$): Vertical filtering of specified attributes.
- Cartesian Product ($\times$): Combines each tuple from relation R with each from S.
- Joins ($\bowtie$): Theta join, Equi join, Natural join (matches same-named attributes), Outer Joins (LEFT, RIGHT, FULL).

---

## Chapter 2: Schema Refinement and Normalization

### Section 2.1: Functional Dependencies and Anomalies
A Functional Dependency $X \rightarrow Y$ states that value of $X$ uniquely determines $Y$.
- Redundancy causes three critical anomalies:
  - *Insertion Anomaly:* Cannot record an entity without inserting unrelated data.
  - *Deletion Anomaly:* Deleting one record inadvertently erases other critical information.
  - *Update/Modification Anomaly:* Inconsistent data when updating redundant entries.

### Section 2.2: Normal Forms (1NF through BCNF)
- **First Normal Form (1NF):** All attributes contain atomic values (no repeating groups, multi-valued attributes, or composite fields).
- **Second Normal Form (2NF):** In 1NF and no non-prime attribute is partially dependent on any candidate key (eliminates partial dependency).
- **Third Normal Form (3NF):** In 2NF and no non-prime attribute is transitively dependent on any candidate key (if $X \rightarrow Y$, then either $X$ is a superkey or $Y$ is a prime attribute).
- **Boyce-Codd Normal Form (BCNF):** For every non-trivial functional dependency $X \rightarrow Y$, $X$ must be a superkey. Stricter than 3NF, but may not always preserve functional dependencies.
- **Lossless-Join Decomposition:** Decomposition of $R$ into $R_1, R_2$ is lossless if and only if $R_1 \cap R_2 \rightarrow R_1$ or $R_1 \cap R_2 \rightarrow R_2$.

---

## Chapter 3: Transaction Management and ACID Properties

### Section 3.1: ACID Properties
- **Atomicity:** "All or nothing" execution. Ensured via write-ahead logging (WAL) and rollback mechanisms.
- **Consistency:** Execution takes database from one valid state to another, preserving all integrity constraints.
- **Isolation:** Concurrent transactions execute without interfering with one another. Handled by concurrency control protocols.
- **Durability:** Committed updates survive system crashes, ensured through non-volatile redo logging.

### Section 3.2: Concurrency Control and Serializability
- **Conflict Serializability:** A schedule is conflict serializable if it can be transformed into a serial schedule by swapping non-conflicting concurrent operations. Evaluated using a Precedence (Serialization) Graph; cycles indicate non-serializable schedules.
- **Two-Phase Locking (2PL):**
  - *Growing Phase:* Transaction may acquire locks (Shared or Exclusive) but cannot release any.
  - *Shrinking Phase:* Transaction may release locks but cannot acquire new ones.
  - *Strict 2PL:* Holds exclusive locks until transaction commit/abort (avoids cascading aborts).
  - *Rigorous 2PL:* Holds all locks until transaction termination.
- **Deadlock Handling:** Deadlock prevention (Wait-Die, Wound-Wait based on timestamps) vs Deadlock detection using Wait-For Graphs and victim selection.

### Section 3.3: Storage, Indexing, and Query Optimization
- **B+ Tree Indexes:** Balanced tree where leaf nodes store data pointers or values and are linked linearly for efficient range searches ($O(\log N)$ point search and sequential scan).
- **Hash Indexes:** Ideal for equality queries $O(1)$, unusable for range queries.
- **Query Execution Plan:** Cost-based optimizer chooses join algorithms (Nested Loop, Hash Join, Merge Join) based on table statistics, cardinality, and available indexes.
