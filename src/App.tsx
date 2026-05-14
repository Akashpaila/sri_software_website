import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Content from './components/Content';
import Projects from './components/Projects';
// import Leadership from './components/Leadership';
import Mentors from './components/Mentors';
import HRPortal from './components/HRPortal';
import Contact from './components/Contact';
import Login from './components/Login';
import Footer from './components/Footer';
import RegistrationModal from './components/RegistrationModal';
import RequestCallbackModal from './components/RequestCallbackModal';
import StudentDashboard from './components/dashboard/StudentDashboard';

function App() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentId, setStudentId] = useState('');
  const [studentName, setStudentName] = useState('');

  useEffect(() => {
    const callbackTimer = setTimeout(() => {
      setIsCallbackOpen(true);
    }, 1500);

    return () => {
      clearTimeout(callbackTimer);
    };
  }, []);

  const handleLoginSuccess = (id: string, name: string) => {
    setStudentId(id);
    setStudentName(name);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setStudentId('');
    setStudentName('');
  };

  if (isLoggedIn) {
    return <StudentDashboard studentId={studentId} studentName={studentName} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-black transition-colors">
      <Navbar />
      <Hero />
      <Content />
      <Projects />
      {/* <Leadership /> */}
      <Mentors />
      <HRPortal />
      <Contact onRegisterClick={() => setIsRegistrationOpen(true)} />
      <Login onLoginSuccess={handleLoginSuccess} />
      <Footer />
      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
      />
      <RequestCallbackModal
        isOpen={isCallbackOpen}
        onClose={() => setIsCallbackOpen(false)}
        onRegisterClick={() => setIsRegistrationOpen(true)}
      />
    </div>
  );
}

export default App;
