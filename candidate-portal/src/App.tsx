import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Dashboard from "./pages/Dashboard";
import JobListings from "./pages/JobListings";
import JobApplication from "./pages/JobApplication";
import StatusTracker from "./pages/StatusTracker";
import Onboarding from "./pages/Onboarding";
import Chatbot from "./pages/Chatbot";
import VirtualTour from "./pages/VirtualTour";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jobs" element={<JobListings />} />
        <Route path="/apply" element={<JobApplication />} />
        <Route path="/status" element={<StatusTracker />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/virtual-tour" element={<VirtualTour />} />
        <Route path="/chatbot" element={<Chatbot />} />
      </Routes>
    </Router>
  );
}

export default App;
