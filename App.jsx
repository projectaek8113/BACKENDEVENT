import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthPage from "./Login";
import Admin from "./Admin";
import RegistrationPortal from "./RegistrationPortal";
import Signup from "./Signup";   // ✅ add this

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/student" element={<RegistrationPortal />} />
        <Route path="/signup" element={<Signup />} />   {/* ✅ Signup route */}
      </Routes>
    </Router>
  );
}
