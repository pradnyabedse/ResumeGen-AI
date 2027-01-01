import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Protected from "./Components/Protected";
import CreateInterviewReport from "./pages/CreateInterviewReport";

import InterviewReports from "./pages/InterviewReports";
import InterviewReportDetails from "./pages/InterviewReportDetails";
import InterviewPractice from "./pages/InterviewPractice";
import PracticeQuestions from "./pages/PracticeQuestions";
import PracticeHistory from "./pages/PracticeHistory";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route element={<Protected />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/interview/new" element={<CreateInterviewReport />} />
          <Route path="/interview/reports" element={<InterviewReports />} />
          <Route
            path="/interview/reports/:id"
            element={<InterviewReportDetails />}
          />
          <Route path="/interview-practice" element={<InterviewPractice />} />

          <Route
            path="/interview-practice/:reportId"
            element={<PracticeQuestions />}
          />
          <Route
            path="/practice-history"
            element={
              
                <PracticeHistory />
              
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
