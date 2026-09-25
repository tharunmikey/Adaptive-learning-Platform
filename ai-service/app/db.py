import os
import json
import mysql.connector
from typing import Optional, List, Dict, Any

DB_HOST = os.getenv("DB_HOST", "localhost")
DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "tharun")
DB_NAME = os.getenv("DB_NAME", "adaptive_learning_platform")


def get_connection():
    try:
        return mysql.connector.connect(
            host=DB_HOST,
            user=DB_USER,
            password=DB_PASSWORD,
            database=DB_NAME,
            charset="utf8mb4"
        )
    except Exception as e:
        print(f"[MySQL] Connection error: {e}")
        return None


def log_rag_query(student_id: int, question: str, answer: str, retrieval_used: bool, sources: List[Dict[str, Any]], topic: Optional[str] = None, latency_ms: int = 120):
    conn = get_connection()
    if not conn:
        return None
    try:
        cur = conn.cursor()
        query = """
            INSERT INTO rag_queries (student_id, question, answer, retrieval_used, sources, topic, latency_ms)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """
        sources_json = json.dumps(sources)
        cur.execute(query, (student_id or 1, question, answer, retrieval_used, sources_json, topic or "General", latency_ms))
        conn.commit()
        last_id = cur.lastrowid
        cur.close()
        conn.close()
        return last_id
    except Exception as e:
        print(f"[MySQL] log_rag_query error: {e}")
        if conn:
            conn.close()
        return None


def save_quiz_result(student_id: int, topic: str, total_questions: int, correct_answers: int, score_percentage: float, details: Dict[str, Any]):
    conn = get_connection()
    if not conn:
        return None
    try:
        cur = conn.cursor()
        query = """
            INSERT INTO quiz_results (student_id, topic, total_questions, correct_answers, score_percentage, details)
            VALUES (%s, %s, %s, %s, %s, %s)
        """
        cur.execute(query, (student_id or 1, topic, total_questions, correct_answers, score_percentage, json.dumps(details)))
        conn.commit()
        last_id = cur.lastrowid
        cur.close()
        conn.close()
        return last_id
    except Exception as e:
        print(f"[MySQL] save_quiz_result error: {e}")
        if conn:
            conn.close()
        return None


def log_rag_document(title: str, file_name: str, file_path: str, file_size_bytes: int, subject: str, topic: str, total_pages: int, chunk_count: int, uploaded_by: str = "Faculty"):
    conn = get_connection()
    if not conn:
        return None
    try:
        cur = conn.cursor()
        query = """
            INSERT INTO rag_documents (title, file_name, file_path, file_size_bytes, subject, topic, total_pages, chunk_count, status, uploaded_by)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, 'INDEXED', %s)
        """
        cur.execute(query, (title, file_name, file_path, file_size_bytes, subject, topic, total_pages, chunk_count, uploaded_by))
        conn.commit()
        last_id = cur.lastrowid
        cur.close()
        conn.close()
        return last_id
    except Exception as e:
        print(f"[MySQL] log_rag_document error: {e}")
        if conn:
            conn.close()
        return None


def get_all_rag_documents() -> List[Dict[str, Any]]:
    conn = get_connection()
    if not conn:
        return []
    try:
        cur = conn.cursor(dictionary=True)
        cur.execute("SELECT * FROM rag_documents ORDER BY document_id DESC")
        rows = cur.fetchall()
        cur.close()
        conn.close()
        return rows
    except Exception as e:
        print(f"[MySQL] get_all_rag_documents error: {e}")
        if conn:
            conn.close()
        return []


def delete_rag_document(document_id: int) -> bool:
    conn = get_connection()
    if not conn:
        return False
    try:
        cur = conn.cursor()
        cur.execute("DELETE FROM rag_documents WHERE document_id = %s", (document_id,))
        conn.commit()
        cur.close()
        conn.close()
        return True
    except Exception as e:
        print(f"[MySQL] delete_rag_document error: {e}")
        if conn:
            conn.close()
        return False
