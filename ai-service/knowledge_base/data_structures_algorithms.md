# Module: Data Structures and Algorithms
**Course Code:** CS301 | **Semester:** Semester 3 & 4 | **Credits:** 4

## Chapter 1: Linear Data Structures

### Section 1.1: Arrays and Dynamic Arrays
An array is a contiguous memory allocation of fixed size storing homogenous elements. The address of element at index $i$ is calculated using $Base + (i \times size)$.
- **Time Complexity:** Access $O(1)$, Search (unsorted) $O(n)$, Search (sorted via Binary Search) $O(\log n)$, Insertion/Deletion at end $O(1)$ amortized, at arbitrary index $O(n)$.
- **Common Exam Mistake:** Forgetting that resizing dynamic arrays (like Python list or C++ std::vector) costs $O(n)$ in the worst case when doubling capacity, though amortized insertion is $O(1)$.

### Section 1.2: Linked Lists (Singly, Doubly, Circular)
A linked list consists of nodes where each node contains data and pointer(s) to subsequent nodes.
- **Singly Linked List:** Forward traversal only. Insertion at head $O(1)$, deletion at tail $O(n)$ without tail pointer.
- **Doubly Linked List:** Pointers to both `prev` and `next`. Enables bidirectional traversal and $O(1)$ deletion given node reference. Extra memory overhead of 8 bytes per node for previous pointer on 64-bit systems.
- **Cycle Detection (Floyd's Tortoise and Hare Algorithm):** Use slow pointer moving 1 step and fast pointer moving 2 steps. If they meet, a cycle exists. Distance from head to cycle start equals distance from meeting point to cycle start.

### Section 1.3: Stacks and Queues
- **Stack:** LIFO (Last In, First Out) principle. Operations: `push`, `pop`, `peek` in $O(1)$. Applications: Expression evaluation (Infix to Postfix), recursion call stack management, undo mechanisms, DFS graph traversal.
- **Queue:** FIFO (First In, First Out) principle. Operations: `enqueue`, `dequeue` in $O(1)$ using circular buffer or two-ended linked list. Applications: CPU scheduling, BFS traversal, printer spooling.
- **Priority Queue:** Elements dequeued according to priority using Binary Heap (min-heap or max-heap). Insertion $O(\log n)$, extract-min/max $O(\log n)$, peek $O(1)$.

---

## Chapter 2: Non-Linear Data Structures

### Section 2.1: Trees and Binary Search Trees (BST)
- **Binary Search Tree Property:** For every node $X$, all keys in the left subtree are smaller than $X.key$, and all keys in the right subtree are greater than $X.key$.
- **Time Complexity:** Average search/insert/delete is $O(\log n)$; worst case (skewed tree) degrades to $O(n)$.
- **AVL Trees:** Self-balancing BST where heights of two child subtrees of any node differ by at most 1. Rebalance performed via Single (LL, RR) or Double (LR, RL) rotations in $O(1)$ time, guaranteeing $O(\log n)$ worst-case operations.
- **B-Trees & B+ Trees:** Multi-way balanced search trees optimized for disk-storage block reads. B+ trees store all data in leaf nodes linked as a sequence set, facilitating high-speed range queries.

### Section 2.2: Graphs and Graph Algorithms
A graph $G = (V, E)$ consists of vertices $V$ and edges $E$. Representation via Adjacency Matrix ($O(V^2)$ space) or Adjacency List ($O(V + E)$ space).
- **Breadth-First Search (BFS):** Traverses level by level using a Queue. Time complexity $O(V + E)$. Finds shortest path in unweighted graphs.
- **Depth-First Search (DFS):** Explores branch deeply using Recursion/Stack. Time complexity $O(V + E)$. Used in topological sorting, connected components, cycle detection.
- **Dijkstra's Algorithm:** Single-source shortest path for non-negative edge weights using Min-Priority Queue. Time complexity $O((V + E) \log V)$. Fails on negative edge cycles.
- **Bellman-Ford Algorithm:** Finds shortest path with negative edge weights in $O(V \cdot E)$. Detects negative weight cycles.
- **Minimum Spanning Tree (MST):** Kruskal's algorithm ($O(E \log E)$ using Disjoint Set Union) and Prim's algorithm ($O(E \log V)$ using Min-Heap).

---

## Chapter 3: Sorting and Search Algorithms

### Section 3.1: Comparison Sorts
- **Quick Sort:** Divide and conquer algorithm selecting a pivot, partitioning elements smaller to left, greater to right. Average $O(n \log n)$, Worst case $O(n^2)$ when pivot is extremal. In-place, unstable.
- **Merge Sort:** Divide into halves, sort recursively, merge two sorted halves in $O(n)$. Guaranteed $O(n \log n)$ time, requires $O(n)$ auxiliary space. Stable.
- **Heap Sort:** Build max-heap ($O(n)$), repeatedly swap root with last element and heapify ($O(n \log n)$). In-place, unstable.

### Section 3.2: Asymptotic Analysis and Big-O Notation
- **$O(g(n))$ (Upper Bound):** $f(n) \le c \cdot g(n)$ for $n \ge n_0$.
- **$\Omega(g(n))$ (Lower Bound):** $f(n) \ge c \cdot g(n)$ for $n \ge n_0$.
- **$\Theta(g(n))$ (Tight Bound):** $c_1 \cdot g(n) \le f(n) \le c_2 \cdot g(n)$ for $n \ge n_0$.
- **Master Theorem:** For recurrences $T(n) = aT(n/b) + f(n)$:
  1. If $f(n) = O(n^{\log_b a - \epsilon})$, then $T(n) = \Theta(n^{\log_b a})$.
  2. If $f(n) = \Theta(n^{\log_b a} \log^k n)$, then $T(n) = \Theta(n^{\log_b a} \log^{k+1} n)$.
  3. If $f(n) = \Omega(n^{\log_b a + \epsilon})$ and regularity condition holds, $T(n) = \Theta(f(n))$.
