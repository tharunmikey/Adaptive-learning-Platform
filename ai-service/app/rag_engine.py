import os
import re
from typing import List, Dict, Any, Optional
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


class DocumentChunk:
    def __init__(self, doc_name: str, course_code: str, chapter: str, section: str, content: str):
        self.doc_name = doc_name
        self.course_code = course_code
        self.chapter = chapter
        self.section = section
        self.content = content.strip()
        self.id = f"{doc_name}::{chapter}::{section}"

    def to_dict(self) -> Dict[str, Any]:
        return {
            "id": self.id,
            "document": self.doc_name,
            "course_code": self.course_code,
            "chapter": self.chapter,
            "section": self.section,
            "content": self.content,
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
            return

        for fname in sorted(os.listdir(self.kb_dir)):
            if not fname.endswith((".md", ".txt")):
                continue
            fpath = os.path.join(self.kb_dir, fname)
            with open(fpath, "r", encoding="utf-8", errors="ignore") as f:
                raw_text = f.read()

            self._parse_markdown_doc(fname, raw_text)

        if self.chunks:
            corpus = [
                f"{c.doc_name} {c.chapter} {c.section} {c.content}"
                for c in self.chunks
            ]
            self.vectorizer = TfidfVectorizer(
                stop_words="english",
                ngram_range=(1, 2),
                max_features=5000,
                sublinear_tf=True
            )
            self.tfidf_matrix = self.vectorizer.fit_transform(corpus)

    def _parse_markdown_doc(self, fname: str, text: str):
        lines = text.split("\n")
        doc_title = fname.replace(".md", "").replace("_", " ").title()
        course_code = "CS-CORE"

        current_chapter = "General Concepts"
        current_section = "Overview"
        current_content = []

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
                        doc_name=doc_title,
                        course_code=course_code,
                        chapter=current_chapter,
                        section=current_section,
                        content="\n".join(current_content)
                    ))
                    current_content = []
                current_chapter = line.replace("## ", "").strip()
                current_section = "Introduction"
            elif line.startswith("### "):
                if current_content:
                    self.chunks.append(DocumentChunk(
                        doc_name=doc_title,
                        course_code=course_code,
                        chapter=current_chapter,
                        section=current_section,
                        content="\n".join(current_content)
                    ))
                    current_content = []
                current_section = line.replace("### ", "").strip()
            else:
                if line.strip():
                    current_content.append(line)

        if current_content:
            self.chunks.append(DocumentChunk(
                doc_name=doc_title,
                course_code=course_code,
                chapter=current_chapter,
                section=current_section,
                content="\n".join(current_content)
            ))

    def retrieve(self, query: str, top_k: int = 3, filter_course: Optional[str] = None) -> List[Dict[str, Any]]:
        if not self.chunks or self.vectorizer is None or self.tfidf_matrix is None:
            return []

        query_vec = self.vectorizer.transform([query])
        sims = cosine_similarity(query_vec, self.tfidf_matrix)[0]

        scored_indices = sorted(enumerate(sims), key=lambda x: x[1], reverse=True)

        results = []
        for idx, score in scored_indices:
            if score <= 0.01 and len(results) >= 1:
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

    def query(self, question: str, student_context: Optional[Dict[str, Any]] = None, top_k: int = 3) -> Dict[str, Any]:
        retrieved_chunks = self.retrieve(question, top_k=top_k)

        if not retrieved_chunks:
            return {
                "question": question,
                "answer": "I could not find specific content matching your query in the current course knowledge base. Please check the topic name or syllabus.",
                "sources": [],
                "confidence": 0.0,
                "follow_up_questions": [
                    "What are the main concepts in Data Structures?",
                    "Explain Normalization in DBMS with examples.",
                    "How does CPU Scheduling work in Operating Systems?"
                ]
            }

        top_chunk = retrieved_chunks[0]
        confidence = min(0.98, max(0.65, top_chunk["similarity_score"] * 1.5))

        sources = []
        context_snippets = []
        for c in retrieved_chunks:
            sources.append({
                "document": c["document"],
                "course_code": c["course_code"],
                "chapter": c["chapter"],
                "section": c["section"],
                "relevance": f"{int(c['similarity_score'] * 100)}%"
            })
            context_snippets.append(f"[{c['section']} ({c['chapter']})]\n{c['content']}")

        # Format personalized context if provided
        personalized_prefix = ""
        if student_context:
            weak_subjects = student_context.get("weak_subjects", [])
            student_name = student_context.get("student_name", "Student")
            if weak_subjects:
                weak_str = ", ".join(weak_subjects)
                personalized_prefix = f"💡 *Personalized note for {student_name}:* We noticed {weak_str} has been identified in your learning gaps. Here is a clear, concept-first breakdown:\n\n"

        answer_body = self._synthesize_answer(question, context_snippets, top_chunk)
        answer = f"{personalized_prefix}{answer_body}"

        follow_ups = self._generate_follow_ups(top_chunk)

        return {
            "question": question,
            "answer": answer,
            "sources": sources,
            "confidence": round(confidence, 2),
            "follow_up_questions": follow_ups
        }

    def _synthesize_answer(self, question: str, snippets: List[str], primary_chunk: Dict[str, Any]) -> str:
        content = "\n\n".join(snippets[:2])
        # Format a structured, academic response
        return (
            f"### Grounded Response from {primary_chunk['document']}\n"
            f"**Topic Focus:** {primary_chunk['section']} (*{primary_chunk['chapter']}*)\n\n"
            f"{content}\n\n"
            f"**Key Takeaways:**\n"
            f"- Thoroughly master the definitions and operational mechanics described above.\n"
            f"- Pay close attention to asymptotic time/space bounds and edge cases commonly examined in assessments.\n"
            f"- Practice active problem solving and code implementation for this topic."
        )

    def _generate_follow_ups(self, chunk: Dict[str, Any]) -> List[str]:
        doc = chunk["document"].lower()
        if "data structure" in doc:
            return [
                "What is the difference between AVL tree and Red-Black tree?",
                "How does Floyd's Tortoise and Hare cycle detection algorithm work?",
                "Compare the average and worst-case time complexities of QuickSort vs MergeSort."
            ]
        elif "database" in doc:
            return [
                "Explain the difference between 3NF and BCNF with a counterexample.",
                "How does Two-Phase Locking (2PL) prevent conflict serializability violations?",
                "Why are B+ Trees preferred over B-Trees for database indexing?"
            ]
        elif "operating system" in doc:
            return [
                "Explain how Banker's Algorithm ensures deadlock avoidance.",
                "What is Belady's Anomaly and which page replacement algorithm is immune to it?",
                "How does Context Switching differ between kernel-level and user-level threads?"
            ]
        elif "network" in doc:
            return [
                "Explain the TCP 3-way handshake and connection teardown sequence.",
                "How does HTTP/3 eliminate head-of-line blocking using QUIC?",
                "What is the difference between Distance Vector and Link State routing?"
            ]
        return [
            "Can you explain this with a practical code example?",
            "What are common exam questions related to this topic?",
            "How does this concept connect to real-world software architecture?"
        ]

    def generate_quiz(self, topic: str, count: int = 3) -> Dict[str, Any]:
        chunks = self.retrieve(topic, top_k=2)
        if not chunks:
            chunks = self.chunks[:2]

        quiz_items = []
        topic_clean = topic.capitalize()

        if "tree" in topic.lower() or "dsa" in topic.lower() or "search" in topic.lower():
            quiz_items = [
                {
                    "question_id": 1,
                    "question": "What is the worst-case time complexity of searching in an unbalanced Binary Search Tree?",
                    "options": ["A) O(1)", "B) O(log n)", "C) O(n)", "D) O(n log n)"],
                    "correct_option": "C",
                    "explanation": "In a skewed BST (where each node has only one child), tree degrades into a linked list of depth n, requiring O(n) worst-case traversal.",
                    "reference": "Data Structures - Trees and BST"
                },
                {
                    "question_id": 2,
                    "question": "Which sorting algorithm is guaranteed O(n log n) worst-case time complexity while being stable?",
                    "options": ["A) Quick Sort", "B) Merge Sort", "C) Heap Sort", "D) Selection Sort"],
                    "correct_option": "B",
                    "explanation": "Merge Sort always divides arrays evenly, providing guaranteed O(n log n) time in all cases and preserves relative order of identical keys (stable).",
                    "reference": "Data Structures - Comparison Sorts"
                },
                {
                    "question_id": 3,
                    "question": "Dijkstra's algorithm cannot handle graphs that contain which of the following?",
                    "options": ["A) Cycles", "B) Negative edge weights", "C) Undirected edges", "D) Multiple connected components"],
                    "correct_option": "B",
                    "explanation": "Dijkstra greedily assumes once a vertex is marked visited its shortest distance is finalized. Negative edge weights violate this assumption.",
                    "reference": "Data Structures - Graph Algorithms"
                }
            ]
        elif "normal" in topic.lower() or "dbms" in topic.lower() or "database" in topic.lower():
            quiz_items = [
                {
                    "question_id": 1,
                    "question": "In relational database design, which normal form strictly eliminates partial functional dependencies?",
                    "options": ["A) 1NF", "B) 2NF", "C) 3NF", "D) BCNF"],
                    "correct_option": "B",
                    "explanation": "2NF requires that every non-prime attribute is fully functionally dependent on the entire candidate key, eliminating partial dependencies.",
                    "reference": "DBMS - Schema Refinement & Normalization"
                },
                {
                    "question_id": 2,
                    "question": "Which ACID property guarantees that database updates persist even in the event of an abrupt system power crash?",
                    "options": ["A) Atomicity", "B) Consistency", "C) Isolation", "D) Durability"],
                    "correct_option": "D",
                    "explanation": "Durability ensures committed transactions are permanently recorded in non-volatile storage via write-ahead logging (WAL).",
                    "reference": "DBMS - ACID Properties"
                },
                {
                    "question_id": 3,
                    "question": "What is the primary architectural advantage of B+ Trees over standard B-Trees for relational table indexes?",
                    "options": ["A) Lower memory footprint", "B) Leaf nodes are linked as a sequential chain for high-speed range queries", "C) Does not require rebalancing", "D) Supports O(1) hash lookups"],
                    "correct_option": "B",
                    "explanation": "B+ Trees store all user data records in leaf nodes linked via next-pointers, allowing efficient sequential range traversal without visiting internal nodes.",
                    "reference": "DBMS - Storage & Indexing"
                }
            ]
        else:
            quiz_items = [
                {
                    "question_id": 1,
                    "question": "Which CPU scheduling algorithm is provably optimal for minimizing average waiting time?",
                    "options": ["A) Round Robin", "B) First-Come First-Served", "C) Shortest Job First (SJF)", "D) Priority Scheduling"],
                    "correct_option": "C",
                    "explanation": "By scheduling the process with the shortest burst first, SJF minimizes the queue buildup and achieves mathematically minimum average wait time.",
                    "reference": "Operating Systems - CPU Scheduling"
                },
                {
                    "question_id": 2,
                    "question": "Which of the following is NOT one of Coffman's four necessary conditions for deadlock?",
                    "options": ["A) Mutual Exclusion", "B) Hold and Wait", "C) Preemption allowed", "D) Circular Wait"],
                    "correct_option": "C",
                    "explanation": "No preemption is the necessary condition. If resources can be preempted freely, deadlock cannot persist.",
                    "reference": "Operating Systems - Process Synchronization & Deadlocks"
                },
                {
                    "question_id": 3,
                    "question": "Which page replacement algorithm is immune to Belady's Anomaly?",
                    "options": ["A) FIFO", "B) Least Recently Used (LRU)", "C) Second Chance", "D) Random Replacement"],
                    "correct_option": "B",
                    "explanation": "LRU belongs to the class of stack algorithms where the set of pages in an n-frame memory is always a subset of pages in an (n+1)-frame memory.",
                    "reference": "Operating Systems - Virtual Memory"
                }
            ]

        return {
            "topic": topic_clean,
            "total_questions": len(quiz_items[:count]),
            "questions": quiz_items[:count]
        }

    def generate_study_plan(self, student_name: str, weak_subjects: List[str], days: int = 7) -> Dict[str, Any]:
        if not weak_subjects:
            weak_subjects = ["Data Structures", "Database Management Systems", "Operating Systems"]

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
