# AI/ML Service - Python FastAPI

## Overview

Python FastAPI microservice for machine learning predictions and personalized recommendations in the Adaptive Learning Platform.

## Status

**Phase**: Phase 4 (TODO) ⏳

## Structure

```
ai-service/
├── app/
│   ├── main.py              # FastAPI app
│   ├── models/
│   │   ├── performance_model.py
│   │   └── recommendation_engine.py
│   ├── routes/
│   │   ├── predict.py       # Prediction endpoints
│   │   └── recommend.py     # Recommendation endpoints
│   └── utils/
│       ├── data_processor.py
│       └── feature_engineering.py
├── requirements.txt         # Dependencies
├── .env                     # Environment variables
└── README.md
```

## Technology Stack

- **Python**: 3.8+
- **FastAPI**: Web framework
- **Scikit-learn**: ML algorithms
- **TensorFlow/Keras**: Deep learning (optional)
- **Pandas**: Data manipulation
- **NumPy**: Numerical computing

## Getting Started

### Prerequisites

- Python 3.8 or higher
- pip package manager
- MySQL database (for data access)
- Backend API running (localhost:8080)

### Installation

1. Navigate to ai-service folder
2. Create virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run service:
   ```bash
   python -m uvicorn app.main:app --reload
   ```
5. Service available at: `http://localhost:8000`
6. API docs at: `http://localhost:8000/docs`

## Phase 4 Tasks

- [ ] Create FastAPI application
- [ ] Implement data loading from MySQL
- [ ] Feature engineering pipeline
- [ ] Develop performance prediction model
- [ ] Create recommendation engine
- [ ] Implement learning gap detection
- [ ] API endpoints for predictions
- [ ] Model validation and testing
- [ ] API documentation
- [ ] Performance optimization

## Core Models

### 1. Performance Prediction Model

**Input Features**:
- Attendance percentage
- Previous marks
- Assignment scores
- Quiz scores
- Study hours
- Learning activity count
- Previous semester CGPA

**Output**:
- Predicted score
- Predicted grade
- Confidence score
- Risk level (LOW, MEDIUM, HIGH)

**Algorithm**: Random Forest or Gradient Boosting

### 2. Recommendation Engine

**Input**:
- Student performance data
- Learning gaps
- Weak subjects
- Current progress

**Output**:
- Prioritized recommendations
- Resource URLs
- Learning paths

**Algorithm**: Collaborative filtering + Content-based

### 3. Learning Gap Detection

**Identifies**:
- Weak subject areas
- Missing concepts
- Improvement areas

**Uses**: Performance analysis + Assessment results

## API Endpoints

### Predictions
```
POST /predict
Request: { student_id, course_id, model_version }
Response: { predicted_score, predicted_grade, risk_level, confidence }
```

### Recommendations
```
POST /recommend
Request: { student_id, course_id }
Response: [ { type, text, priority, resource_url, reason } ]
```

### Learning Gaps
```
POST /analyze-gaps
Request: { student_id }
Response: { weak_subjects, missing_concepts, recommendations }
```

## Model Training

```bash
python app/models/train_model.py
```

Models stored in `models/` directory:
- `performance_model.pkl`
- `recommendation_model.pkl`

## Configuration

Create `.env` file:
```
DATABASE_URL=mysql://root:password@localhost:3306/adaptive_learning_platform
JWT_SECRET=your_jwt_secret
MODEL_PATH=./models/
LOG_LEVEL=INFO
```

## Testing

```bash
python -m pytest tests/
python -m pytest --cov=app tests/
```

## Dependencies

Key packages in requirements.txt:
- fastapi
- uvicorn
- scikit-learn
- pandas
- numpy
- tensorflow (optional)
- pymysql
- pydantic
- python-dotenv
- pytest

## Performance Optimization

- Model caching
- Request batching
- Async processing
- Connection pooling

## Next Steps

1. Setup FastAPI project
2. Implement data loading
3. Feature engineering
4. Model development and training
5. API implementation
6. Testing and validation
7. Integration with backend

**Estimated Duration**: Phase 4 (1 week)
