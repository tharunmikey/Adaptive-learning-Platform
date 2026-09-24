from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    res = client.get("/health")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "healthy"
    assert data["indexed_chunks"] > 0


def test_model_metrics():
    res = client.get("/model-metrics")
    assert res.status_code == 200
    data = res.json()
    assert data["success"] is True
    assert "r2_score" in data["metrics"]
    assert "accuracy_percentage" in data["metrics"]


def test_predict_performance():
    payload = {
        "student_id": 7,
        "attendance_percentage": 92.0,
        "previous_marks": 85.0,
        "previous_cgpa": 9.1,
        "assignment_score": 88.0,
        "study_hours": 15.0,
        "quiz_average": 82.0
    }
    res = client.post("/predict", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert data["student_id"] == 7
    assert "predicted_score" in data
    assert data["predicted_grade"] in ["A+", "A", "B", "C", "D", "F"]
    assert data["risk_level"] in ["LOW", "MEDIUM", "HIGH"]
    assert len(data["feature_contributions"]) == 6


def test_recommend_and_gaps():
    payload = {
        "student_id": 7,
        "weak_subjects": ["Operating Systems"],
        "attendance_percentage": 68.0,
        "cgpa": 6.8,
        "student_name": "Aarav Kumar"
    }
    res = client.post("/recommend", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert data["total_active"] >= 2

    gap_res = client.post("/analyze-gaps", json=payload)
    assert gap_res.status_code == 200
    gap_data = gap_res.json()
    assert gap_data["attendance_gap"] is True


def test_rag_query():
    query_payload = {
        "question": "What is the difference between 3NF and BCNF in database normalization?",
        "student_id": 7,
        "student_name": "Aarav Kumar",
        "weak_subjects": ["Database Management Systems"]
    }
    res = client.post("/rag/query", json=query_payload)
    assert res.status_code == 200
    data = res.json()
    assert len(data["sources"]) > 0
    assert "BCNF" in data["answer"] or "Normal Form" in data["answer"]
    assert len(data["follow_up_questions"]) > 0


def test_rag_teacher_quiz():
    payload = {
        "topic": "Binary Search Tree and AVL Trees",
        "task_type": "quiz",
        "question_count": 3
    }
    res = client.post("/rag/teacher-assistant", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert data["total_questions"] == 3
    assert len(data["questions"]) == 3


def test_rag_study_plan():
    payload = {
        "student_name": "Aarav Kumar",
        "weak_subjects": ["Operating Systems", "Data Structures"],
        "target_days": 5
    }
    res = client.post("/rag/study-plan", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert len(data["daily_schedule"]) == 5
