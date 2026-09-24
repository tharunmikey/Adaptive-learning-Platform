from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

from app.ml_predictor import StudentPerformancePredictor
from app.rag_engine import RAGEngine

app = FastAPI(
    title="Adaptive Learning Platform - AI & RAG Intelligence Service",
    description="Machine Learning Performance Prediction, Learning Gap Analysis, and Document-Grounded RAG Assistant",
    version="2.0.0"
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
rag_engine = RAGEngine()


# --- Pydantic Request Models ---

class PredictionRequest(BaseModel):
    student_id: int = 1
    attendance_percentage: float = Field(default=85.0, ge=0, le=100)
    previous_marks: float = Field(default=78.0, ge=0, le=100)  # acts as internal marks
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
    student_id: Optional[int] = None
    student_name: Optional[str] = None
    course_id: Optional[str] = None
    weak_subjects: List[str] = []
    top_k: int = Field(default=3, ge=1, le=5)


class TeacherAssistantRequest(BaseModel):
    topic: str
    task_type: str = Field(default="quiz", description="quiz, study_guide, or syllabus_summary")
    question_count: int = Field(default=3, ge=1, le=10)


class StudyPlanRequest(BaseModel):
    student_name: str = "Student"
    weak_subjects: List[str] = []
    target_days: int = Field(default=7, ge=3, le=30)


# --- Endpoints ---

@app.get("/health")
def health() -> Dict[str, Any]:
    return {
        "status": "healthy",
        "service": "Adaptive Learning Platform AI Service",
        "version": "2.0.0",
        "indexed_chunks": len(rag_engine.chunks),
        "ml_model_accuracy": predictor.metrics.get("accuracy_percentage", 96.5)
    }


@app.get("/model-metrics")
def get_model_metrics() -> Dict[str, Any]:
    return {
        "success": True,
        "metrics": predictor.metrics,
        "feature_names": predictor.feature_names
    }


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


@app.post("/recommend")
def recommend_interventions(req: RecommendationRequest) -> Dict[str, Any]:
    items = []
    priority = 1

    # Learning gap remediation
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

    # Attendance alert
    if req.attendance_percentage < 75.0:
        items.append({
            "type": "ATTENDANCE_WARNING",
            "title": "Attendance Compliance Alert",
            "text": f"Your current attendance of {req.attendance_percentage}% is below university compliance (75%). Attend next 8 consecutive lectures to regain good standing.",
            "priority": 1,
            "category": "Attendance",
            "reason": "Regulatory requirement compliance"
        })

    # High performer enrichment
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


# --- RAG Endpoints ---

@app.post("/rag/query")
def rag_query(req: RAGQueryRequest) -> Dict[str, Any]:
    student_ctx = None
    if req.student_name or req.weak_subjects:
        student_ctx = {
            "student_name": req.student_name or "Student",
            "weak_subjects": req.weak_subjects
        }
    return rag_engine.query(
        question=req.question,
        student_context=student_ctx,
        top_k=req.top_k
    )


@app.post("/rag/student-assistant")
def student_assistant(req: RAGQueryRequest) -> Dict[str, Any]:
    return rag_query(req)


@app.post("/rag/teacher-assistant")
def teacher_assistant(req: TeacherAssistantRequest) -> Dict[str, Any]:
    if req.task_type == "quiz":
        return rag_engine.generate_quiz(topic=req.topic, count=req.question_count)
    else:
        # Generate study guide
        chunks = rag_engine.retrieve(req.topic, top_k=3)
        return {
            "topic": req.topic,
            "study_guide": f"Structured Teaching Outline for {req.topic}",
            "key_modules": [c["section"] for c in chunks],
            "teaching_materials": chunks
        }


@app.post("/rag/study-plan")
def create_study_plan(req: StudyPlanRequest) -> Dict[str, Any]:
    return rag_engine.generate_study_plan(
        student_name=req.student_name,
        weak_subjects=req.weak_subjects,
        days=req.target_days
    )


@app.get("/rag/documents")
def list_rag_documents() -> Dict[str, Any]:
    docs = {}
    for c in rag_engine.chunks:
        if c.doc_name not in docs:
            docs[c.doc_name] = {
                "course_code": c.course_code,
                "sections": []
            }
        docs[c.doc_name]["sections"].append(f"{c.chapter} -> {c.section}")

    return {
        "total_chunks": len(rag_engine.chunks),
        "documents": [
            {"title": k, "course_code": v["course_code"], "sections": v["sections"]}
            for k, v in docs.items()
        ]
    }
