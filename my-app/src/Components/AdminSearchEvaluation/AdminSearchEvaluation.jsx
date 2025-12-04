import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BsSearch } from 'react-icons/bs';
import axios from 'axios';

function AdminSearchEvaluation() {
    const navigate = useNavigate();

    const [teacher, setTeacher] = useState('');
    const [teacherId, setTeacherId] = useState(null);
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState('');
    const [sections, setSections] = useState([]);
    const [selectedSection, setSelectedSection] = useState('');

    const goBack = () => {
        navigate('/AdminResults');
    };

    // ✅ Only fetch teacher ID & courses
    const filterTeacher = async () => {
        try {
            const response = await axios.get(`http://127.0.0.1:5000/teacher/name/${teacher}`);
            const id = response.data.teacher_no;
            setTeacherId(id);

            const courseRes = await axios.get(`http://127.0.0.1:5000/teacher/${id}/courses`);
            setCourses(courseRes.data.courses);
            setSections([]);  // clear any old sections

        } catch (error) {
            console.error('Error fetching teacher/courses:', error);
            alert('Teacher not found or server error');
        }
    };

    // ✅ Fetch sections only when course is selected & button clicked
    const handleSelectSection = async () => {
        try {
            const res = await axios.get(`http://127.0.0.1:5000/teacher/${teacherId}/sections/${selectedCourse}`);
            setSections(res.data.sections);
        } catch (error) {
            console.error('Error fetching sections:', error);
            alert('Sections not found');
        }
    };

   const handleApply = async () => {
    try {
        const response = await axios.get('http://127.0.0.1:5000/evaluation/count', {
            params: {
                teacher_id: teacherId,
                section: selectedSection,
            },
        });

        const studentCount = response.data.count;   

        navigate('/FilteredStudentsList', {
            state: {
                teacherId,
                course: selectedCourse,
                section: selectedSection,
                studentCount,
            },
        });
    } catch (error) {
        console.error('Error fetching student count:', error);
        alert('Failed to fetch student count');
    }
};


    const ResetALL = () => {
        setTeacher('');
        setTeacherId(null);
        setCourses([]);
        setSelectedCourse('');
        setSections([]);
        setSelectedSection('');
    };

    return (
        <div className="container px-3 py-3">
            <button className="btn btn-outline-primary mb-3" onClick={goBack}>← Back</button>
            <h2 className="text-center fw-bold mb-3">Evaluation Results</h2>
            <h5 className="fw-bold">🔽 FILTERS</h5>

            {/* 🔍 Teacher Search */}
            <div className="card p-3 shadow-sm mb-4">
                <label className="form-label fw-bold">Search Teacher</label>
                <div className="input-group mb-3">
                    <span className="input-group-text bg-white"><BsSearch /></span>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Teacher name"
                        value={teacher}
                        onChange={(e) => setTeacher(e.target.value)}
                    />
                    <button className="btn btn-primary" onClick={filterTeacher}>
                        Search Teacher
                    </button>
                </div>
            </div>

            {/* 📘 Course Filter */}
            {courses.length > 0 && (
                <div className="card p-3 shadow-sm mb-4">
                    <label className="form-label fw-bold">Select Course</label>
                    <div className="row">
                        {courses.map((course, index) => (
                            <div className="col-6" key={index}>
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="selectedCourse"
                                        id={`course-${course}`}
                                        value={course}
                                        checked={selectedCourse === course}
                                        onChange={(e) => setSelectedCourse(e.target.value)}
                                    />
                                    <label className="form-check-label" htmlFor={`course-${course}`}>
                                        {course}
                                    </label>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        className="btn btn-primary btn-lg w-100 mt-3"
                        onClick={handleSelectSection}
                        disabled={!selectedCourse}
                    >
                        Select Section
                    </button>
                </div>
            )}

            {/* 🏫 Section Filter */}
            {sections.length > 0 && (
                <div className="card p-3 shadow-sm mb-4">
                    <label className="form-label fw-bold">Select Section</label>
                    <div className="row">
                        {sections.map((section, index) => (
                            <div className="col-6" key={index}>
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="selectedSection"
                                        id={`section-${section}`}
                                        value={section}
                                        checked={selectedSection === section}
                                        onChange={(e) => setSelectedSection(e.target.value)}
                                    />
                                    <label className="form-check-label" htmlFor={`section-${section}`}>
                                        {section}
                                    </label>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="d-flex justify-content-between mt-3">
                        <button className="btn btn-primary w-50 me-2" onClick={handleApply} disabled={!selectedSection}>
                            Apply
                        </button>
                        <button className="btn btn-outline-primary w-50" onClick={ResetALL}>
                            Clear All
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminSearchEvaluation;
