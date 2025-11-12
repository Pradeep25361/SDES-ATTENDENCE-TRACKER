import { useState } from 'react';
import { Student } from './types';
import { MOCK_STUDENTS } from './constants';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';

export default function App() {
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);

  const handleLogin = (hallTicket: string) => {
    const student = MOCK_STUDENTS.find(s => s.hallticket.toLowerCase() === hallTicket.toLowerCase());
    if (student) {
      setCurrentStudent(student);
    } else {
      alert('Student not found! Try: 23E41A66B5, 23E41A6664, or 23P81A6215');
    }
  };

  const handleLogout = () => {
    setCurrentStudent(null);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {!currentStudent ? (
        <LoginScreen onLogin={handleLogin} />
      ) : (
        <Dashboard student={currentStudent} onLogout={handleLogout} />
      )}
    </div>
  );
}
