# Module: Operating Systems
**Course Code:** CS401 | **Semester:** Semester 4 | **Credits:** 4

## Chapter 1: Processes, Threads, and CPU Scheduling

### Section 1.1: Process Management and Context Switching
A process is a program in execution containing Text (code), Data (global variables), Heap (dynamic memory), and Stack (local variables and call frames).
- **Process States:** New, Ready, Running, Waiting (Blocked), Terminated.
- **Process Control Block (PCB):** Stores PID, program counter, CPU registers, scheduling priority, memory-management info, open file descriptors.
- **Context Switch:** The mechanism of saving the state of the active process in its PCB and restoring the state of the next scheduled process. Context switch is pure CPU overhead ($1-10 \mu s$).
- **Threads vs Processes:** Threads share the same address space, code, data, and OS resources, but possess independent Program Counters, registers, and stacks. Threads offer lighter creation and switching overhead compared to processes.

### Section 1.2: CPU Scheduling Algorithms
- **First-Come, First-Served (FCFS):** Non-preemptive. Suffers from the Convoy Effect where short jobs wait behind long CPU bursts.
- **Shortest Job First (SJF):** Provably optimal for minimizing average waiting time. Preemptive version is Shortest Remaining Time First (SRTF). Requires estimation of future burst lengths via exponential smoothing.
- **Round Robin (RR):** Preemptive scheduling where each ready process receives a time quantum $q$. If $q$ is too small, excessive context switching degrades throughput; if $q$ is very large, RR degenerates into FCFS.
- **Multi-Level Feedback Queue (MLFQ):** Multiple priority queues where CPU-bound jobs gradually sink to lower priority, while interactive I/O-bound jobs remain in high-priority queues.

---

## Chapter 2: Process Synchronization and Deadlocks

### Section 2.1: The Critical Section Problem
A race condition occurs when concurrent processes access and manipulate shared data, yielding outputs contingent on execution order.
- **Requirements for Solution:**
  1. *Mutual Exclusion:* Only one process in critical section at any instant.
  2. *Progress:* If no process is in critical section, only those wishing to enter participate in decision.
  3. *Bounded Waiting:* Limit on times other processes enter critical section after a process requests entry.
- **Synchronization Primitives:**
  - *Mutex Lock:* Binary mutual exclusion mechanism using atomic instructions (`TestAndSet`, `CompareAndSwap`).
  - *Counting Semaphore:* Integer variable modified only via atomic `wait()` ($P$) and `signal()` ($V$). Can control access to resource pool with finite instances.
  - *Monitors:* High-level language construct with mutual exclusion and condition variables (`wait`, `signal`).

### Section 2.2: Deadlocks and Banker's Algorithm
Deadlock represents a state where every process in a set waits for an event that only another process in the set can trigger.
- **Coffman Necessary Conditions:**
  1. Mutual Exclusion
  2. Hold and Wait
  3. No Preemption
  4. Circular Wait
- **Banker's Algorithm (Deadlock Avoidance):**
  - Maintains vectors $Available$, and matrices $Max$, $Allocation$, and $Need = Max - Allocation$.
  - Runs Safety Algorithm to find safe sequence $\langle P_0, P_1, \dots, P_{n-1} \rangle$ where $Need_i \le Available$. If safe sequence exists, state is safe; resource request granted, otherwise process must wait.

---

## Chapter 3: Memory Management and Virtual Memory

### Section 3.1: Paging and Address Translation
- Physical memory split into fixed-size frames; logical memory into equal-size pages.
- Memory Management Unit (MMU) translates logical address $(p, d)$ into physical address $(f, d)$ using Page Table.
- **Translation Lookaside Buffer (TLB):** Fast associative cache for page table lookups.
  - Effective Access Time (EAT) $= h \times (t_{TLB} + t_{mem}) + (1 - h) \times (t_{TLB} + 2 \cdot t_{mem})$.
- **Multi-Level Paging:** Hierarchical page tables prevent storing gigantic contiguous page tables in memory.

### Section 3.2: Virtual Memory and Page Replacement
Virtual memory decouples logical address space from physical memory using demand paging.
- **Page Fault:** CPU tries to access a page marked invalid in page table; triggers OS interrupt, reads page from backing store (disk/swap) into free frame, updates page table, restarts instruction.
- **Page Replacement Algorithms:**
  - *FIFO:* Suffers from Belady's Anomaly (more frames cause more page faults).
  - *Optimal (OPT/MIN):* Replaces page that will not be used for longest time in future (theoretical baseline).
  - *Least Recently Used (LRU):* Replaces page unused for longest time in past; implemented via hardware timestamps or stack. Free of Belady's anomaly.
  - *Second-Chance (Clock):* Approximates LRU using reference bit.
- **Thrashing:** Process spends more time paging than executing when sum of working sets exceeds total physical memory. Mitigated via Working Set Model.
