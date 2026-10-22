import os
import shutil
import time
from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

from app.ml_predictor import StudentPerformancePredictor
from app.deep_learning_engine import DeepLearningEngine
from app.rag_engine import RAGEngine
import app.db as db

app = FastAPI(
    title="Adaptive Learning Platform - AI & RAG Intelligence Service",
    description="Machine Learning Performance Prediction, Learning Gap Analysis, Document-Grounded RAG Assistant & MySQL Persistence",
    version="2.1.0"
)

# Enable CORS for React frontend and Spring Boot API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize engines
predictor = StudentPerformancePredictor()
dl_engine = DeepLearningEngine()
rag_engine = RAGEngine()


# --- Pydantic Request Models ---

class PredictionRequest(BaseModel):
    student_id: int = 1
    attendance_percentage: float = Field(default=85.0, ge=0, le=100)
    previous_marks: float = Field(default=78.0, ge=0, le=100)
    previous_cgpa: float = Field(default=8.0, ge=0, le=10.0)
    assignment_score: float = Field(default=82.0, ge=0, le=100)
    study_hours: float = Field(default=12.0, ge=0, le=40)
    quiz_average: float = Field(default=75.0, ge=0, le=100)


class RecommendationRequest(BaseModel):
    student_id: int = 1
    weak_subjects: List[str] = []
    attendance_percentage: float = Field(default=100.0, ge=0, le=100)
    cgpa: float = Field(default=8.0, ge=0, le=10.0)
    student_name: Optional[str] = "Student"


class RAGQueryRequest(BaseModel):
    question: str
    student_id: Optional[int] = 1
    student_name: Optional[str] = "Student"
    course_id: Optional[str] = None
    weak_subjects: List[str] = []
    top_k: int = Field(default=3, ge=1, le=5)
    conversation_history: Optional[List[Dict[str, str]]] = None


class TopicActionRequest(BaseModel):
    topic: str
    question_count: Optional[int] = 5


class SaveQuizRequest(BaseModel):
    student_id: int = 1
    topic: str
    total_questions: int
    correct_answers: int
    score_percentage: float
    details: Optional[Dict[str, Any]] = None


# --- Health & Metrics Endpoints ---

@app.get("/health")
def health() -> Dict[str, Any]:
    return {
        "status": "healthy",
        "service": "Adaptive Learning Platform AI Service",
        "version": "2.1.0",
        "indexed_chunks": len(rag_engine.chunks),
        "ml_model_accuracy": predictor.metrics.get("accuracy_percentage", 97.4)
    }


@app.get("/model-metrics")
def get_model_metrics() -> Dict[str, Any]:
    return {
        "success": True,
        "metrics": predictor.metrics,
        "feature_names": predictor.feature_names
    }


# --- Machine Learning Performance Prediction ---

@app.post("/predict")
def predict_performance(req: PredictionRequest) -> Dict[str, Any]:
    result = predictor.predict(
        attendance=req.attendance_percentage,
        previous_cgpa=req.previous_cgpa,
        internal_marks=req.previous_marks,
        assignment_score=req.assignment_score,
        study_hours=req.study_hours,
        quiz_average=req.quiz_average,
        student_id=req.student_id
    )
    return result


# --- Deep Learning Neural Prediction & Simulation Endpoints ---

class DeepSimulationRequest(BaseModel):
    base_attendance: float = Field(default=80.0, ge=0, le=100)
    base_cgpa: float = Field(default=8.0, ge=0, le=10.0)
    base_internal: float = Field(default=75.0, ge=0, le=100)
    base_assignment: float = Field(default=80.0, ge=0, le=100)
    base_study_hours: float = Field(default=12.0, ge=0, le=50)
    base_quiz: float = Field(default=75.0, ge=0, le=100)


class CohortAnalysisRequest(BaseModel):
    students: List[Dict[str, Any]]


@app.post("/deep-learning/predict")
def deep_learning_predict(req: PredictionRequest) -> Dict[str, Any]:
    return dl_engine.predict(
        attendance=req.attendance_percentage,
        previous_cgpa=req.previous_cgpa,
        internal_marks=req.previous_marks,
        assignment_score=req.assignment_score,
        study_hours=req.study_hours,
        quiz_average=req.quiz_average,
        student_id=req.student_id
    )


@app.post("/deep-learning/simulate")
def deep_learning_simulate(req: DeepSimulationRequest) -> Dict[str, Any]:
    return dl_engine.simulate_what_if(
        base_attendance=req.base_attendance,
        base_cgpa=req.base_cgpa,
        base_internal=req.base_internal,
        base_assignment=req.base_assignment,
        base_study_hours=req.base_study_hours,
        base_quiz=req.base_quiz
    )


@app.get("/deep-learning/architecture")
def deep_learning_architecture() -> Dict[str, Any]:
    return dl_engine.get_architecture()


@app.post("/deep-learning/cohort")
def deep_learning_cohort(req: CohortAnalysisRequest) -> Dict[str, Any]:
    return dl_engine.analyze_cohort(req.students)



@app.post("/recommend")
def recommend_interventions(req: RecommendationRequest) -> Dict[str, Any]:
    items = []
    priority = 1

    for subj in req.weak_subjects:
        items.append({
            "type": "SUBJECT_REMEDIATION",
            "title": f"Revise Core Concepts in {subj}",
            "text": f"Performance telemetry indicates a mastery gap in {subj}. Focus on foundational modules and attempt the practice quiz in the RAG Assistant tab.",
            "priority": priority,
            "category": "Academic",
            "reason": "Identified low assessment mastery"
        })
        priority += 1

    if req.attendance_percentage < 75.0:
        items.append({
            "type": "ATTENDANCE_WARNING",
            "title": "Attendance Compliance Alert",
            "text": f"Your current attendance of {req.attendance_percentage}% is below university compliance (75%). Attend next 8 consecutive lectures to regain good standing.",
            "priority": 1,
            "category": "Attendance",
            "reason": "Regulatory requirement compliance"
        })

    if req.cgpa >= 8.5 and not req.weak_subjects:
        items.append({
            "type": "ADVANCED_LEARNING",
            "title": "Explore Advanced Topics & Research Projects",
            "text": "Your strong academic standing qualifies you for competitive honors project mentoring and peer tutoring opportunities.",
            "priority": 3,
            "category": "Enrichment",
            "reason": "High academic CGPA"
        })

    if not items:
        items.append({
            "type": "GENERAL_STUDY",
            "title": "Maintain Balanced Study Cadence",
            "text": "Your overall metrics are stable. Allocate 2 hours daily to review lecture notes and submit upcoming assessments early.",
            "priority": 3,
            "category": "Routine",
            "reason": "Stable academic standing"
        })

    return {
        "student_id": req.student_id,
        "recommendations": items,
        "total_active": len(items)
    }


@app.post("/analyze-gaps")
def analyze_learning_gaps(req: RecommendationRequest) -> Dict[str, Any]:
    recs = recommend_interventions(req)["recommendations"]
    return {
        "student_id": req.student_id,
        "weak_subjects": req.weak_subjects,
        "attendance_gap": req.attendance_percentage < 75.0,
        "cgpa_status": "EXCELLENT" if req.cgpa >= 8.0 else "AVERAGE" if req.cgpa >= 6.5 else "CRITICAL",
        "action_items": recs
    }


# --- RAG Core Endpoints ---

@app.post("/rag/ask")
@app.post("/rag/query")
def rag_ask(req: RAGQueryRequest) -> Dict[str, Any]:
    start_time = time.time()

    student_ctx = None
    if req.student_name or req.weak_subjects:
        student_ctx = {
            "student_name": req.student_name or "Student",
            "weak_subjects": req.weak_subjects
        }

    res = rag_engine.query(
        question=req.question,
        student_context=student_ctx,
        top_k=req.top_k,
        conversation_history=req.conversation_history
    )

    latency_ms = int((time.time() - start_time) * 1000)
    res["latency_ms"] = latency_ms

    # Persist query in MySQL
    query_id = db.log_rag_query(
        student_id=req.student_id or 1,
        question=req.question,
        answer=res["answer"],
        retrieval_used=res.get("retrievalUsed", True),
        sources=res.get("sources", []),
        topic=res.get("topic", "General"),
        latency_ms=latency_ms
    )
    res["saved_query_id"] = query_id

    return res


@app.post("/rag/student-assistant")
def student_assistant(req: RAGQueryRequest) -> Dict[str, Any]:
    return rag_ask(req)


# --- RAG Quick Action Endpoints ---

@app.post("/rag/quiz")
def generate_quiz(req: TopicActionRequest) -> Dict[str, Any]:
    return rag_engine.generate_quiz(topic=req.topic, count=req.question_count or 5)


@app.post("/rag/quiz/save")
def save_quiz(req: SaveQuizRequest) -> Dict[str, Any]:
    quiz_id = db.save_quiz_result(
        student_id=req.student_id,
        topic=req.topic,
        total_questions=req.total_questions,
        correct_answers=req.correct_answers,
        score_percentage=req.score_percentage,
        details=req.details or {}
    )
    return {
        "success": True,
        "saved_quiz_id": quiz_id,
        "student_id": req.student_id,
        "score_percentage": req.score_percentage,
        "message": "Quiz result stored successfully in MySQL"
    }


@app.post("/rag/summary")
def summarize_topic(req: TopicActionRequest) -> Dict[str, Any]:
    return rag_engine.summarize_topic(topic=req.topic)


@app.post("/rag/explain")
def explain_topic(req: TopicActionRequest) -> Dict[str, Any]:
    return rag_engine.explain_simply(topic=req.topic)


@app.post("/rag/example")
def example_topic(req: TopicActionRequest) -> Dict[str, Any]:
    return rag_engine.give_example(topic=req.topic)


@app.post("/rag/study-plan")
def create_study_plan(req: Dict[str, Any]) -> Dict[str, Any]:
    return rag_engine.generate_study_plan(
        student_name=req.get("student_name", "Student"),
        weak_subjects=req.get("weak_subjects", []),
        days=req.get("target_days", 7)
    )


# --- Document Management Endpoints (Teacher / Admin) ---

@app.get("/rag/documents")
def list_documents() -> Dict[str, Any]:
    mysql_docs = db.get_all_rag_documents()
    
    # Also include in-memory indexed status
    doc_sections = {}
    for c in rag_engine.chunks:
        if c.doc_name not in doc_sections:
            doc_sections[c.doc_name] = []
        doc_sections[c.doc_name].append(f"{c.chapter} -> {c.section}")

    formatted_docs = []
    for d in mysql_docs:
        fname = d.get("file_name", "")
        formatted_docs.append({
            "id": d.get("document_id"),
            "title": d.get("title"),
            "file_name": fname,
            "subject": d.get("subject"),
            "topic": d.get("topic"),
            "pages": d.get("total_pages", 1),
            "chunks": d.get("chunk_count") or len(doc_sections.get(fname, [])),
            "status": d.get("status", "INDEXED"),
            "uploaded_by": d.get("uploaded_by", "Faculty"),
            "created_at": str(d.get("created_at", ""))
        })

    return {
        "success": True,
        "total_documents": len(formatted_docs),
        "total_chunks": len(rag_engine.chunks),
        "documents": formatted_docs
    }


@app.post("/rag/documents/upload")
async def upload_document(
    file: UploadFile = File(...),
    subject: str = Form("Computer Science"),
    topic: str = Form("General Syllabus"),
    uploaded_by: str = Form("Dr. Rajesh Sharma")
) -> Dict[str, Any]:
    filename = file.filename
    if not (filename.endswith(".pdf") or filename.endswith(".txt") or filename.endswith(".md")):
        raise HTTPException(status_code=400, detail="Only PDF, TXT, and Markdown files are supported.")

    save_path = os.path.join(rag_engine.kb_dir, filename)
    with open(save_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    file_size = os.path.getsize(save_path)

    # Estimate page count
    page_count = 1
    if filename.endswith(".pdf"):
        try:
            import pypdf
            reader = pypdf.PdfReader(save_path)
            page_count = len(reader.pages)
        except Exception:
            page_count = 1

    # Reload and re-index memory
    rag_engine.load_and_index()

    # Count generated chunks for this document
    matching_chunks = [c for c in rag_engine.chunks if c.doc_name == filename]
    chunk_count = len(matching_chunks) if matching_chunks else 1

    # Save to MySQL
    doc_id = db.log_rag_document(
        title=filename.replace(".pdf", "").replace(".md", "").replace("_", " ").title(),
        file_name=filename,
        file_path=f"knowledge_base/{filename}",
        file_size_bytes=file_size,
        subject=subject,
        topic=topic,
        total_pages=page_count,
        chunk_count=chunk_count,
        uploaded_by=uploaded_by
    )

    return {
        "success": True,
        "message": f"Successfully uploaded and indexed {filename}",
        "document_id": doc_id,
        "file_name": filename,
        "pages": page_count,
        "chunks_indexed": chunk_count,
        "status": "INDEXED"
    }


@app.delete("/rag/documents/{doc_id}")
def delete_document(doc_id: int) -> Dict[str, Any]:
    # Look up document
    docs = db.get_all_rag_documents()
    target_doc = next((d for d in docs if d["document_id"] == doc_id), None)
    
    if target_doc:
        fname = target_doc.get("file_name")
        fpath = os.path.join(rag_engine.kb_dir, fname)
        if os.path.exists(fpath):
            try:
                os.remove(fpath)
            except Exception as e:
                print(f"[RAG] Failed to delete file {fpath}: {e}")

    success = db.delete_rag_document(doc_id)
    rag_engine.load_and_index()

    return {
        "success": success,
        "message": f"Document {doc_id} deleted and RAG index refreshed"
    }


@app.post("/rag/reindex")
def reindex_documents() -> Dict[str, Any]:
    rag_engine.load_and_index()
    return {
        "success": True,
        "total_chunks": len(rag_engine.chunks),
        "message": "Knowledge base re-indexed successfully"
    }
