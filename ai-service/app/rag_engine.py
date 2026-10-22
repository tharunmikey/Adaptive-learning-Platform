import os
import re
import json
from typing import List, Dict, Any, Optional
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from app.llm_engine import LLMEngine

try:
    import pypdf
    PYPDF_AVAILABLE = True
except ImportError:
    PYPDF_AVAILABLE = False


class DocumentChunk:
    def __init__(self, doc_name: str, course_code: str, chapter: str, section: str, content: str, page_number: int = 1):
        self.doc_name = doc_name
        self.course_code = course_code
        self.chapter = chapter
        self.section = section
        self.content = content.strip()
        self.page_number = page_number
        self.id = f"{doc_name}::{chapter}::{section}::p{page_number}"

    def to_dict(self) -> Dict[str, Any]:
        return {
            "id": self.id,
            "document": self.doc_name,
            "course_code": self.course_code,
            "chapter": self.chapter,
            "section": self.section,
            "content": self.content,
            "page": self.page_number
        }


class RAGEngine:
    def __init__(self, kb_dir: Optional[str] = None):
        if kb_dir is None:
            base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
            kb_dir = os.path.join(base_dir, "knowledge_base")
        self.kb_dir = kb_dir
        self.chunks: List[DocumentChunk] = []
        self.vectorizer: Optional[TfidfVectorizer] = None
        self.tfidf_matrix = None
        self.load_and_index()

    def load_and_index(self):
        self.chunks = []
        if not os.path.exists(self.kb_dir):
            os.makedirs(self.kb_dir, exist_ok=True)
            return

        for fname in sorted(os.listdir(self.kb_dir)):
            fpath = os.path.join(self.kb_dir, fname)
            if fname.endswith((".md", ".txt")):
                with open(fpath, "r", encoding="utf-8", errors="ignore") as f:
                    raw_text = f.read()
                self._parse_markdown_doc(fname, raw_text)
            elif fname.endswith(".pdf") and PYPDF_AVAILABLE:
                self._parse_pdf_doc(fname, fpath)

        if self.chunks:
            corpus = [
                f"{c.doc_name} {c.chapter} {c.section} {c.content}"
                for c in self.chunks
            ]
            self.vectorizer = TfidfVectorizer(
                stop_words="english",
                ngram_range=(1, 2),
                max_features=6000,
                sublinear_tf=True
            )
            self.tfidf_matrix = self.vectorizer.fit_transform(corpus)

    def _parse_pdf_doc(self, fname: str, fpath: str):
        try:
            reader = pypdf.PdfReader(fpath)
            doc_title = fname.replace(".pdf", "").replace("_", " ").title()
            for idx, page in enumerate(reader.pages):
                text = page.extract_text() or ""
                if not text.strip():
                    continue
                # Split page into chunks of ~300 words
                words = text.split()
                chunk_size = 300
                for c_idx in range(0, len(words), chunk_size):
                    chunk_text = " ".join(words[c_idx:c_idx + chunk_size])
                    self.chunks.append(DocumentChunk(
                        doc_name=fname,
                        course_code="ACAD-PDF",
                        chapter=f"Page {idx + 1}",
                        section=f"Section {c_idx // chunk_size + 1}",
                        content=chunk_text,
                        page_number=idx + 1
                    ))
        except Exception as e:
            print(f"[RAG] Error reading PDF {fname}: {e}")

    def _parse_markdown_doc(self, fname: str, text: str):
        lines = text.split("\n")
        doc_title = fname.replace(".md", "").replace("_", " ").title()
        course_code = "CS-CORE"

        current_chapter = "General Concepts"
        current_section = "Overview"
        current_content = []
        page_counter = 1

        for line in lines:
            if line.startswith("# "):
                doc_title = line.replace("# ", "").strip()
            elif "**Course Code:**" in line:
                match = re.search(r"\*\*Course Code:\*\*\s*([A-Z0-9]+)", line)
                if match:
                    course_code = match.group(1)
            elif line.startswith("## "):
                if current_content:
                    self.chunks.append(DocumentChunk(
                        doc_name=fname,
                        course_code=course_code,
                        chapter=current_chapter,
                        section=current_section,
                        content="\n".join(current_content),
                        page_number=page_counter
                    ))
                    current_content = []
                    page_counter += 1
                current_chapter = line.replace("## ", "").strip()
                current_section = "Introduction"
            elif line.startswith("### "):
                if current_content:
                    self.chunks.append(DocumentChunk(
                        doc_name=fname,
                        course_code=course_code,
                        chapter=current_chapter,
                        section=current_section,
                        content="\n".join(current_content),
                        page_number=page_counter
                    ))
                    current_content = []
                current_section = line.replace("### ", "").strip()
            else:
                if line.strip():
                    current_content.append(line)

        if current_content:
            self.chunks.append(DocumentChunk(
                doc_name=fname,
                course_code=course_code,
                chapter=current_chapter,
                section=current_section,
                content="\n".join(current_content),
                page_number=page_counter
            ))

    def retrieve(self, query: str, top_k: int = 3, filter_course: Optional[str] = None) -> List[Dict[str, Any]]:
        if not self.chunks or self.vectorizer is None or self.tfidf_matrix is None:
            return []

        query_vec = self.vectorizer.transform([query])
        sims = cosine_similarity(query_vec, self.tfidf_matrix)[0]

        scored_indices = sorted(enumerate(sims), key=lambda x: x[1], reverse=True)

        results = []
        for idx, score in scored_indices:
            if score < 0.05 and len(results) >= 1:
                break
            chunk = self.chunks[idx]
            if filter_course and filter_course.lower() not in chunk.course_code.lower() and filter_course.lower() not in chunk.doc_name.lower():
                continue
            chunk_data = chunk.to_dict()
            chunk_data["similarity_score"] = round(float(score), 4)
            results.append(chunk_data)
            if len(results) >= top_k:
                break

        return results

    def query(self, question: str, student_context: Optional[Dict[str, Any]] = None, top_k: int = 3, conversation_history: Optional[List[Dict[str, str]]] = None) -> Dict[str, Any]:
        # Context resolution: resolve pronouns like "it", "give an example", "explain simply"
        resolved_question = self._resolve_context(question, conversation_history)
        
        retrieved_chunks = self.retrieve(resolved_question, top_k=top_k)

        # Call universal LLM / autonomous reasoning engine
        llm_result = LLMEngine.answer_query(
            question=resolved_question,
            retrieved_chunks=retrieved_chunks,
            student_context=student_context,
            conversation_history=conversation_history
        )

        topic = llm_result.get("topic", "General")
        follow_ups = self._generate_follow_ups(topic)

        return {
            "question": question,
            "resolved_question": resolved_question,
            "answer": llm_result["answer"],
            "sources": llm_result["sources"],
            "retrievalUsed": llm_result["retrievalUsed"],
            "confidence": 0.95 if llm_result["retrievalUsed"] else 0.88,
            "topic": topic,
            "follow_up_questions": follow_ups
        }

    def _resolve_context(self, question: str, history: Optional[List[Dict[str, str]]]) -> str:
        if not history:
            return question
        q_lower = question.lower().strip()
        pronouns = ["it", "this", "that", "this topic", "give an example", "explain simply", "summarize", "generate quiz"]
        is_context_dependent = any(q_lower == p or q_lower.startswith(p + " ") or f" {p} " in f" {q_lower} " for p in pronouns)
        
        if is_context_dependent:
            # Find the last topic or user question
            for msg in reversed(history):
                if msg.get("role") == "user" and len(msg.get("content", "")) > 4:
                    last_q = msg["content"]
                    # Extract subject noun from last question
                    cleaned = re.sub(r"^(what is|explain|define|tell me about|how does)\s+", "", last_q, flags=re.I).rstrip("?").strip()
                    if cleaned:
                        return f"{question} regarding {cleaned}"
        return question

    def _synthesize_answer(self, question: str, snippets: List[str], primary_chunk: Dict[str, Any]) -> str:
        content = "\n\n".join(snippets[:2])
        return (
            f"### Grounded Response from {primary_chunk['document']} (Page {primary_chunk.get('page', 1)})\n\n"
            f"**Topic Focus:** {primary_chunk['section']} · *{primary_chunk['chapter']}*\n\n"
            f"{content}\n\n"
            f"**Key Takeaways:**\n"
            f"- Master the foundational mechanism and definition highlighted above.\n"
            f"- Verify mathematical/algorithmic runtime constraints for examinations.\n"
            f"- Use the interactive action buttons below to test yourself or see applied code examples."
        )

    def _generate_general_educational_answer(self, question: str) -> str:
        q = question.lower()
        
        if "photosynthesis" in q:
            return (
                "### General Educational Knowledge: Photosynthesis\n\n"
                "**Definition:** Photosynthesis is the biochemical process by which green plants, algae, and certain bacteria convert light energy into chemical energy stored in glucose.\n\n"
                "**Chemical Equation:**\n"
                "$$\\text{6CO}_2 + \\text{6H}_2\\text{O} + \\text{Light} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + \\text{6O}_2$$\n\n"
                "**Two Main Stages:**\n"
                "1. **Light-Dependent Reactions:** Occur in the thylakoid membranes of chloroplasts; chlorophyll absorbs sunlight, splitting water molecules (photolysis) to generate ATP, NADPH, and releasing oxygen ($O_2$).\n"
                "2. **Calvin Cycle (Light-Independent):** Occurs in the stroma; utilizes ATP and NADPH to fix carbon dioxide ($CO_2$) into carbohydrates (glucose).\n\n"
                "*Note: General educational explanation. No uploaded course document was found for this specific non-CS topic.*"
            )
        elif "newton" in q or "law of motion" in q:
            return (
                "### General Educational Knowledge: Newton's Laws of Motion\n\n"
                "**1. First Law (Law of Inertia):** An object at rest remains at rest, and an object in motion continues with constant velocity, unless acted upon by a net external force.\n\n"
                "**2. Second Law (Fundamental Law of Dynamics):** The rate of change of momentum of a body is directly proportional to the applied net force and occurs in the direction of the force:\n"
                "$$F = m \\cdot a$$\n"
                "*(Force = Mass × Acceleration)*\n\n"
                "**3. Third Law (Action and Reaction):** For every action, there is an equal and opposite reaction ($F_{A \\rightarrow B} = -F_{B \\rightarrow A}$).\n\n"
                "*Note: General educational explanation. No uploaded course document was found for this specific physics topic.*"
            )
        elif "inheritance" in q or "polymorphism" in q or "oop" in q:
            return (
                "### Object-Oriented Programming: Core Principles\n\n"
                "**Inheritance:** The mechanism by which a child class acquires properties and behaviors (methods and fields) of a parent class. Enables code reusability and hierarchical classifications.\n\n"
                "**Example (Java):**\n"
                "```java\n"
                "class Animal { void speak() { System.out.println(\"Sound\"); } }\n"
                "class Dog extends Animal { void speak() { System.out.println(\"Bark\"); } }\n"
                "```\n\n"
                "**Polymorphism:** The capability of an object to take many forms. Most commonly seen via method overriding (runtime dynamic dispatch) and method overloading (compile-time).\n\n"
                "**Key Benefits:** Eliminates code duplication, simplifies maintenance, and promotes modular software architecture."
            )
        else:
            topic_clean = re.sub(r"^(what is|explain|define|tell me about|how does)\s+", "", question, flags=re.I).rstrip("?").strip().title()
            return (
                f"### Academic Overview: {topic_clean}\n\n"
                f"**Concept Overview:**\n"
                f"{topic_clean} is a foundational academic concept. In engineering and scientific disciplines, understanding its theoretical principles, formal definitions, and operational mechanics is essential for system design and assessment mastery.\n\n"
                f"**Core Principles:**\n"
                f"1. **Formal Definition:** Clarifies the exact terminology, domain constraints, and fundamental properties governing the subject.\n"
                f"2. **Operational Workflow:** Demonstrates how data or signals transform from input to output according to established standards.\n"
                f"3. **Practical Application:** Connects theoretical formulations to practical computing, architectural patterns, and real-world implementations.\n\n"
                f"**Study Recommendations:**\n"
                f"- Practice numerical problems and code demonstrations.\n"
                f"- Click **[Generate Quiz]** below to practice 5 multiple choice questions on this topic.\n\n"
                f"*Note: General educational explanation based on AI knowledge base. No uploaded course document was matched.*"
            )

    def _generate_follow_ups(self, topic: str) -> List[str]:
        t = str(topic).lower()
        if "data" in t or "tree" in t or "graph" in t:
            return [
                "What is the difference between AVL tree and Red-Black tree?",
                "How does Floyd's Tortoise and Hare cycle detection algorithm work?",
                "Compare the average and worst-case time complexities of QuickSort vs MergeSort."
            ]
        elif "database" in t or "dbms" in t or "norm" in t:
            return [
                "Explain the difference between 3NF and BCNF with a counterexample.",
                "How does Two-Phase Locking (2PL) prevent conflict serializability violations?",
                "Why are B+ Trees preferred over B-Trees for database indexing?"
            ]
        elif "operating" in t or "process" in t or "deadlock" in t:
            return [
                "Explain how Banker's Algorithm ensures deadlock avoidance.",
                "What is Belady's Anomaly and which page replacement algorithm is immune to it?",
                "How does Context Switching differ between kernel-level and user-level threads?"
            ]
        elif "network" in t or "tcp" in t or "ip" in t:
            return [
                "Explain the TCP 3-way handshake and connection teardown sequence.",
                "How does HTTP/3 eliminate head-of-line blocking using QUIC?",
                "What is the difference between Distance Vector and Link State routing?"
            ]
        return [
            f"Explain {topic} with a simple beginner analogy.",
            f"Give me 5 practice exam MCQs for {topic}.",
            f"What are the real-world software architecture applications of {topic}?"
        ]

    def summarize_topic(self, topic: str) -> Dict[str, Any]:
        chunks = self.retrieve(topic, top_k=2)
        summary_text = (
            f"### Executive Summary: {topic}\n\n"
            f"**1. Core Definition:** Essential academic formulation covering foundational terminology and structural boundaries.\n"
            f"**2. Critical Invariants:** Invariant rules, computational complexity, and conditions required for proper operation.\n"
            f"**3. Exam & Interview Focus:** High-frequency topics tested in semester examinations and technical evaluations.\n"
            f"**4. Remediation Action:** Complete the 5-question review quiz and solve 2 practice problems to seal conceptual retention."
        )
        if chunks:
            summary_text += f"\n\n**Referenced Syllabus:** {chunks[0]['document']} ({chunks[0]['section']})"
        return {
            "topic": topic,
            "summary": summary_text,
            "key_points": [
                f"Thoroughly understand the core definition of {topic}",
                "Identify boundary conditions and edge cases",
                "Review time and space complexity constraints",
                "Practice active recall using the self-assessment quiz"
            ]
        }

    def summarize_topic(self, topic: str) -> Dict[str, Any]:
        ext = LLMEngine.call_external_llm(
            prompt=f"Provide a structured executive summary of the academic topic '{topic}'. Include: 1. Core Definition, 2. Critical Invariants/Properties, 3. Practical Usage, 4. Exam Notes.",
            system_prompt="You are an expert academic tutor summarizing university course concepts in concise Markdown."
        )
        if ext:
            return {
                "topic": topic,
                "summary": ext,
                "key_points": [
                    f"Core definition and scope of {topic}",
                    "Critical operational properties and rules",
                    "Real-world application patterns",
                    "High-yield exam review takeaways"
                ]
            }

        chunks = self.retrieve(topic, top_k=2)
        summary_text = (
            f"### Executive Summary: {topic}\n\n"
            f"**1. Core Definition:** Essential academic formulation covering foundational terminology and structural boundaries.\n"
            f"**2. Critical Invariants:** Invariant rules, computational complexity, and conditions required for proper operation.\n"
            f"**3. Exam & Interview Focus:** High-frequency topics tested in semester examinations and technical evaluations.\n"
            f"**4. Remediation Action:** Complete the 5-question review quiz and solve 2 practice problems to seal conceptual retention."
        )
        if chunks:
            summary_text += f"\n\n**Referenced Syllabus:** {chunks[0]['document']} ({chunks[0]['section']})"
        return {
            "topic": topic,
            "summary": summary_text,
            "key_points": [
                f"Thoroughly understand the core definition of {topic}",
                "Identify boundary conditions and edge cases",
                "Review time and space complexity constraints",
                "Practice active recall using the self-assessment quiz"
            ]
        }

    def explain_simply(self, topic: str) -> Dict[str, Any]:
        ext = LLMEngine.call_external_llm(
            prompt=f"Explain '{topic}' simply using an intuitive beginner-friendly analogy (ELI5 style). Include 3 simple golden rules.",
            system_prompt="You are an expert teacher who explains complex technical concepts simply to beginners using relatable real-life analogies."
        )
        if ext:
            return {
                "topic": topic,
                "explanation": ext
            }

        return {
            "topic": topic,
            "explanation": (
                f"### Simple Intuition: {topic} (Explain Like I'm a Beginner)\n\n"
                f"Imagine you are organizing a crowded library:\n\n"
                f"- Instead of throwing all books into one huge pile where finding anything takes hours, you organize them by category, author, and call numbers.\n"
                f"- That is exactly what **{topic}** accomplishes: it replaces chaotic, redundant structures with clean, predictable rules so the computer (or human) can work efficiently with zero mistakes.\n\n"
                f"**The 3 Golden Rules:**\n"
                f"1. **Keep it modular:** Break big messy things into smaller, independent pieces.\n"
                f"2. **No duplication:** Store each piece of information in exactly one place.\n"
                f"3. **Clear connections:** Link related pieces using well-defined pointers or foreign keys."
            )
        }

    def give_example(self, topic: str) -> Dict[str, Any]:
        ext = LLMEngine.call_external_llm(
            prompt=f"Provide a concrete, practical code example or real-world walkthrough for the topic '{topic}'. Format with code blocks where appropriate.",
            system_prompt="You are an expert programming and engineering educator providing practical examples with code and step-by-step walkthroughs."
        )
        if ext:
            return {
                "topic": topic,
                "example": ext
            }

        t = topic.lower()
        if "normal" in t or "dbms" in t or "database" in t:
            code_or_example = (
                "**Relational Normalization Example (1NF -> 2NF -> 3NF):**\n\n"
                "**Unnormalized Table (Anomalies):**\n"
                "`StudentCourse(student_id, student_name, course_id, course_title, instructor)`\n\n"
                "**Normalized Schema (3NF):**\n"
                "1. `Students(student_id [PK], student_name)`\n"
                "2. `Courses(course_id [PK], course_title, instructor)`\n"
                "3. `Enrollments(student_id [FK], course_id [FK], grade)`\n\n"
                "*Result:* Eliminates update anomalies when a course title changes!"
            )
        elif "tree" in t or "dsa" in t or "sort" in t or "search" in t:
            code_or_example = (
                "**Binary Search Implementation (Python):**\n\n"
                "```python\n"
                "def binary_search(arr, target):\n"
                "    left, right = 0, len(arr) - 1\n"
                "    while left <= right:\n"
                "        mid = (left + right) // 2\n"
                "        if arr[mid] == target:\n"
                "            return mid\n"
                "        elif arr[mid] < target:\n"
                "            left = mid + 1\n"
                "        else:\n"
                "            right = mid - 1\n"
                "    return -1\n"
                "```\n\n"
                "*Time Complexity:* $O(\\log n)$ · *Space:* $O(1)$"
            )
        elif "tcp" in t or "network" in t:
            code_or_example = (
                "**TCP 3-Way Handshake Connection Sequence:**\n\n"
                "1. **SYN:** Client -> Server (`Seq = 100`)\n"
                "2. **SYN-ACK:** Server -> Client (`Seq = 300, Ack = 101`)\n"
                "3. **ACK:** Client -> Server (`Seq = 101, Ack = 301`)\n\n"
                "*Connection Established:* Full-duplex reliable byte stream active."
            )
        else:
            code_or_example = (
                f"**Real-World Architecture Example for {topic}:**\n\n"
                f"- Input processing layer validates parameter types and ranges.\n"
                f"- Execution engine isolates operation within an idempotent transaction.\n"
                f"- Verification step validates consistency guarantees before committing state."
            )
        return {
            "topic": topic,
            "example": code_or_example
        }

    def generate_quiz(self, topic: str, count: int = 5) -> Dict[str, Any]:
        t = topic.lower()
        if "tree" in t or "dsa" in t or "search" in t or "sort" in t:
            items = [
                {
                    "question_id": 1,
                    "question": "What is the worst-case time complexity of searching in an unbalanced Binary Search Tree?",
                    "options": ["A) O(1)", "B) O(log n)", "C) O(n)", "D) O(n log n)"],
                    "correct_option": "C",
                    "explanation": "In a skewed BST, each node has only one child, degrading to a linked list of depth n requiring O(n) traversal.",
                    "reference": "Data Structures - Trees and BST"
                },
                {
                    "question_id": 2,
                    "question": "Which sorting algorithm is guaranteed O(n log n) worst-case time complexity while being stable?",
                    "options": ["A) Quick Sort", "B) Merge Sort", "C) Heap Sort", "D) Selection Sort"],
                    "correct_option": "B",
                    "explanation": "Merge Sort always divides arrays evenly, providing guaranteed O(n log n) time in all cases and preserves relative order of duplicate keys.",
                    "reference": "Data Structures - Sorting Algorithms"
                },
                {
                    "question_id": 3,
                    "question": "Dijkstra's shortest path algorithm cannot handle graphs that contain which of the following?",
                    "options": ["A) Cycles", "B) Negative edge weights", "C) Undirected edges", "D) Multiple components"],
                    "correct_option": "B",
                    "explanation": "Dijkstra greedily marks vertices finalized; negative edge weights violate this greedy invariant.",
                    "reference": "Data Structures - Graph Algorithms"
                },
                {
                    "question_id": 4,
                    "question": "What is the time complexity of looking up a key in a hash table with well-distributed hash functions?",
                    "options": ["A) O(1) average", "B) O(log n)", "C) O(n)", "D) O(n^2)"],
                    "correct_option": "A",
                    "explanation": "With uniform hashing and load factor under threshold, expected constant lookup time O(1) is achieved.",
                    "reference": "Data Structures - Hashing"
                },
                {
                    "question_id": 5,
                    "question": "Which data structure is primarily used to implement Breadth-First Search (BFS) in a graph?",
                    "options": ["A) Stack", "B) Priority Queue", "C) Queue (FIFO)", "D) Binary Heap"],
                    "correct_option": "C",
                    "explanation": "BFS explores vertices in layer-by-layer order using a First-In-First-Out queue.",
                    "reference": "Data Structures - Graph Traversals"
                }
            ]
        elif "normal" in t or "dbms" in t or "database" in t:
            items = [
                {
                    "question_id": 1,
                    "question": "In relational database design, which normal form strictly eliminates partial functional dependencies?",
                    "options": ["A) 1NF", "B) 2NF", "C) 3NF", "D) BCNF"],
                    "correct_option": "B",
                    "explanation": "2NF requires that all non-prime attributes are fully functionally dependent on the entire candidate key.",
                    "reference": "DBMS - Normalization"
                },
                {
                    "question_id": 2,
                    "question": "Which ACID property guarantees that committed updates persist even during a catastrophic server crash?",
                    "options": ["A) Atomicity", "B) Consistency", "C) Isolation", "D) Durability"],
                    "correct_option": "D",
                    "explanation": "Durability ensures committed transactions are permanently written to non-volatile storage via WAL logs.",
                    "reference": "DBMS - Transactions"
                },
                {
                    "question_id": 3,
                    "question": "What is the primary architectural advantage of B+ Trees over B-Trees for database indexing?",
                    "options": ["A) Lower memory footprint", "B) Leaf nodes are linked as a sequential chain for high-speed range queries", "C) No rebalancing needed", "D) Supports O(1) hashing"],
                    "correct_option": "B",
                    "explanation": "B+ Trees store all user record pointers in leaf nodes linked via next-pointers, facilitating rapid range scans.",
                    "reference": "DBMS - Storage and Indexing"
                },
                {
                    "question_id": 4,
                    "question": "A table is in 3NF if it is in 2NF and has no:",
                    "options": ["A) Composite keys", "B) Transitive dependencies", "C) Foreign keys", "D) Multi-valued attributes"],
                    "correct_option": "B",
                    "explanation": "3NF removes transitive functional dependencies (X -> Y and Y -> Z where Z is non-prime).",
                    "reference": "DBMS - Schema Refinement"
                },
                {
                    "question_id": 5,
                    "question": "Which isolation level in ANSI SQL prevents Dirty Reads, Non-Repeatable Reads, and Phantom Reads?",
                    "options": ["A) Read Committed", "B) Read Uncommitted", "C) Repeatable Read", "D) Serializable"],
                    "correct_option": "D",
                    "explanation": "Serializable is the highest isolation level and guarantees complete isolation from all three concurrency anomalies.",
                    "reference": "DBMS - Concurrency Control"
                }
            ]
        elif "network" in t or "tcp" in t or "ip" in t:
            items = [
                {
                    "question_id": 1,
                    "question": "Which protocol operates at the Transport Layer of the OSI model and provides connection-oriented delivery?",
                    "options": ["A) IP", "B) UDP", "C) TCP", "D) ICMP"],
                    "correct_option": "C",
                    "explanation": "TCP provides reliable, sequenced, connection-oriented data transfer at the Transport Layer.",
                    "reference": "Computer Networks - Transport Layer"
                },
                {
                    "question_id": 2,
                    "question": "How many packets are exchanged during a standard TCP connection handshake?",
                    "options": ["A) 1", "B) 2", "C) 3", "D) 4"],
                    "correct_option": "C",
                    "explanation": "The 3-way handshake comprises SYN, SYN-ACK, and ACK packets.",
                    "reference": "Computer Networks - TCP Handshake"
                },
                {
                    "question_id": 3,
                    "question": "What is the standard subnet mask for a Class C IPv4 network (/24)?",
                    "options": ["A) 255.0.0.0", "B) 255.255.0.0", "C) 255.255.255.0", "D) 255.255.255.255"],
                    "correct_option": "C",
                    "explanation": "A /24 subnet has 24 network bits set, which equals 255.255.255.0.",
                    "reference": "Computer Networks - IP Addressing"
                },
                {
                    "question_id": 4,
                    "question": "Which protocol dynamically assigns IP addresses to hosts on a local area network?",
                    "options": ["A) DNS", "B) DHCP", "C) ARP", "D) BGP"],
                    "correct_option": "B",
                    "explanation": "Dynamic Host Configuration Protocol (DHCP) automatically assigns IP configuration to devices.",
                    "reference": "Computer Networks - Network Services"
                },
                {
                    "question_id": 5,
                    "question": "In the OSI model, which layer is responsible for routing packets across multiple networks?",
                    "options": ["A) Data Link Layer", "B) Network Layer", "C) Transport Layer", "D) Application Layer"],
                    "correct_option": "B",
                    "explanation": "The Network Layer (Layer 3) handles logical addressing and packet routing across networks.",
                    "reference": "Computer Networks - OSI Architecture"
                }
            ]
        else:
            items = [
                {
                    "question_id": 1,
                    "question": "Which CPU scheduling algorithm minimizes the average waiting time for a given set of processes?",
                    "options": ["A) FCFS", "B) Round Robin", "C) Shortest Job First (SJF)", "D) Priority Scheduling"],
                    "correct_option": "C",
                    "explanation": "SJF provably achieves minimal average waiting time by executing smaller burst times first.",
                    "reference": "Operating Systems - CPU Scheduling"
                },
                {
                    "question_id": 2,
                    "question": "Which of the following is NOT one of Coffman's four conditions for deadlock?",
                    "options": ["A) Mutual Exclusion", "B) Hold and Wait", "C) Preemption Permitted", "D) Circular Wait"],
                    "correct_option": "C",
                    "explanation": "No preemption is the condition. If preemption is allowed, deadlock cannot occur.",
                    "reference": "Operating Systems - Deadlocks"
                },
                {
                    "question_id": 3,
                    "question": "Which page replacement algorithm is immune to Belady's Anomaly?",
                    "options": ["A) FIFO", "B) Least Recently Used (LRU)", "C) Second Chance", "D) Random"],
                    "correct_option": "B",
                    "explanation": "LRU is a stack algorithm, guaranteeing that the memory state for n frames is a subset of n+1 frames.",
                    "reference": "Operating Systems - Virtual Memory"
                },
                {
                    "question_id": 4,
                    "question": "In modern operating systems, what is a Translation Lookaside Buffer (TLB)?",
                    "options": ["A) Disk cache", "B) Fast hardware cache for virtual-to-physical address translations", "C) Process queue", "D) Kernel interrupt table"],
                    "correct_option": "B",
                    "explanation": "TLB is an associative hardware cache in the MMU storing recent page table translations.",
                    "reference": "Operating Systems - Memory Management"
                },
                {
                    "question_id": 5,
                    "question": "Which IPC mechanism provides unidirectional byte-stream communication between related processes?",
                    "options": ["A) Shared Memory", "B) Pipe", "C) Message Queue", "D) Semaphore"],
                    "correct_option": "B",
                    "explanation": "An anonymous pipe provides unidirectional FIFO byte streaming between parent and child processes.",
                    "reference": "Operating Systems - Inter-Process Communication"
                }
            ]

        selected = items[:count]
        return {
            "topic": topic.title(),
            "total_questions": len(selected),
            "questions": selected
        }

    def generate_study_plan(self, student_name: str, weak_subjects: List[str], days: int = 7) -> Dict[str, Any]:
        if not weak_subjects:
            weak_subjects = ["Database Management Systems", "Data Structures and Algorithms", "Operating Systems"]

        plan_days = []
        for d in range(1, days + 1):
            subject = weak_subjects[(d - 1) % len(weak_subjects)]
            matched_chunks = self.retrieve(subject, top_k=2)
            focus_chunk = matched_chunks[0] if matched_chunks else None

            plan_days.append({
                "day": d,
                "focus_subject": subject,
                "module": focus_chunk["chapter"] if focus_chunk else "Core Fundamentals",
                "recommended_section": focus_chunk["section"] if focus_chunk else "Key Concepts",
                "target_hours": 2.5,
                "tasks": [
                    f"Read {focus_chunk['document'] if focus_chunk else subject} documentation.",
                    f"Work through practice numericals and exam theory for {focus_chunk['section'] if focus_chunk else subject}.",
                    "Attempt 5 self-assessment quiz questions on the portal.",
                    "Log learning progress in your student dashboard."
                ]
            })

        return {
            "student_name": student_name,
            "target_days": days,
            "weak_subjects": weak_subjects,
            "daily_schedule": plan_days,
            "guidance_tip": "Consistent daily 2.5 hour practice focused directly on identified learning gaps yields an estimated 15-20% boost in assessment scores."
        }
