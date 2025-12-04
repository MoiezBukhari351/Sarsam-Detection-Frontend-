
// --- EvaluationScreen.js ---

import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import CommentBox from "../CommentBox/CommentBox";
import 'bootstrap/dist/css/bootstrap.min.css';

function EvaluationScreen() {
  const navigate = useNavigate();
  const aridNo = localStorage.getItem('arid_no');
  const storedTeacherNo = localStorage.getItem('teacher_no');
  const storedCourseNo = localStorage.getItem('teacher_subject');
  const session = localStorage.getItem('session');
  const section = localStorage.getItem('section');
  const teacher_name = localStorage.getItem('teacher_name') || "Dr. Mohsin";
  const teacher_subject = localStorage.getItem('teacher_subject') || "Programming Fundamentals";

  const [punctualityScore, setPunctualityScore] = useState(null);
  const [knowledgeScore, setKnowledgeScore] = useState(null);
  const [communicationScore, setCommunicationScore] = useState(null);
  const [personalityScore, setPersonalityScore] = useState(null);
  const [comment, setComment] = useState("");

  const handleSubmit = async () => {
    if (!session || !section) {
      alert("Session or section is missing in localStorage");
      return;
    }

    if (!comment.trim()) {
      alert("Please enter a comment before submitting.");
      return;
    }

    const payload = {
      arid_no: aridNo,
      teacher_no: storedTeacherNo,
      course_no: storedCourseNo,
      session: session,
      section: section,
      comment: comment,
      punctuality_score: punctualityScore,
      knowledge_score: knowledgeScore,
      communication_score: communicationScore,
      personality_score: personalityScore
    };

    try {
      console.log("🟡 Payload check before submission:");
Object.entries(payload).forEach(([key, value]) => {
  if (value === null || value === "" || value === undefined) {
    console.warn(`⚠️ ${key} is empty or missing:`, value);
  } else {
    console.log(`✅ ${key}:`, value);
  }
});
      const response = await axios.post('http://localhost:5000/evaluation/submit', payload);
      console.log("✅ Evaluation submitted successfully:", response.data);
      alert("Evaluation submitted successfully!");
      navigate("/EvaluationSubmission");

      
    } catch (error) {
      console.error("❌ Failed to submit evaluation:", error.response?.data || error.message);
      alert("Failed to submit evaluation. Please try again.");
    }
  };

  const ratingOptions = [
    { label: "Worst", value: 1 },
    { label: "Good", value: 2 },
    { label: "Better", value: 3 },
    { label: "Best", value: 4 },
    { label: "Excellent", value: 5 },
  ];

  const renderRadioGroup = (name, selectedValue, setValue) => (
    <div className="mb-3">
      {ratingOptions.map(({ label, value }) => (
        <div key={value} className="form-check form-check-inline">
          <input
            className="form-check-input"
            type="radio"
            name={name}
            value={value}
            checked={selectedValue === value}
            onChange={() => setValue(value)}
          />
          <label className="form-check-label">{label}</label>
        </div>
      ))}
    </div>
  );

  return (
    <div className="container my-5">
      <div className="row justify-content-center mb-4">
        <div className="col-12 col-md-10 col-lg-8">
          <div className="bg-primary text-white text-center py-3 rounded shadow">
            <h4 className="mb-0">{teacher_name}</h4>
            <small>{teacher_subject}</small>
          </div>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8 bg-white p-4 shadow rounded">
          <h2 className="mb-4 text-center text-primary">Teaching Evaluation Form</h2>

          <div className="mb-3">
            <label className="form-label fw-bold">
              1. Is the teacher punctual in arriving to class, ending on time, and completing the syllabus as scheduled?
            </label>
            {renderRadioGroup("punctuality", punctualityScore, setPunctualityScore)}
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              2. Does the teacher have a strong command of the subject and effectively convey concepts and skills?
            </label>
            {renderRadioGroup("knowledge", knowledgeScore, setKnowledgeScore)}
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              3. Does the teacher encourage student questions and communicate effectively with the class?
            </label>
            {renderRadioGroup("communication", communicationScore, setCommunicationScore)}
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              4. Is the teacher well-groomed and polite in behavior towards students?
            </label>
            {renderRadioGroup("personality", personalityScore, setPersonalityScore)}
          </div>

          <CommentBox value={comment} onCommentChange={setComment} />


          <div className="text-center mt-4">
            <button className="btn btn-primary px-5 btn-lg" onClick={handleSubmit}>
              Submit Evaluation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EvaluationScreen;
