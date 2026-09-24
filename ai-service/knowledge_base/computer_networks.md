# Module: Computer Networks
**Course Code:** CS501 | **Semester:** Semester 5 | **Credits:** 4

## Chapter 1: Network Architectures and Physical/Data Link Layers

### Section 1.1: Layered Models (OSI 7-Layer vs TCP/IP 4-Layer)
- **OSI 7 Layers:** Physical (bits), Data Link (frames), Network (packets), Transport (segments), Session, Presentation, Application (data).
- **TCP/IP 4 Layers:** Link/Network Interface, Internet, Transport, Application.
- **Encapsulation:** Adding headers (and trailers at Data Link layer) as data descends stack; Decapsulation strips headers upon receipt.

### Section 1.2: Data Link Layer Protocols and Framing
- **Framing & Error Detection:** Bit stuffing, Byte stuffing, Checksum, and Cyclic Redundancy Check (CRC-32) providing polynomial division error detection.
- **Medium Access Control (MAC):**
  - *CSMA/CD (Carrier Sense Multiple Access with Collision Detection):* Used in legacy Ethernet. Minimum frame size $L_{min} \ge 2 \times t_{prop} \times Bandwidth$. Exponential backoff algorithm after collision.
  - *CSMA/CA (Collision Avoidance):* Used in 802.11 Wi-Fi using RTS/CTS handshakes.

---

## Chapter 2: Network Layer and Routing

### Section 2.1: IPv4 Addressing, Subnetting, and CIDR
- IPv4 address: 32-bit identifier in dotted-decimal notation.
- Classless Inter-Domain Routing (CIDR): Slash notation `/prefix_len` where subnet mask contains `prefix_len` consecutive 1s.
- Address Resolution Protocol (ARP): Resolves 32-bit IP address to 48-bit physical MAC address on local broadcast domain.
- Network Address Translation (NAT): Maps multiple private addresses (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) to single public IP using port translation (PAT).

### Section 2.2: Routing Algorithms
- **Distance Vector Routing (Bellman-Ford):** Nodes exchange routing tables with direct neighbors. Suffers from Count-to-Infinity problem; mitigated by Split Horizon and Poison Reverse. Used in RIP.
- **Link State Routing (Dijkstra):** Nodes broadcast link states to entire network via Link State Advertisements (LSA); each router constructs identical topological map and computes shortest paths. Used in OSPF.
- **Border Gateway Protocol (BGP):** Path-vector protocol powering inter-Autonomous System (AS) routing across the global Internet.

---

## Chapter 3: Transport and Application Layers

### Section 3.1: TCP vs UDP and Reliable Transport
- **TCP (Transmission Control Protocol):** Connection-oriented, reliable, byte-stream protocol.
  - *3-Way Handshake:* SYN, SYN-ACK, ACK establishing sequence numbers and socket state.
  - *Connection Teardown:* 4-way FIN, ACK, FIN, ACK with 2MSL TIME_WAIT state.
  - *Flow Control:* Receiver advertises receive window (`rwnd`) to prevent buffer overflow.
  - *Congestion Control:* Slow Start (exponential growth to `ssthresh`), Congestion Avoidance (additive increase linear growth), Fast Retransmit (3 duplicate ACKs), Fast Recovery (TCP Reno/Cubic).
- **UDP (User Datagram Protocol):** Connectionless, lightweight, unreliable datagram protocol. 8-byte header overhead. Ideal for VoIP, DNS, live video streaming, multiplayer gaming.

### Section 3.2: Application Layer Protocols
- **Domain Name System (DNS):** Hierarchical distributed naming system (Root, TLD, Authoritative, Recursive Resolvers). Operates over UDP port 53.
- **HTTP/1.1 vs HTTP/2 vs HTTP/3:**
  - *HTTP/1.1:* Persistent connections with pipelining, but head-of-line (HOL) blocking at application level.
  - *HTTP/2:* Binary framing, multiplexing over single TCP connection, server push, HPACK header compression. Still suffers from TCP-level HOL blocking on packet drops.
  - *HTTP/3:* Runs over QUIC (built atop UDP); eliminates TCP head-of-line blocking, provides zero-RTT connection establishment and built-in TLS 1.3 encryption.
