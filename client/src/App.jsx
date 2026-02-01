import {Routes, Route} from 'react-router';
import SignupPage from "./pages/SignupPage.jsx";
import VerifyEmailPage from "./pages/VerifyEmailPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ProfilePage from './pages/ProfilePage.jsx';
import Whiteboard from './pages/Whiteboard.jsx';

function App() {

  return (
    <>
      <Routes>
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/whiteboard/:roomId" element={<Whiteboard />} />
      </Routes>
    </>
  )
}

export default App
