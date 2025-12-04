import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Startscreen from './Components/Start/Startscreen';
import Accounts from './Components/Accounts/accounts';
import StudentLogin from './Components/Studentlogin/StudentLogin';
import Dashboard from './Components/Dashboard/Dashboard';
import EvaluationScreen from './Components/EvaluationScreen/EvaluationScreen';
import Submission from './Components/Submit/submit';
import AdminPort from './Components/AdminPortal/Adminporal';
import AdminResults from './Components/AdminReslults/AdminResult';
import AdminSearchEvaluations from './Components/AdminSearchEvaluation/AdminSearchEvaluation';
import FilteredStudentScreen from './Components/FilteredStudentsList/FilteredStudentsList';
import EvaluationGraphs from './Components/EvaluationGraphs/EvaluationGraphs';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Startscreen />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/studentLogin" element={<StudentLogin />} />
          <Route path="/StudentDashboard" element={<Dashboard />} />
          <Route path="/studentEvaluation" element={<EvaluationScreen />} />
          <Route path="/EvaluationSubmission" element={<Submission />} />
          <Route path="/AdminLogin" element={<AdminPort />} />
          <Route path="/AdminResults" element={<AdminResults />} />
          <Route path="/AdminSearchEvaluation" element={<AdminSearchEvaluations />} />
          <Route path="/FilteredStudentsList" element={<FilteredStudentScreen />} />
          <Route path="/EvaluationGraphs" element={<EvaluationGraphs />} /> {/* ✅ This was missing */}
        </Routes>
      </Router>
    </div>
  );
}

export default App;
